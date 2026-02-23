import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShoppingCart, Eye, Star, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  rating: number;
  image: string;
  description: string;
  specs: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: "MonoCrystal 400W Panel",
    category: "panels",
    price: "₦185,000",
    rating: 5,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=400&fit=crop",
    description: "High-efficiency monocrystalline solar panel perfect for residential use.",
    specs: ["400W Output", "21.3% Efficiency", "25-Year Warranty", "Waterproof IP68"],
  },
  {
    id: 2,
    name: "PolyCrystal 300W Panel",
    category: "panels",
    price: "₦135,000",
    rating: 4,
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&h=400&fit=crop",
    description: "Affordable polycrystalline panel for budget-conscious installations.",
    specs: ["300W Output", "17.5% Efficiency", "20-Year Warranty", "Hail Resistant"],
  },
  {
    id: 3,
    name: "Hybrid 5kW Inverter",
    category: "inverters",
    price: "₦650,000",
    rating: 5,
    image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=400&h=400&fit=crop",
    description: "Smart hybrid inverter with battery charging and grid-tie capability.",
    specs: ["5kW Capacity", "98% Efficiency", "MPPT Charger", "WiFi Monitoring"],
  },
  {
    id: 4,
    name: "Lithium Battery 10kWh",
    category: "batteries",
    price: "₦2,800,000",
    rating: 5,
    image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=400&h=400&fit=crop",
    description: "Premium lithium iron phosphate battery for reliable energy storage.",
    specs: ["10kWh Capacity", "6000+ Cycles", "10-Year Warranty", "BMS Included"],
  },
  {
    id: 5,
    name: "Complete Home Kit 3kW",
    category: "kits",
    price: "₦1,950,000",
    rating: 5,
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=400&fit=crop",
    description: "All-in-one solar kit for homes. Includes panels, inverter, and batteries.",
    specs: ["3kW System", "8 x 400W Panels", "5kWh Battery", "Free Installation"],
  },
  {
    id: 6,
    name: "Commercial Kit 10kW",
    category: "kits",
    price: "₦5,500,000",
    rating: 4,
    image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=400&h=400&fit=crop",
    description: "Enterprise-grade solar solution for commercial buildings.",
    specs: ["10kW System", "24 x 400W Panels", "20kWh Battery", "Monitoring App"],
  },
];

const categories = [
  { id: "all", label: "All Products" },
  { id: "panels", label: "Solar Panels" },
  { id: "inverters", label: "Inverters" },
  { id: "batteries", label: "Batteries" },
  { id: "kits", label: "Complete Kits" },
];

const ProductCard = ({ product, delay }: { product: Product; delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ 
        duration: 0.6, 
        delay,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ y: -8 }}
      className="group relative bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500"
    >
      {/* Gradient border effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/50 via-secondary/50 to-accent/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
        style={{ padding: "2px", margin: "-2px" }}
      />

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent"
          initial={{ opacity: 0.4 }}
          whileHover={{ opacity: 0.6 }}
        />
        
        {/* Quick view button */}
        <div className="absolute top-3 right-3 flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <motion.button 
                className="p-3 rounded-full bg-card/90 backdrop-blur-md shadow-lg hover:bg-primary hover:text-primary-foreground transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Eye className="w-4 h-4" />
              </motion.button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle className="font-display text-xl">{product.name}</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <p className="text-muted-foreground">{product.description}</p>
                <div className="grid grid-cols-2 gap-2">
                  {product.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      {spec}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="font-display text-2xl font-bold text-primary">
                    {product.price}
                  </span>
                  <Button variant="hero">Add to Quote</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Rating badge */}
        <motion.div 
          className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/90 backdrop-blur-md shadow-lg"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: delay + 0.3 }}
        >
          <Star className="w-4 h-4 text-accent fill-accent" />
          <span className="text-sm font-semibold">{product.rating}.0</span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <motion.h3 
          className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors"
          layoutId={`product-title-${product.id}`}
        >
          {product.name}
        </motion.h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between pt-2">
          <motion.span 
            className="font-display text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: delay + 0.2 }}
          >
            {product.price}
          </motion.span>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="eco" size="sm" className="gap-2 shadow-lg">
              <ShoppingCart className="w-4 h-4" />
              Quote
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-20 lg:py-32" ref={ref}>
      <div className="container-solar">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-4"
          >
            Our Products
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4"
          >
            Premium Solar{" "}
            <span className="text-gradient-solar">Equipment</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Browse our selection of high-quality solar panels, inverters, 
            batteries, and complete kits from trusted manufacturers.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-solar"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} delay={index * 0.1} />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg">
            View Full Catalog
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
