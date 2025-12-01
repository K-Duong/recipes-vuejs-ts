<script setup lang="ts">
import { ref } from 'vue';
import InputText from './fields/InputText.vue';

type UserType = {
  id: number;
  name?: string;
  // email?: string;
} & Record<string, unknown>;

const fetchUrl = ref('');
const errorMessage = ref('');
const dataUsers = ref<UserType[] | null>(null);

async function handleFetchData() {

  // empty url check
  if (!fetchUrl.value) {
    errorMessage.value = 'Please provide a valid URL';
    return;
  }

  // fetch data
  try {
    const res = await fetch(fetchUrl.value);
    // faild to fetch
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    // console.log('Fetched data:', data);
    if (!data) {
      throw new Error('No data found');
    }
    // normalize fetched data to an array of User so template typing works
    if (data && Array.isArray(data)) {
      dataUsers.value = data as UserType[];
      errorMessage.value = '';
      fetchUrl.value = '';
    }
  } catch (error) {
    errorMessage.value = `Error fetching data: ${
      error instanceof Error ? error.message : 'Something went wrong'
    }`;
    dataUsers.value = null;
  }
}
</script>

<template>
  <form>
    <label for="fetch-url">Fetch URL:</label>
    <InputText v-model="fetchUrl" id="fetch-url" placeholder="Enter URL to fetch data" />
    <button type="button" @click="handleFetchData">Fetch</button>
  </form>
  <div v-if="errorMessage.length > 0" style="color: red; margin-top: 10px">
    {{ errorMessage }}
  </div>
  <div v-if="dataUsers" style="margin-top: 10px">
    <h3>Fetched Data:</h3>
    <ul>
      <li v-for="(user, index) in dataUsers" :key="user.id">
        {{ index + 1 }}. {{ user.name }} 
      </li>
    </ul>
  </div>
</template>
