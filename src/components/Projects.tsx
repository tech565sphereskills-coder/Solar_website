import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";

interface Project {
  id: number;
  title: string;
  location: string;
  type: string;
  capacity: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Victoria Island Residence",
    location: "Lagos",
    type: "Residential",
    capacity: "8kW",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Sterling Bank HQ",
    location: "Abuja",
    type: "Commercial",
    capacity: "150kW",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Lekki Manufacturing",
    location: "Lagos",
    type: "Industrial",
    capacity: "500kW",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    title: "Enugu Teaching Hospital",
    location: "Enugu",
    type: "Healthcare",
    capacity: "75kW",
    image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    title: "Kano Agricultural Estate",
    location: "Kano",
    type: "Agricultural",
    capacity: "200kW",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    title: "Port Harcourt Mall",
    location: "Rivers",
    type: "Commercial",
    capacity: "300kW",
    image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=600&h=400&fit=crop",
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent" />
        
        {/* Overlay Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 text-primary-foreground/80 text-sm mb-2">
            <MapPin className="w-4 h-4" />
            {project.location}
          </div>
          <h3 className="font-display text-xl font-bold text-primary-foreground mb-1">
            {project.title}
          </h3>
          <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
            <span className="px-2 py-1 rounded-full bg-primary/30 backdrop-blur-sm">
              {project.type}
            </span>
            <span>{project.capacity}</span>
          </div>
        </div>

        {/* Hover Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="absolute top-4 right-4 p-3 rounded-full bg-primary text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ExternalLink className="w-5 h-5" />
        </motion.div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-20 lg:py-32" ref={ref}>
      <div className="container-solar">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-tertiary/10 text-tertiary font-semibold text-sm mb-4"
          >
            Our Projects
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4"
          >
            Featured{" "}
            <span className="text-gradient-solar">Installations</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Explore our portfolio of successful solar installations across Nigeria, 
            from residential homes to large-scale commercial projects.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
