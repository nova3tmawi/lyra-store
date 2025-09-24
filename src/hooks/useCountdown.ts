// src/hooks/useCountdown.ts
"use client";

import { useEffect, useState } from 'react';

export const useCountdown = (targetDate: number) => {
  const [timeLeft, setTimeLeft] = useState(targetDate - new Date().getTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(targetDate - new Date().getTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return getReturnValues(timeLeft);
};

const getReturnValues = (countdown: number) => {
  if (countdown < 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true };
  }
  
  const days = Math.floor(countdown / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (countdown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((countdown % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((countdown % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, isFinished: false };
};