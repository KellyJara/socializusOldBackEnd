import { useEffect } from "react";

type DebouncedFunction<T extends unknown[]> = (..._args: T) => void;

export function useDebounceEffect<T extends Array<never>>(
  fn: DebouncedFunction<T>,
  waitTime: number,
  deps: T
): void {
  useEffect(() => {
    const t = setTimeout(() => {
      fn(...deps);
    }, waitTime);

    return () => {
      clearTimeout(t);
    };
  }, deps);
}
