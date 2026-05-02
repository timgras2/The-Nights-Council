import { motion } from 'framer-motion';
import type { PropsWithChildren } from 'react';

type SceneFrameProps = PropsWithChildren<{
  backgroundImage: string;
  className?: string;
}>;

export function SceneFrame({ backgroundImage, className, children }: SceneFrameProps) {
  return (
    <motion.main
      className={`scene-frame ${className ?? ''}`.trim()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="scene-background" style={{ backgroundImage: `url(${backgroundImage})` }} />
      <div className="scene-vignette" />
      <div className="scene-noise" />
      <div className="scene-glow scene-glow-left" />
      <div className="scene-glow scene-glow-right" />
      <div className="scene-overlay">{children}</div>
    </motion.main>
  );
}
