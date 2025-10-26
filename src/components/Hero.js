import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Smartphone,
  Brain,
  Cloud,
  Zap,
  Rocket,
  ChevronDown,
} from "lucide-react";
// Removed problematic @appletosolutions/reactbits import

const Hero = () => {
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const services = [
    { icon: Globe, title: "Web", color: "from-pink-500 to-purple-500" },
    {
      icon: Smartphone,
      title: "Mobile",
      color: "from-pink-500 to-purple-500",
    },
    { icon: Brain, title: "AI", color: "from-pink-500 to-purple-500" },
    { icon: Cloud, title: "SaaS", color: "from-pink-500 to-purple-500" },
    { icon: Zap, title: "Automation", color: "from-pink-500 to-purple-500" },
    {
      icon: Rocket,
      title: "What's next",
      color: "from-pink-500 to-purple-500",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentServiceIndex((prev) => (prev + 1) % services.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [services.length]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const popupVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      y: -30,
      scale: 0.8,
      transition: {
        duration: 0.6,
        ease: "easeIn",
      },
    },
  };

  const backgroundVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Black Background */}
      <div className="absolute inset-0 bg-black" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Main Heading */}
          <motion.div variants={itemVariants} className="mb-12">
            <motion.h2
              className="text-lg md:text-xl font-medium text-white/60 mb-6 tracking-wider"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              let's talk about
            </motion.h2>
          </motion.div>

          {/* Sequential Service Text as Main Content */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center items-center mb-16"
          >
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentServiceIndex}
                variants={popupVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="text-6xl md:text-8xl font-bold"
              >
                <span
                  className={`bg-gradient-to-r ${services[currentServiceIndex].color} bg-clip-text text-transparent`}
                >
                  {services[currentServiceIndex].title}.
                </span>
              </motion.h1>
            </AnimatePresence>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Get In Touch
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              View My Work
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white"
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
