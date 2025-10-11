"use client";
import { useEffect, useState } from "react";


interface NumbersboxProps {
  num: number;
  text: string;
  duration?: number; 
}

const Numbersbox = ({ num, text, duration = 3000 }: NumbersboxProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;

    const easeOutQuad = (t: number) => t * (2 - t); 

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1); 
      const easedProgress = easeOutQuad(progress); 
      const currentCount = Math.floor(easedProgress * num);
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(num); 
      }
    };

    requestAnimationFrame(step);
  }, [num, duration]);

  return (
    <div className="flex-col text-start">
      <p className="text-myOrange text-[32px] font-bold">{count}+</p>
      <p className="text-base font-normal text-foreground/60">{text}</p>
    </div>
  );
};

export default Numbersbox;
