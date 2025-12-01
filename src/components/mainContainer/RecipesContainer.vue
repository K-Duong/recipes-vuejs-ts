<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import CardRecipe, { type Recipe } from '../CardRecipe.vue';
import { LIMIT_RECIPES_PER_PAGE } from '../../constant/index';

const { recipes } = defineProps<{
  recipes: Recipe[];
}>();

// default current recipes list
const currentPage = ref<number>(1);
const currentRecipesList = ref<Recipe[]>(recipes.slice(0, LIMIT_RECIPES_PER_PAGE));

const pages = computed(() => Math.ceil(recipes.length / LIMIT_RECIPES_PER_PAGE));

watch(currentPage, (newPage) => {
  const offset = newPage * LIMIT_RECIPES_PER_PAGE;
  currentRecipesList.value = recipes.slice(offset - LIMIT_RECIPES_PER_PAGE, offset);
  console.log('currentRecipesList: ', currentRecipesList.value);
});

const handleChangePage = (page: number) => {
  currentPage.value = page;
};
const handleBackPage = () => {
  currentPage.value = Math.max(1, currentPage.value - 1);
};
const handleNextPage = () => {
  currentPage.value = Math.min(pages.value, currentPage.value + 1);
};

// computed by pagination
</script>

<template>
  <div class="pagination-controls">
    <!-- Pagination controls will go here -->
    <button @click="handleBackPage">Previous</button>
    <button
      v-for="page in pages"
      :key="page"
      :class="{ active: currentPage === page }"
      @click="() => handleChangePage(page)"
    >
      {{ page }}
    </button>
    <button @click="handleNextPage">Next</button>
  </div>
  <div class="recipes-container">
    <CardRecipe v-for="recipe in currentRecipesList" :key="recipe.id" :recipe="recipe" />
  </div>
</template>

<style scoped>
.recipes-container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  gap: 1.25rem;
  max-width: 1024px;
  background-color: #ffffff;
  border-radius: 8px;
}
.pagination-controls {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
button.active {
  background-color: #42b983;
  color: white;
}
</style>
