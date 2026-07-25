import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export const PageWrapper = ({ children, className }: { children: ReactNode; className?: string }) => {
  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.main>
  );
};