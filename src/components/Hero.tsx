import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Zap, Shield, Leaf, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SunIcon from "./SunIcon";
import heroImage from "@/assets/hero-solar.jpg";
import gsap from "gsap";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }
  }, []);

  const features = [
    { icon: Zap, text: "High Efficiency Panels" },
    { icon: Shield, text: "25-Year Warranty" },
    { icon: Leaf, text: "100% Eco-Friendly" },
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Solar panels at sunset"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-foreground/30" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 right-[10%] opacity-20 lg:opacity-30 animate-float">
        <SunIcon size={250} />
      </div>
      <div className="absolute bottom-1/4 right-[5%] opacity-10 animate-float" style={{ animationDelay: "1s" }}>
        <SunIcon size={150} />
      </div>

      {/* Particle Effect Overlay */}
      <div className="absolute inset-0 z-[1]">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/40"
            initial={{
              x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
            }}
            animate={{
              y: [null, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container-solar relative z-10 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-12 gap-12 items-center py-32 lg:py-20">
          {/* Left Content - Takes 7 columns */}
          <div ref={textRef} className="lg:col-span-7 text-primary-foreground">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary" />
              </span>
              <span className="text-sm font-semibold tracking-wide">
                🇳🇬 Nigeria's #1 Solar Energy Provider
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6"
            >
              Harness the Power of the{" "}
              <span className="relative inline-block">
                <span className="text-gradient-solar">Sun</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M2 8.5C50 2 150 2 198 8.5"
                    stroke="hsl(38 95% 50%)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg lg:text-xl text-primary-foreground/80 mb-10 max-w-xl leading-relaxed"
            >
              Transform your home or business with premium solar solutions. 
              Cut electricity costs by up to 80% while protecting the environment 
              for future generations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Button asChild variant="hero" size="xl" className="group shadow-2xl">
                <Link to="/contact">
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" className="gap-2 backdrop-blur-sm">
                <PlayCircle className="w-5 h-5" />
                See How It Works
              </Button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-4 lg:gap-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10"
                >
                  <div className="p-2 rounded-lg bg-primary/30">
                    <feature.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-primary-foreground/90">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Floating Stats Card - Takes 5 columns */}
          <motion.div
            initial={{ opacity: 0, x: 100, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-primary/20 rounded-[40px] blur-2xl" />
              
              {/* Card */}
              <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="text-primary-foreground/70 text-sm font-medium">
                    Trusted by 2,500+ customers
                  </span>
                </div>

                <div className="space-y-6">
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-primary-foreground/60 text-sm">Avg. Savings</span>
                      <span className="text-secondary font-bold">↑ 78%</span>
                    </div>
                    <div className="font-display text-3xl font-bold text-primary-foreground">
                      ₦2.5M<span className="text-lg font-normal text-primary-foreground/60">/year</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/10 text-center">
                      <div className="font-display text-2xl font-bold text-primary">5,000+</div>
                      <div className="text-xs text-primary-foreground/60">Panels Installed</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/10 text-center">
                      <div className="font-display text-2xl font-bold text-secondary">15M+</div>
                      <div className="text-xs text-primary-foreground/60">kWh Generated</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/20 border border-secondary/30">
                    <Leaf className="w-8 h-8 text-secondary" />
                    <div>
                      <div className="font-bold text-primary-foreground">8,000+ Tons</div>
                      <div className="text-xs text-primary-foreground/60">CO₂ Emissions Saved</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-primary-foreground/60"
        >
          <span className="text-xs font-medium tracking-wider uppercase">Scroll to explore</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
