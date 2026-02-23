import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, X, Zap, Users, ShoppingBag } from "lucide-react";

interface Notification {
  id: number;
  type: "purchase" | "signup" | "quote";
  name: string;
  location: string;
  product?: string;
  timeAgo: string;
}

const notifications: Notification[] = [
  {
    id: 1,
    type: "purchase",
    name: "Chinedu O.",
    location: "Lagos",
    product: "5kW Solar Panel System",
    timeAgo: "2 minutes ago",
  },
  {
    id: 2,
    type: "signup",
    name: "Amina B.",
    location: "Abuja",
    timeAgo: "5 minutes ago",
  },
  {
    id: 3,
    type: "quote",
    name: "Emmanuel K.",
    location: "Port Harcourt",
    product: "Commercial Installation",
    timeAgo: "8 minutes ago",
  },
  {
    id: 4,
    type: "purchase",
    name: "Fatima M.",
    location: "Kano",
    product: "3kW Home System",
    timeAgo: "12 minutes ago",
  },
  {
    id: 5,
    type: "signup",
    name: "Oluwaseun T.",
    location: "Ibadan",
    timeAgo: "15 minutes ago",
  },
  {
    id: 6,
    type: "quote",
    name: "Blessing A.",
    location: "Enugu",
    product: "Solar Battery Package",
    timeAgo: "18 minutes ago",
  },
  {
    id: 7,
    type: "purchase",
    name: "Yusuf I.",
    location: "Kaduna",
    product: "10kW Industrial System",
    timeAgo: "22 minutes ago",
  },
  {
    id: 8,
    type: "signup",
    name: "Grace N.",
    location: "Benin City",
    timeAgo: "25 minutes ago",
  },
];

const SocialProofNotifications = () => {
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [notificationIndex, setNotificationIndex] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    // Initial delay before showing first notification
    const initialDelay = setTimeout(() => {
      showNotification();
    }, 10000);

    return () => clearTimeout(initialDelay);
  }, [isDismissed]);

  useEffect(() => {
    if (!isVisible || isDismissed) return;

    // Hide notification after 5 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 5000);

    return () => clearTimeout(hideTimer);
  }, [currentNotification, isDismissed]);

  useEffect(() => {
    if (isDismissed) return;

    // Show next notification every 40 seconds
    const interval = setInterval(() => {
      showNotification();
    }, 40000);

    return () => clearInterval(interval);
  }, [isDismissed, notificationIndex]);

  const showNotification = () => {
    const nextIndex = (notificationIndex + 1) % notifications.length;
    setNotificationIndex(nextIndex);
    setCurrentNotification(notifications[nextIndex]);
    setIsVisible(true);
  };

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "purchase":
        return <ShoppingBag className="w-5 h-5 text-secondary" />;
      case "signup":
        return <Users className="w-5 h-5 text-primary" />;
      case "quote":
        return <Zap className="w-5 h-5 text-tertiary" />;
      default:
        return <Zap className="w-5 h-5 text-primary" />;
    }
  };

  const getMessage = (notification: Notification) => {
    switch (notification.type) {
      case "purchase":
        return `just purchased ${notification.product}`;
      case "signup":
        return "just signed up for solar consultation";
      case "quote":
        return `requested a quote for ${notification.product}`;
      default:
        return "took action";
    }
  };

  return (
    <AnimatePresence>
      {isVisible && currentNotification && (
        <motion.div
          initial={{ opacity: 0, x: -100, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-6 left-6 z-40 max-w-sm"
        >
          <div className="relative bg-background rounded-2xl shadow-elevated border border-border p-4 pr-10 overflow-hidden">
            {/* Gradient accent */}
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-tertiary to-secondary" />
            
            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute top-2 right-2 p-1 rounded-full hover:bg-muted transition-colors"
              aria-label="Dismiss notifications"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>

            <div className="flex items-start gap-3 pl-2">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring" }}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0"
              >
                {getIcon(currentNotification.type)}
              </motion.div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">{currentNotification.name}</span>{" "}
                  <span className="text-muted-foreground">{getMessage(currentNotification)}</span>
                </p>
                
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {currentNotification.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {currentNotification.timeAgo}
                  </span>
                </div>
              </div>
            </div>

            {/* Verified badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-3 pl-2 flex items-center gap-1.5"
            >
              <span className="w-4 h-4 rounded-full bg-secondary/20 flex items-center justify-center">
                <span className="text-[10px]">✓</span>
              </span>
              <span className="text-xs text-muted-foreground">Verified by Solar Zinc</span>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 5, ease: "linear" }}
              className="absolute bottom-0 left-0 h-0.5 bg-primary"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialProofNotifications;
