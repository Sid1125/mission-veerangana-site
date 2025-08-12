import { useEffect, useState } from "react";

export function useParallax(ratio = 0.2) {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      setY(window.scrollY * ratio);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ratio]);
  return y;
}
