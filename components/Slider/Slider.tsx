"use client";
import React, { useState, useRef, useEffect } from "react";
import SectionsTit from "../SectionsTit";

interface SliderProps {
  children: React.ReactNode[];
  cardsPerView?: number;
  title?: string;
  locale?: string; 
}

const Slider: React.FC<SliderProps> = ({
  children,
  cardsPerView: initialCardsPerView = 3,
  title,
  locale = "en", 
}) => {
  const [cardsPerView, setCardsPerView] = useState(initialCardsPerView);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const totalCards = children.length;
  const maxIndex = Math.max(0, totalCards - cardsPerView);
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < maxIndex;

  const isRTL = locale === "ar"; 

  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      let newCardsPerView = initialCardsPerView;

      if (width < 640) {
        newCardsPerView = Math.min(initialCardsPerView, 1);
      } else if (width < 1024) {
        newCardsPerView = Math.min(initialCardsPerView, 2);
      } else if (width < 1280) {
        newCardsPerView = Math.min(initialCardsPerView, 3);
      } else {
        newCardsPerView = initialCardsPerView;
      }

      setCardsPerView(newCardsPerView);
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  const handlePrev = () => {
    if (canGoPrev && !isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const handleNext = () => {
    if (canGoNext && !isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  const getCardWidth = () => {
    switch (cardsPerView) {
      case 1:
        return "w-full";
      case 2:
        return "w-[48%]";
      case 3:
        return "w-1/3";
      case 4:
        return "w-[23.23%]";
      default:
        return "w-1/3";
    }
  };

  const getGapClass = () => {
    switch (cardsPerView) {
      case 1:
        return "gap-4";
      case 2:
        return "gap-[20px]";
      case 3:
        return "gap-6";
      case 4:
        return "gap-8";
      default:
        return "gap-6";
    }
  };

  const getTransformValue = () => {
    const cardWidthPercent = 100 / cardsPerView;
    return currentIndex * cardWidthPercent;
  };

  const mergeClass = (...classes: string[]) =>
    classes.filter(Boolean).join(" ");

  return (
    <div className="myContainer mx-auto" dir={isRTL ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between mb-14.5">
        <SectionsTit title={title} />
        <div className="flex items-center gap-[20px]">
         
          <button
            onClick={isRTL ? handleNext : handlePrev}
            disabled={!(isRTL ? canGoNext : canGoPrev) || isTransitioning}
            className={mergeClass(
              "w-[50px] h-[50px] rounded-full flex items-center justify-center transition-all duration-300",
              (isRTL ? canGoNext : canGoPrev) && !isTransitioning
                ? "bg-myOrange text-white hover:opacity-90"
                : " bg-[#EFEFEF] text-foreground cursor-not-allowed"
            )}
          >
            {isRTL ? (
              
              <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                <path
                  d="M1.5 1L8.5 8L1.5 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              
              <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                <path
                  d="M8.5 1L1.5 8L8.5 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          
          <button
            onClick={isRTL ? handlePrev : handleNext}
            disabled={!(isRTL ? canGoPrev : canGoNext) || isTransitioning}
            className={mergeClass(
              "w-[50px] h-[50px] rounded-full flex items-center justify-center transition-all duration-300",
              (isRTL ? canGoPrev : canGoNext) && !isTransitioning
                ? "bg-myOrange text-white hover:opacity-90"
                : " bg-[#EFEFEF] text-foreground cursor-not-allowed"
            )}
          >
            {isRTL ? (
             
              <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                <path
                  d="M8.5 1L1.5 8L8.5 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              
              <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                <path
                  d="M1.5 1L8.5 8L1.5 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          ref={sliderRef}
          className={mergeClass(
            "flex transition-transform duration-300 ease-out",
            getGapClass()
          )}
          style={{
            transform: `translateX(-${getTransformValue()}%)`,
          }}
        >
          {children.map((child, index) => (
            <div
              key={index}
              className={mergeClass("flex-shrink-0", getCardWidth())}
            >
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slider;
