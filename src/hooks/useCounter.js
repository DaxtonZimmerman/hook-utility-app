import { useState } from "react";

export default function useCounter(initialCount = 0) {
  const [count, setCount] = useState(initialCount);

  function increment() {
    setCount((current) => current + 1);
  }

  function decrement() {
    setCount((current) => Math.max(0, current - 1));
  }

  function reset() {
    setCount(initialCount);
  }

  return { count, increment, decrement, reset };
}
