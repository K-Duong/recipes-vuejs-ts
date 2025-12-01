<script setup lang="ts">
import FetchForm from './components/forms/FetchForm.vue';
import RecipesContainer from './components/mainContainer/RecipesContainer.vue';
import { useFetch } from './hooks/useFetch';
import { API_BASE_URL } from './constant/index';

const {data, error} = useFetch(API_BASE_URL);

</script>

<template>
  <div id="app">
    <h1>Recipes Fetch Example</h1>
    <FetchForm />
    <div v-if="error" style="color: red; margin-top: 10px">
      Error loading initial data: {{ error }}
    </div>
    <div class="main" v-else-if="data" style="margin-top: 10px">
      <h3>All your recipes:</h3>
       <RecipesContainer :recipes="data"/>
    </div>
    <div v-else style="margin-top: 10px">
      Loading initial data...
    </div>
  </div>
</template>

<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  /* margin-top: 60px; */
  background-color: #F4F4F4;
}
.main{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
