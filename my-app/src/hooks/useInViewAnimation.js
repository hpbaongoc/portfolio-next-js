// src/hooks/useInViewAnimation.js
"use client";

import { useRef, useEffect, useState } from 'react';

const useInViewAnimation = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // Khi phần tử (entry) xuất hiện trong viewport (isIntersecting là true)
      if (entry.isIntersecting) {
        setIsVisible(true);
        // Ngừng quan sát sau khi đã nhìn thấy để animation không lặp lại
        observer.unobserve(entry.target); 
      }
    }, options); // Options có thể bao gồm root, rootMargin, threshold

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options]); // Thêm ref và options vào dependencies

  return [ref, isVisible];
};

export default useInViewAnimation;