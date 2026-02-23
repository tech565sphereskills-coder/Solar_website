import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Gift, Clock, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

const ExitIntentPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    const hasSeenExitPopup = localStorage.getItem("exit-popup-seen");
    if (hasSeenExitPopup) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setIsOpen(true);
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };

    // Small delay before enabling
    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 5000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("exit-popup-seen", "true");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Discount Code Unlocked! 🎉",
      description: "Check your email for your exclusive 15% discount code.",
    });
    
    setIsSubmitting(false);
    handleClose();
  };

  const formatTime = (num: number) => num.toString().padStart(2, "0");

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          
          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateX: -15 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotateX: 15 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-lg"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-destructive via-primary to-tertiary p-1">
              {/* Animated confetti-like elements */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: -100, x: Math.random() * 400, opacity: 0 }}
                  animate={{ 
                    y: 400, 
                    opacity: [0, 1, 1, 0],
                    rotate: Math.random() * 360 
                  }}
                  transition={{ 
                    duration: 3 + Math.random() * 2, 
                    repeat: Infinity, 
                    delay: Math.random() * 2 
                  }}
                  className="absolute w-3 h-3 bg-primary-foreground/40 rounded-sm"
                />
              ))}
              
              <div className="relative bg-background rounded-[22px] overflow-hidden">
                {/* Close button */}
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>

                {/* Top banner */}
                <div className="bg-gradient-to-r from-destructive to-primary p-3 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center justify-center gap-2 text-primary-foreground font-bold"
                  >
                    <Clock className="w-5 h-5" />
                    <span>WAIT! Limited Time Offer</span>
                  </motion.div>
                </div>

                <div className="p-6 md:p-8">
                  {/* Gift icon */}
                  <motion.div
                    animate={{ 
                      rotate: [-5, 5, -5],
                      y: [0, -5, 0] 
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center"
                  >
                    <Gift className="w-10 h-10 text-primary-foreground" />
                  </motion.div>

                  {/* Content */}
                  <div className="text-center mb-6">
                    <h3 className="text-3xl font-bold text-foreground mb-2">
                      Wait! Get <span className="text-primary">15% OFF</span>
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Your solar installation when you book today!
                    </p>

                    {/* Countdown timer */}
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <div className="bg-muted rounded-xl p-3 min-w-[70px]">
                        <div className="text-2xl font-bold text-primary">{formatTime(timeLeft.minutes)}</div>
                        <div className="text-xs text-muted-foreground">MINUTES</div>
                      </div>
                      <span className="text-2xl font-bold text-primary">:</span>
                      <div className="bg-muted rounded-xl p-3 min-w-[70px]">
                        <div className="text-2xl font-bold text-primary">{formatTime(timeLeft.seconds)}</div>
                        <div className="text-xs text-muted-foreground">SECONDS</div>
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {["Free Installation", "25-Year Warranty", "₦50k+ Savings"].map((benefit) => (
                        <span
                          key={benefit}
                          className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium"
                        >
                          ✓ {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      type="email"
                      placeholder="Enter your email for discount code"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 rounded-xl text-center border-2 border-muted focus:border-primary"
                      required
                    />
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 rounded-xl text-base font-bold group"
                      variant="hero"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Zap className="w-5 h-5" />
                        </motion.div>
                      ) : (
                        <>
                          Claim My 15% Discount
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </form>

                  {/* No thanks link */}
                  <button
                    onClick={handleClose}
                    className="w-full mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    No thanks, I'll pay full price
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ExitIntentPopup;
