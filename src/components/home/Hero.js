"use client";
import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Image from "next/image";

const SLIDES = [
  { src: "/burger.jpeg", alt: "Stacked burger with melted cheese" },
  { src: "/cake.jpeg", alt: "Slice of layered cake" },
  { src: "/milkshake.jpeg", alt: "Thick milkshake in a glass" },
];

const Hero = () => {
  return (
    <Carousel
      autoPlay
      showStatus={false}
      showThumbs={false}
      infiniteLoop
      emulateTouch
      className="custom-carousel"
    >
      {SLIDES.map((slide) => (
        <div className="relative h-[50vh] sm:h-[60vh] w-full" key={slide.src}>
          <Image
            fill
            className="object-cover"
            src={slide.src}
            alt={slide.alt}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-char via-char/10 to-transparent" />
        </div>
      ))}
    </Carousel>
  );
};

export default Hero;
