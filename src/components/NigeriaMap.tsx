import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const locations = [
  {
    id: 1,
    name: "Solar-Zinc Lagos HQ",
    address: "12 Solar Street, Victoria Island",
    phone: "+234 800 123 4567",
    hours: "Mon-Sat: 8AM-6PM",
    lat: 6.4281,
    lng: 3.4219,
    region: "Lagos",
  },
  {
    id: 2,
    name: "Solar-Zinc Abuja",
    address: "Plot 45, Wuse Zone 5",
    phone: "+234 800 123 4568",
    hours: "Mon-Sat: 8AM-6PM",
    lat: 9.0765,
    lng: 7.3986,
    region: "FCT",
  },
  {
    id: 3,
    name: "Solar-Zinc Port Harcourt",
    address: "24 Trans Amadi Industrial Layout",
    phone: "+234 800 123 4569",
    hours: "Mon-Sat: 8AM-6PM",
    lat: 4.8156,
    lng: 7.0498,
    region: "Rivers",
  },
  {
    id: 4,
    name: "Solar-Zinc Kano",
    address: "15 Bompai Road, Kano City",
    phone: "+234 800 123 4570",
    hours: "Mon-Sat: 8AM-6PM",
    lat: 12.0022,
    lng: 8.5919,
    region: "Kano",
  },
  {
    id: 5,
    name: "Solar-Zinc Enugu",
    address: "8 Ogui Road, Independence Layout",
    phone: "+234 800 123 4571",
    hours: "Mon-Sat: 8AM-6PM",
    lat: 6.4584,
    lng: 7.5464,
    region: "Enugu",
  },
];

const NigeriaMap = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const openInMaps = (lat: number, lng: number, name: string) => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${encodeURIComponent(name)}`, '_blank');
  };

  return (
    <section className="py-20 lg:py-32 bg-muted/30" ref={ref}>
      <div className="container-solar">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4"
          >
            Our Locations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4"
          >
            Find Us Across{" "}
            <span className="text-gradient-solar">Nigeria</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Visit any of our locations for expert consultation and solar solutions
          </motion.p>
        </div>

        {/* Interactive Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-3xl overflow-hidden shadow-elevated border border-border bg-card"
        >
          {/* Embedded Map using iframe */}
          <div className="relative h-[400px] lg:h-[500px] w-full">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=2.6%2C4.0%2C14.7%2C14.0&amp;layer=mapnik&amp;marker=9.0820%2C8.6753"
              className="w-full h-full border-0"
              title="Nigeria Map"
              loading="lazy"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-card/20" />
          </div>
        </motion.div>

        {/* Location Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-8">
          {locations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: 0.4 + index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-card p-5 rounded-2xl shadow-card hover:shadow-elevated transition-all group cursor-pointer border border-border/50"
              onClick={() => openInMaps(location.lat, location.lng, location.name)}
            >
              {/* Icon */}
              <motion.div 
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:from-primary group-hover:to-secondary transition-all duration-300"
                whileHover={{ rotate: 10 }}
              >
                <MapPin className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </motion.div>

              {/* Content */}
              <h4 className="font-display font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                {location.region}
              </h4>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                {location.address}
              </p>

              {/* Contact Info */}
              <div className="space-y-1.5 text-xs text-muted-foreground mb-4">
                <div className="flex items-center gap-2">
                  <Phone className="w-3 h-3 text-primary" />
                  <span>{location.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-primary" />
                  <span>{location.hours}</span>
                </div>
              </div>

              {/* CTA */}
              <motion.div
                className="flex items-center gap-1 text-xs font-medium text-primary"
                initial={{ opacity: 0.7 }}
                whileHover={{ opacity: 1, x: 4 }}
              >
                <Navigation className="w-3 h-3" />
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Quick Contact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-12 p-6 lg:p-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl border border-border/50 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="text-center md:text-left">
            <h4 className="font-display text-xl font-bold text-foreground mb-1">
              Can't find a location near you?
            </h4>
            <p className="text-muted-foreground">
              We offer nationwide service coverage. Contact us for installation anywhere in Nigeria.
            </p>
          </div>
          <Button variant="hero" size="lg" className="whitespace-nowrap">
            <Phone className="w-4 h-4 mr-2" />
            Call Us Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default NigeriaMap;
