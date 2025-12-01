import type { Recipe } from '@/components/CardRecipe.vue'
import { ref, watchEffect, toValue, type Ref } from 'vue'

export function useFetch(url: string | Ref) {
  const data = ref<Recipe[]|null>(null)
  const error = ref<string | null>(null)

  watchEffect(async () => {
    // reset state before fetching..
    data.value = null
    error.value = null

    // resolve the url value synchronously so it's tracked as a
    // dependency by watchEffect()
    const urlValue = toValue(url)

    try {
      // artificial delay / random error
      // await timeout();
      // unref() will return the ref value if it's a ref
      // otherwise the value will be returned as-is
      const res = await fetch(urlValue);
      const json = await res.json();
      console.log('Fetched data:', json);
      data.value = json.recipes;
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Unknown error"
    }
  })

  return { data, error }
}

// artificial delay
// function timeout() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (Math.random() > 0.3) {
//         resolve('OK');
//       } else {
//         reject(new Error('Random Error'));
//       }
//     }, 300)
//   })
// }