import { useState } from "react";

export function useCookies() {
  const [isVisible, setIsVisible] = useState<boolean>(true);

  return ({
    isVisible,
    setIsVisible
  });
}