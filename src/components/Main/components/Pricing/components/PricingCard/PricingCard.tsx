import { Tariff } from "@/src/types/types";
import styles from "./PricingCard.module.scss";

interface PricingCardProps {
  onClick: () => void;
  tariff: null | Tariff;
  id: string;
  promotion: number;
  period: string;
  price: number;
  fullPrice: number;
  isBest: boolean;
  text: string;
  timeLeft: number;
}

function PricingCard({
  onClick,
  tariff,
  id,
  promotion,
  period,
  price,
  fullPrice,
  isBest,
  text,
  timeLeft,
}: PricingCardProps) {
  const cardClassName = `${!isBest ? styles.card : ""} ${isBest ? styles["card--best"] : ""} ${tariff?.id === id && tariff?.period === period ? styles["card--active"] : ""}`;

  const priceClassName =
    timeLeft > 0 ? styles.card__price : styles["card__price--hide"];

  const oldPriceClassName =
    timeLeft > 0 ? styles["card__old-price"] : styles["card__old-price--show"];

  return (
    <div className={cardClassName} onClick={onClick}>
      {isBest && <div className={styles.card__best}>хит!</div>}
      <div className={styles.card__promotion}>-{promotion}%</div>
      <div className={styles.card__box}>
        <h3 className={styles.card__title}>{period}</h3>
        <div className={styles["card__price-box"]}>
          <div className={priceClassName}>{price} ₽</div>
          <div className={oldPriceClassName}>{fullPrice} ₽</div>
        </div>
      </div>
      <div className={styles.card__info}>{text}</div>
    </div>
  );
}

export default PricingCard;
