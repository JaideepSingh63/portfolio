import { motion } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function GlassCard({ children, className = '', style = {}, onClick }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
      className={`rounded-2xl p-6 ${className}`}
      style={{
        background: 'rgba(250, 245, 228, 0.8)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(26, 23, 20, 0.1)',
        boxShadow: '0 4px 24px rgba(26, 23, 20, 0.06)',
        ...style
      }}
    >
      {children}
    </motion.div>
  );
}
