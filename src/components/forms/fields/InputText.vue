<script setup lang="ts">
// import type { Ref } from 'vue';

defineProps<{
  placeholder?: string;
  label?: string;
  id: string;
}>();
const model = defineModel<string>();
// import { ref } from 'vue';
// import handlerDebounce from '../../../utils/debounce';

// const inputRef = ref('');
// const debouncedInput = handlerDebounce(300);

// 
</script>

<template>
  <input
    :id="id"
    :placeholder="placeholder || 'Type something...'"
    type="text"
    v-model="model"
  />
  
</template>
