<script lang="ts" setup>
import { computed } from 'vue';
import { MAX_RECIPE_NAME_LENGTH } from '../constant/index';

const { recipe } = defineProps<{ recipe: Recipe }>();

enum Difficulty {
  Easy = 'Easy',
  Medium = 'Medium',
  Hard = 'Hard',
}
export interface Recipe {
  id: number | string;
  name: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: Difficulty;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: string[];
};

const ratingStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  return '★'.repeat(fullStars) + (halfStar ? '★' : '') + '☆'.repeat(emptyStars);
};
const computedDifficulty = computed(() => {
  switch (recipe.difficulty) {
    case Difficulty.Easy:
      return '🟢 Easy';
    case Difficulty.Medium:
      return '🟠 Medium';
    case Difficulty.Hard:
      return '🔴 Hard';
    default:
      return recipe.difficulty;
  }
});
// truncate name if too long
const computedName = computed(() => {
  return recipe.name.length >  MAX_RECIPE_NAME_LENGTH ? recipe.name.slice(0,  MAX_RECIPE_NAME_LENGTH) + '...' : recipe.name
});

</script>

<template>
  <div class="card-recipe">
    <div class="card-image">
      <img :src="recipe.image" :alt="`${recipe.name}'s image'`" />
    </div>
    <div class="card-content">
      <h2 class="card-name">{{ computedName }}</h2>
      <p class="card-rating">Rating: {{ ratingStars(recipe.rating) }} {{ recipe.rating }}/5</p>
      <p>{{ computedDifficulty}}</p>
    </div>
  </div>
</template>

<style scoped>
.card-recipe {
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 300px;
}
.card-image img {
  width: 100%;
  height: 150px;
  border-radius: 4px;
  object-fit: cover;
}
.card-content {
  padding: 8px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.card-name {
  font-size: 1.25rem;
  margin: 8px 0;
}
.card-rating {
  color: #ff6f61;
}
</style>
