import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { format } from "date-fns";
import { 
  Calendar as CalendarIcon, 
  MapPin, 
  Wrench, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Home,
  Building2,
  Settings,
  Zap,
  Phone,
  User,
  Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Service Type", icon: Wrench },
  { id: 2, title: "Date & Time", icon: CalendarIcon },
  { id: 3, title: "Your Details", icon: User },
  { id: 4, title: "Confirmation", icon: CheckCircle2 },
];

const serviceTypes = [
  {
    id: "residential",
    title: "Residential Installation",
    description: "Complete home solar system setup",
    icon: Home,
    price: "From ₦1.5M",
  },
  {
    id: "commercial",
    title: "Commercial Installation",
    description: "Business & industrial solar solutions",
    icon: Building2,
    price: "Custom Quote",
  },
  {
    id: "maintenance",
    title: "Maintenance & Repair",
    description: "System inspection and repairs",
    icon: Settings,
    price: "From ₦50,000",
  },
  {
    id: "upgrade",
    title: "System Upgrade",
    description: "Expand your existing solar system",
    icon: Zap,
    price: "From ₦500,000",
  },
];

const BookingForm = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: "",
    date: undefined as Date | undefined,
    name: "",
    email: "",
    phone: "",
    location: "",
    notes: "",
  });

  const handleServiceSelect = (serviceId: string) => {
    setFormData({ ...formData, serviceType: serviceId });
  };

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    // Handle form submission
    setCurrentStep(4);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.serviceType !== "";
      case 2:
        return formData.date !== undefined;
      case 3:
        return formData.name && formData.email && formData.phone && formData.location;
      default:
        return true;
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <section id="booking" className="py-20 lg:py-32" ref={ref}>
      <div className="container-solar">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-4"
          >
            Book Installation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4"
          >
            Schedule Your{" "}
            <span className="text-gradient-solar">Solar Installation</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            Book your installation in just a few simple steps
          </motion.p>
        </div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="flex justify-between items-center">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;

              return (
                <div key={step.id} className="flex items-center">
                  <motion.div
                    className={cn(
                      "flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300",
                      isActive && "bg-primary border-primary text-primary-foreground scale-110",
                      isCompleted && "bg-secondary border-secondary text-secondary-foreground",
                      !isActive && !isCompleted && "border-border text-muted-foreground"
                    )}
                    animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <StepIcon className="w-5 h-5" />
                    )}
                  </motion.div>
                  <span className={cn(
                    "hidden sm:block ml-3 font-medium text-sm",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className="flex-1 h-0.5 mx-4 bg-border min-w-[40px] sm:min-w-[60px]">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                        initial={{ width: "0%" }}
                        animate={{ width: isCompleted ? "100%" : "0%" }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Form Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto bg-card rounded-3xl shadow-elevated border border-border overflow-hidden"
        >
          <div className="p-8 lg:p-12">
            <AnimatePresence mode="wait">
              {/* Step 1: Service Type */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                    Select Your Service
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {serviceTypes.map((service) => {
                      const ServiceIcon = service.icon;
                      const isSelected = formData.serviceType === service.id;

                      return (
                        <motion.button
                          key={service.id}
                          onClick={() => handleServiceSelect(service.id)}
                          className={cn(
                            "p-6 rounded-2xl border-2 text-left transition-all duration-300",
                            isSelected 
                              ? "border-primary bg-primary/5 shadow-solar" 
                              : "border-border hover:border-primary/50 hover:bg-muted/50"
                          )}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="flex items-start gap-4">
                            <div className={cn(
                              "p-3 rounded-xl transition-colors",
                              isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
                            )}>
                              <ServiceIcon className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-foreground mb-1">
                                {service.title}
                              </h4>
                              <p className="text-sm text-muted-foreground mb-2">
                                {service.description}
                              </p>
                              <span className="text-sm font-medium text-primary">
                                {service.price}
                              </span>
                            </div>
                            {isSelected && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="text-primary"
                              >
                                <CheckCircle2 className="w-6 h-6" />
                              </motion.div>
                            )}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Date Selection */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                    Choose Your Preferred Date
                  </h3>
                  <div className="flex flex-col items-center">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full max-w-md justify-start text-left font-normal h-14 text-lg",
                            !formData.date && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-3 h-5 w-5" />
                          {formData.date ? (
                            format(formData.date, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="center">
                        <Calendar
                          mode="single"
                          selected={formData.date}
                          onSelect={(date) => setFormData({ ...formData, date })}
                          disabled={(date) => date < new Date()}
                          initialFocus
                          className="p-3 pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>

                    {formData.date && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-8 p-6 bg-muted/50 rounded-2xl text-center"
                      >
                        <p className="text-muted-foreground mb-2">Selected Date</p>
                        <p className="font-display text-2xl font-bold text-foreground">
                          {format(formData.date, "EEEE, MMMM do, yyyy")}
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Our team will contact you to confirm the exact time
                        </p>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Contact Details */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                    Your Contact Details
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="pl-12 h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="pl-12 h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="phone"
                          placeholder="+234 800 123 4567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="pl-12 h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-foreground">Installation Address</Label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="location"
                          placeholder="Lagos, Nigeria"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="pl-12 h-12"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Confirmation */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="w-24 h-24 mx-auto bg-secondary/20 rounded-full flex items-center justify-center mb-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
                    >
                      <CheckCircle2 className="w-12 h-12 text-secondary" />
                    </motion.div>
                  </motion.div>
                  
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="font-display text-3xl font-bold text-foreground mb-4"
                  >
                    Booking Confirmed!
                  </motion.h3>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-muted-foreground mb-8 max-w-md mx-auto"
                  >
                    Thank you for choosing Solar-Zinc! Our team will contact you within 24 hours to confirm your appointment.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-muted/50 rounded-2xl p-6 max-w-md mx-auto text-left"
                  >
                    <h4 className="font-semibold text-foreground mb-4">Booking Summary</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Service:</span>
                        <span className="font-medium text-foreground capitalize">
                          {serviceTypes.find(s => s.id === formData.serviceType)?.title}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date:</span>
                        <span className="font-medium text-foreground">
                          {formData.date && format(formData.date, "PPP")}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Location:</span>
                        <span className="font-medium text-foreground">{formData.location}</span>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-8"
                  >
                    <Button 
                      variant="hero" 
                      size="lg"
                      onClick={() => {
                        setCurrentStep(1);
                        setFormData({
                          serviceType: "",
                          date: undefined,
                          name: "",
                          email: "",
                          phone: "",
                          location: "",
                          notes: "",
                        });
                      }}
                    >
                      Book Another Service
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            {currentStep < 4 && (
              <div className="flex justify-between mt-10 pt-6 border-t border-border">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
                <Button
                  variant="hero"
                  onClick={currentStep === 3 ? handleSubmit : handleNext}
                  disabled={!canProceed()}
                  className="gap-2"
                >
                  {currentStep === 3 ? "Confirm Booking" : "Continue"}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingForm;
