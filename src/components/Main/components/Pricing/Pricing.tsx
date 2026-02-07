"use client";

import { useState } from "react";

import PricingCard from "./components/PricingCard/PricingCard";
import PricingInfo from "./components/PricingInfo/PricingInfo";
import PricingAgree from "./components/PricingAgree/PricingAgree";
import { useTariffs } from "./useTariffs";

import { Tariff, TimeLeft } from "@/src/types/types";
import styles from "./Pricing.module.scss";

function Pricing({ timeLeft }: TimeLeft) {
  const [activeTariff, setActiveTariff] = useState<Tariff | null>(null);

  const data = useTariffs();

  const handleActiveTariff = (tariffKey: Tariff) => {
    setActiveTariff(tariffKey);
  };

  const pricingCard = [...data]
    .sort((a, b) => b.price - a.price)
    .map((tariff) => {
      const tariffKey = `${tariff.id}-${tariff.period}`;
      const promotion = Math.round(
        (1 - tariff.price / tariff.full_price) * 100,
      );

      return (
        <PricingCard
          onClick={() => handleActiveTariff(tariff)}
          tariff={activeTariff}
          key={tariffKey}
          id={tariff.id}
          promotion={promotion}
          period={tariff.period}
          price={tariff.price}
          fullPrice={tariff.full_price}
          isBest={tariff.is_best}
          text={tariff.text}
          timeLeft={timeLeft}
        />
      );
    });

  return (
    <div className={styles.pricing}>
      <div className={styles.pricing__cards}>{pricingCard}</div>
      <PricingInfo />
      <PricingAgree />
    </div>
  );
}

export default Pricing;
