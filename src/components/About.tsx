import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Award, Clock, Users } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    "Premium quality solar panels with 25-year warranty",
    "Professional installation by certified technicians",
    "24/7 customer support and maintenance",
    "Flexible financing options available",
  ];

  const highlights = [
    { icon: Award, label: "Certified Experts", value: "ISO 9001" },
    { icon: Clock, label: "Years Experience", value: "10+" },
    { icon: Users, label: "Team Members", value: "50+" },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 overflow-hidden" ref={ref}>
      <div className="container-solar">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-4">
              About Us
            </span>
            <h2 className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-6">
              Powering Nigeria's{" "}
              <span className="text-gradient-solar">Sustainable Future</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Since 2014, Solar-Zinc has been at the forefront of Nigeria's renewable 
              energy revolution. We're committed to making clean, affordable solar 
              energy accessible to every Nigerian home and business.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground/80">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3 bg-card p-4 rounded-xl shadow-card"
                >
                  <div className="p-2 rounded-lg bg-primary/10">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-foreground">
                      {item.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{item.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl overflow-hidden shadow-elevated"
                >
                  <img
                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=500&fit=crop"
                    alt="Solar installation team"
                    className="w-full h-64 object-cover"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl overflow-hidden shadow-elevated"
                >
                  <img
                    src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&h=300&fit=crop"
                    alt="Solar panels"
                    className="w-full h-48 object-cover"
                  />
                </motion.div>
              </div>
              <div className="space-y-4 pt-8">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl overflow-hidden shadow-elevated"
                >
                  <img
                    src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=400&h=300&fit=crop"
                    alt="Solar technology"
                    className="w-full h-48 object-cover"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl overflow-hidden shadow-elevated"
                >
                  <img
                    src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=500&fit=crop"
                    alt="Renewable energy"
                    className="w-full h-64 object-cover"
                  />
                </motion.div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-elevated"
            >
              <div className="font-display text-4xl font-bold text-primary">10+</div>
              <div className="text-sm text-muted-foreground">Years of Excellence</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
