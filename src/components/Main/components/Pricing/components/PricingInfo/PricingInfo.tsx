import Image from "next/image";

import warning from "../../../../../../../public/icons/warning.svg";
import styles from "./PricingInfo.module.scss";

function PricingInfo() {
  return (
    <div className={styles.info}>
      <Image src={warning} alt="warning" />
      <div className={styles.info__text}>
        Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
        результат, чем за 1 месяц
      </div>
    </div>
  );
}

export default PricingInfo;
