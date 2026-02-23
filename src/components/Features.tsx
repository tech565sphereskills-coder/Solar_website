import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  Zap, 
  Shield, 
  Leaf, 
  Clock, 
  Wallet, 
  Headphones,
  Sun,
  Battery,
  TrendingUp,
  Award,
  Wrench,
  Users
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "High Efficiency",
    description: "Premium panels with up to 22% efficiency for maximum power output",
    color: "primary",
  },
  {
    icon: Shield,
    title: "25-Year Warranty",
    description: "Industry-leading warranty on all panels and installations",
    color: "secondary",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Reduce your carbon footprint and help protect the environment",
    color: "secondary",
  },
  {
    icon: Clock,
    title: "Quick Installation",
    description: "Professional installation completed in 1-3 days for homes",
    color: "primary",
  },
  {
    icon: Wallet,
    title: "Save Money",
    description: "Reduce electricity bills by up to 80% with solar energy",
    color: "tertiary",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer support and monitoring services",
    color: "primary",
  },
  {
    icon: Sun,
    title: "Weather Resistant",
    description: "Designed to perform in Nigerian weather conditions year-round",
    color: "accent",
  },
  {
    icon: Battery,
    title: "Battery Backup",
    description: "Store excess energy for use during outages or at night",
    color: "secondary",
  },
  {
    icon: TrendingUp,
    title: "Smart Monitoring",
    description: "Track your energy production and savings in real-time",
    color: "primary",
  },
  {
    icon: Award,
    title: "Certified Quality",
    description: "ISO certified products meeting international standards",
    color: "tertiary",
  },
  {
    icon: Wrench,
    title: "Expert Maintenance",
    description: "Regular maintenance services to keep your system optimal",
    color: "secondary",
  },
  {
    icon: Users,
    title: "Trusted by 2500+",
    description: "Join thousands of satisfied customers across Nigeria",
    color: "primary",
  },
];

const colorMap = {
  primary: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
  secondary: "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground",
  tertiary: "bg-tertiary/10 text-tertiary group-hover:bg-tertiary group-hover:text-tertiary-foreground",
  accent: "bg-accent/20 text-accent-foreground group-hover:bg-accent",
};

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-32" ref={ref}>
      <div className="container-solar">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4"
          >
            The Solar-Zinc{" "}
            <span className="text-gradient-solar">Advantage</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Experience the difference with Nigeria's most trusted solar provider. 
            Here's why thousands choose Solar-Zinc.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              className="group p-6 bg-card rounded-2xl shadow-card hover:shadow-elevated transition-all duration-300 cursor-pointer"
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                  colorMap[feature.color as keyof typeof colorMap]
                }`}
              >
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
