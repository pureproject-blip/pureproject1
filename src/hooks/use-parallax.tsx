
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const useParallax = (value: any, distance: any) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return { ref, y };
};
