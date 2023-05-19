import { useEffect, useState } from 'react';
import {roundTwoReleaseDate, roundTwoTargetDate, targetDate} from './constants.js'

const useCountdown = () => {
  const countDownDate = roundTwoReleaseDate;

  const [countDown, setCountDown] = useState(
    countDownDate - new Date().getTime()
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCountDown(countDownDate - new Date().getTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [countDownDate]);

  return getReturnValues(countDown);
};

const getReturnValues = (countDown) => {
  // calculate time left
  const days = Math.floor(countDown / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (countDown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((countDown % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((countDown % (1000 * 60)) / 1000);

  if(days < 0 && hours < 0 && minutes < 0 && seconds < 0) {
    return [0, 0, 0, 0]
  }

  return [days, hours, minutes, seconds];
};

export { useCountdown };
