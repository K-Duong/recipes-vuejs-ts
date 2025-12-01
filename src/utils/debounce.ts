export default function handlerDebounce(timer: number) {
  
  let idTimer: ReturnType<typeof setTimeout>;

  return (fn: () => void) => {
    clearTimeout(idTimer);
    idTimer = setTimeout(fn,timer)
  }
};
  
