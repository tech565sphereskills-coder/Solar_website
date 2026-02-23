import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Home, Building2, Wrench, Battery, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import residentialImage from "@/assets/residential-solar.jpg";
import commercialImage from "@/assets/commercial-solar.jpg";
import maintenanceImage from "@/assets/maintenance-solar.jpg";

interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
  image: string;
  index: number;
}

const ServiceCard = ({
  icon: Icon,
  title,
  description,
  features,
  image,
  index,
}: ServiceCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.2,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -12,
        transition: { duration: 0.3 }
      }}
      className="group relative bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500"
    >
      {/* Animated gradient border */}
      <motion.div 
        className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ padding: "2px" }}
      >
        <div className="w-full h-full bg-card rounded-3xl" />
      </motion.div>

      <div className="relative z-10">
        {/* Image with overlay effects */}
        <div className="relative h-64 overflow-hidden">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent"
            initial={{ opacity: 0.6 }}
            whileHover={{ opacity: 0.8 }}
          />
          
          {/* Floating icon badge */}
          <motion.div 
            className="absolute bottom-4 left-4 p-4 rounded-2xl bg-primary/95 backdrop-blur-md shadow-solar"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Icon className="w-7 h-7 text-primary-foreground" />
          </motion.div>

          {/* Sparkle effect on hover */}
          <motion.div
            className="absolute top-4 right-4 opacity-0 group-hover:opacity-100"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-6 h-6 text-accent" />
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <motion.h3 
            className="font-display text-2xl font-bold text-foreground group-hover:text-primary transition-colors"
            layoutId={`title-${index}`}
          >
            {title}
          </motion.h3>
          
          <p className="text-muted-foreground leading-relaxed">{description}</p>

          {/* Animated feature list */}
          <ul className="space-y-3">
            {features.map((feature, featureIndex) => (
              <motion.li 
                key={featureIndex} 
                className="flex items-center gap-3 text-sm text-foreground/80"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + featureIndex * 0.1 }}
              >
                <motion.div 
                  className="w-2 h-2 rounded-full bg-gradient-to-r from-secondary to-accent"
                  whileHover={{ scale: 1.5 }}
                />
                {feature}
              </motion.li>
            ))}
          </ul>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
          >
            <Button 
              variant="outline" 
              className="w-full mt-4 group/btn border-2 border-primary/20 hover:border-primary"
            >
              <span className="relative z-10 flex items-center gap-2">
                Learn More
                <motion.span
                  className="inline-block"
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </span>
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Home,
      title: "Residential Solar",
      description: "Power your home with clean, renewable energy and reduce your electricity bills by up to 80%.",
      features: [
        "Complete home solar systems",
        "Battery backup solutions",
        "Smart energy monitoring",
        "Easy financing options",
      ],
      image: residentialImage,
    },
    {
      icon: Building2,
      title: "Commercial Solar",
      description: "Scalable solar solutions for businesses of all sizes. Lower operational costs and go green.",
      features: [
        "Custom system design",
        "Grid-tied systems",
        "Energy management software",
        "Tax incentive guidance",
      ],
      image: commercialImage,
    },
    {
      icon: Wrench,
      title: "Maintenance & Repair",
      description: "Keep your solar system performing at its best with our expert maintenance services.",
      features: [
        "Regular system inspections",
        "Panel cleaning services",
        "Inverter repairs",
        "Performance optimization",
      ],
      image: maintenanceImage,
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-muted/30 overflow-hidden" ref={ref}>
      <div className="container-solar">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4"
          >
            Complete Solar Solutions for{" "}
            <span className="text-gradient-solar">Every Need</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            From residential installations to large-scale commercial projects, 
            we provide end-to-end solar solutions tailored to your unique needs.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.div 
            className="inline-flex items-center gap-6 p-8 bg-gradient-to-r from-card via-card to-muted/50 rounded-3xl shadow-elevated border border-border/50"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <Battery className="w-14 h-14 text-primary" />
            </motion.div>
            <div className="text-left">
              <h4 className="font-display text-xl font-bold text-foreground">
                Not sure what you need?
              </h4>
              <p className="text-muted-foreground">
                Book a free consultation with our experts
              </p>
            </div>
            <Button variant="hero" size="lg" className="ml-4">
              Book Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
