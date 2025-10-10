"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Box, Button, IconButton, Container } from "@mui/material";
import { Brightness4, Brightness7, ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

interface HeroSlide {
  title: string;
  desc: string;
  img: string;
}

export default function LandingPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides: HeroSlide[] = [
    {
      title: "Ace Your JEE",
      desc: "Expert-led courses & mock tests to help you succeed",
      img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&h=900"
    },
    {
      title: "Master NEET",
      desc: "NCERT coverage, quizzes, and mentorship for top medical colleges",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&h=900"
    },
    {
      title: "Crack CET",
      desc: "State-specific prep and question banks for CET success",
      img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&h=900"
    }
  ];

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const timer = setInterval(() => nextSlide(), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={darkMode ? "dark" : ""}>
      {/* Announcement Strip */}
      <Box
        className={`w-full text-center py-2 font-medium transition-colors duration-500 ${
          darkMode ? "bg-gray-800 text-yellow-300" : "bg-yellow-100 text-yellow-800"
        }`}
      >
        🎉 Special Offer: Enroll now and get 20% off on all courses!
      </Box>

      {/* Navbar */}
      <Box
        className={`w-full z-50 shadow-md transition-colors duration-500 ${
          darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
        }`}
      >
        <Container className="flex justify-between items-center py-4">
          {/* ALL Navbar items in ONE flex container */}
          <Box className="flex items-center gap-4 w-full justify-between">
            {/* Logo */}
            <Box className="flex items-center gap-2">
              <Image
                src={darkMode ? "/images/logos/logo-innovative-dark.png" : "/images/logos/logo-innovative.png"}
                alt="Logo"
                width={50}
                height={50}
              />
              <span className="font-bold text-xl">DM Academy</span>
            </Box>

            {/* Right side: Toggle + Sign In/Sign Up */}
            <Box className="flex items-center gap-3">
              {/* Theme toggle as rounded switch */}
              <Box className="flex items-center gap-1 bg-gray-200 dark:bg-gray-700 rounded-full p-1">
                <Brightness4 className={`${darkMode ? "text-gray-400" : "text-yellow-500"}`} />
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={toggleDarkMode}
                  className="toggle-checkbox w-8 h-4 m-0"
                />
                <Brightness7 className={`${darkMode ? "text-yellow-500" : "text-gray-400"}`} />
              </Box>

              {/* Clerk Buttons */}
              <SignInButton>
                <Button variant="outlined">Sign In</Button>
              </SignInButton>
              <SignUpButton>
                <Button variant="contained">Sign Up</Button>
              </SignUpButton>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Slider */}
      <Box
        className={`relative h-screen flex items-center justify-center text-center px-4 transition-colors duration-500 ${
          darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <Image
              src={heroSlides[currentSlide].img}
              alt={heroSlides[currentSlide].title}
              fill
              style={{ objectFit: "cover" }}
              className="z-0"
            />
            <Box className={`absolute inset-0 ${darkMode ? "bg-black/50" : "bg-black/25"}`} />
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="relative z-10 max-w-3xl"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{heroSlides[currentSlide].title}</h1>
          <p className="text-lg md:text-2xl mb-6">{heroSlides[currentSlide].desc}</p>
          <Button
            variant="contained"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3"
          >
            Explore Now
          </Button>
        </motion.div>

        {/* Slider Arrows */}
        <IconButton
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full"
        >
          <ArrowBackIos />
        </IconButton>
        <IconButton
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full"
        >
          <ArrowForwardIos />
        </IconButton>

        {/* Slider Dots */}
        <Box className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-blue-600 dark:bg-yellow-300 w-6"
                  : "bg-white dark:bg-gray-500"
              }`}
            />
          ))}
        </Box>
      </Box>
    </div>
  );
}
