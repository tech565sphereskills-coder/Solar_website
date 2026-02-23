import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import EngagementWidgets from "@/components/EngagementWidgets";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  useEffect(() => {
    // GSAP scroll-triggered animations for all sections
    const sections = document.querySelectorAll(".gsap-reveal");
    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background"
    >
      <Header />
      <main>
        <Hero />
        <div className="gsap-reveal">
          <Partners />
        </div>
        <div className="gsap-reveal">
          <Features />
        </div>
        <div className="gsap-reveal">
          <HowItWorks />
        </div>
        <div className="gsap-reveal">
          <Testimonials />
        </div>
        <div className="gsap-reveal">
          <FAQ />
        </div>
        <div className="gsap-reveal">
          <CTA />
        </div>
      </main>
      <Footer />
      <EngagementWidgets />
    </motion.div>
  );
};

export default Index;
