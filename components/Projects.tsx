"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Code2, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Projects() {
  const projects = [
    {
      title: "Online Enrollment System",
      description:
        "Comprehensive student enrollment platform with course registration, student management, and administrative features.",
      tags: ["PHP", "MySQL", "Bootstrap"],
      image: "/1.png",
    },
    {
      title: "Library Management System",
      description:
        "Complete library solution for book cataloging, borrowing management, and tracking system with user authentication.",
      tags: ["PHP", "MySQL", "JavaScript"],
      image: "/3.jpg",
    },
    {
      title: "Automated Generated Docs Report",
      description:
        "Automated document generation system for creating professional reports with real-time data integration and export capabilities.",
      tags: ["Next.js", "Supabase", "TypeScript"],
      image: "/4.png",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [projects.length]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  };

  return (
    <section
      id="projects"
      className="relative py-20 px-6 bg-white overflow-hidden"
    >
      {/* Floating orbs in background */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-10 w-72 h-72 bg-red-100/50 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-red-100/50 rounded-full blur-3xl"
      />
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
          Featured <span className="text-red-600">Projects</span>
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Recent work that showcases my skills
        </p>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 w-12 h-12 bg-white border-2 border-gray-300 hover:border-red-600 hover:bg-red-50 rounded-full flex items-center justify-center shadow-lg transition-all"
          >
            <ChevronLeft className="text-gray-700 hover:text-red-600" size={24} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 w-12 h-12 bg-white border-2 border-gray-300 hover:border-red-600 hover:bg-red-50 rounded-full flex items-center justify-center shadow-lg transition-all"
          >
            <ChevronRight className="text-gray-700 hover:text-red-600" size={24} />
          </motion.button>

          {/* Carousel Slides */}
          <div className="relative overflow-hidden h-[600px] rounded-2xl">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0"
              >
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 25px 50px rgba(220, 38, 38, 0.15)",
                  }}
                  className="group relative bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-red-400 transition-all duration-300 h-full shadow-md"
                >
                  {/* Enhanced Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-red-50/0 via-red-50/50 to-red-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <motion.div className="absolute -inset-1 bg-gradient-to-r from-red-400 to-red-600 rounded-2xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500" />

                  {/* Image Container */}
                  <div className="relative h-80 bg-gray-100 overflow-hidden">
                    {projects[currentIndex].image && (
                      <Image
                        src={projects[currentIndex].image}
                        alt={projects[currentIndex].title}
                        fill
                        className="object-cover"
                      />
                    )}
                    {!projects[currentIndex].image && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Code2 size={80} className="text-red-600/30" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-all duration-300 z-10"></div>
                  </div>

                  {/* Content */}
                  <div className="relative p-8 space-y-4">
                    <h3 className="text-3xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                      {projects[currentIndex].title}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {projects[currentIndex].description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {projects[currentIndex].tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-4 py-2 bg-red-50 border border-red-300 rounded-full text-sm text-red-600 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* View Project Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors mt-4 font-medium text-lg"
                    >
                      <span>View Project</span>
                      <ExternalLink size={20} />
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {projects.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => handleDotClick(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? "w-12 h-3 bg-red-600"
                    : "w-3 h-3 bg-gray-300 hover:bg-red-400"
                }`}
              />
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="mt-4 text-center text-gray-600 font-medium">
            {currentIndex + 1} / {projects.length}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
