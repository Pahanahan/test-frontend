"use client";

import { useState, useEffect } from "react";

import Header from "../components/Header/Header";
import Title from "../components/Title/Title";
import Main from "../components/Main/Main";
import Guarantee from "../components/Guarantee/Guarantee";

function Home() {
  const [timeLeft, setTimeLeft] = useState<number>(120);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  return (
    <>
      <Header timeLeft={timeLeft} />
      <div className="container">
        <Title />
        <Main timeLeft={timeLeft} />
        <Guarantee />
      </div>
    </>
  );
}

export default Home;
