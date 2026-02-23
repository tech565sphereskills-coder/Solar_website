import { motion } from "framer-motion";

interface SunIconProps {
  className?: string;
  size?: number;
}

const SunIcon = ({ className = "", size = 200 }: SunIconProps) => {
  const rays = 12;
  
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-accent/30 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Sun rays */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {Array.from({ length: rays }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 top-0 origin-bottom bg-gradient-to-t from-primary via-accent to-transparent"
            style={{
              width: size * 0.03,
              height: size * 0.4,
              transform: `translateX(-50%) rotate(${(360 / rays) * i}deg)`,
              transformOrigin: `50% ${size * 0.5}px`,
              borderRadius: size * 0.015,
            }}
            animate={{
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: (i / rays) * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
      
      {/* Sun core */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full gradient-solar"
        style={{
          width: size * 0.5,
          height: size * 0.5,
        }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Inner glow */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/50"
        style={{
          width: size * 0.3,
          height: size * 0.3,
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default SunIcon;
