import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Sun, Users, Zap, TreePine } from "lucide-react";

interface StatItemProps {
  icon: React.ElementType;
  endValue: number;
  suffix: string;
  label: string;
  delay: number;
}

const StatItem = ({ icon: Icon, endValue, suffix, label, delay }: StatItemProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const stepValue = endValue / steps;
      let current = 0;

      const timer = setTimeout(() => {
        const interval = setInterval(() => {
          current += stepValue;
          if (current >= endValue) {
            setCount(endValue);
            clearInterval(interval);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);

        return () => clearInterval(interval);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [isInView, endValue, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: delay / 1000 }}
      className="text-center group"
    >
      <div className="mb-4 inline-flex p-4 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <div className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-2">
        {count.toLocaleString()}
        <span className="text-primary">{suffix}</span>
      </div>
      <p className="text-muted-foreground font-medium">{label}</p>
    </motion.div>
  );
};

const Stats = () => {
  const stats = [
    { icon: Sun, endValue: 5000, suffix: "+", label: "Solar Panels Installed", delay: 0 },
    { icon: Users, endValue: 2500, suffix: "+", label: "Satisfied Customers", delay: 200 },
    { icon: Zap, endValue: 15, suffix: "M+", label: "kWh Energy Generated", delay: 400 },
    { icon: TreePine, endValue: 8000, suffix: "+", label: "Tons CO₂ Saved", delay: 600 },
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container-solar">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <StatItem key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
