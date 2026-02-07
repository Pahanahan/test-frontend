import Image from "next/image";

import starWhite from "../../../public/icons/star-white.svg";
import starRed from "../../../public/icons/star-red.svg";
import starYellow from "../../../public/icons/star-yellow.svg";
import { TimeLeft } from "@/src/types/types";
import styles from "./Header.module.scss";

function Header({ timeLeft }: TimeLeft) {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(Math.floor(timeLeft % 60)).padStart(2, "0");

  const image =
    timeLeft >= 30
      ? starYellow
      : timeLeft < 30 && timeLeft > 0
        ? starRed
        : starWhite;

  const cssClass = `${styles.header__time} ${timeLeft >= 30 ? styles["header__time--yellow"] : timeLeft < 30 && timeLeft > 0 ? styles["header__time--red"] : ""}`;

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.header__text}>
          Успейте открыть пробную неделю
        </div>
        <div className={styles.header__box}>
          <Image src={image} width={14} height={14} alt="star"></Image>
          <div className={cssClass}>
            {minutes} : {seconds}
          </div>
          <Image src={image} width={14} height={14} alt="star"></Image>
        </div>
      </div>
    </header>
  );
}

export default Header;
