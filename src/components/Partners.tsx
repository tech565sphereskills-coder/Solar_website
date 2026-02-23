import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const partners = [
  { name: "SunPower", logo: "☀️" },
  { name: "LG Solar", logo: "🔋" },
  { name: "Canadian Solar", logo: "🍁" },
  { name: "Jinko Solar", logo: "⚡" },
  { name: "Trina Solar", logo: "🌞" },
  { name: "Huawei", logo: "📡" },
];

const Partners = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-16 bg-muted/50 overflow-hidden" ref={ref}>
      <div className="container-solar">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-muted-foreground font-medium">
            Trusted by leading brands worldwide
          </p>
        </motion.div>

        <div className="relative">
          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-muted/50 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-muted/50 to-transparent z-10" />

          {/* Scrolling container */}
          <div className="flex gap-12 animate-marquee">
            {[...partners, ...partners].map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: (index % partners.length) * 0.1 }}
                className="flex items-center gap-3 px-8 py-4 bg-card rounded-xl shadow-card flex-shrink-0 hover:shadow-elevated transition-shadow"
              >
                <span className="text-3xl">{partner.logo}</span>
                <span className="font-display font-semibold text-foreground whitespace-nowrap">
                  {partner.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
