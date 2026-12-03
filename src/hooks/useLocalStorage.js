import { useEffect, useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const savedValue = window.localStorage.getItem(key);
      const parsedValue =
        savedValue === null ? initialValue : JSON.parse(savedValue);
      return typeof parsedValue === typeof initialValue
        ? parsedValue
        : initialValue;
    } catch {
      return initialValue;
    }
  });
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      setError("");
    } catch {
      setError("Your browser couldn't save this note. Copy it before leaving.");
    }
  }, [key, value]);

  return [value, setValue, error];
}
