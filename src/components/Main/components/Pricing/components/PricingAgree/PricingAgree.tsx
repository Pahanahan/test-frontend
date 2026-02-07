import { useState, useRef } from "react";

import styles from "./PricingAgree.module.scss";

function PricingAgree() {
  const [checkboxError, setCheckboxError] = useState<boolean>(false);
  const checkboxRef = useRef<HTMLInputElement | null>(null);

  const handleBuyTariff = () => {
    if (!checkboxRef.current?.checked) {
      setCheckboxError(true);
    }
  };

  const handleChangeChecked = () => {
    if (checkboxError) {
      setCheckboxError(false);
    }
  };

  const className = `${styles["agree__checkbox"]} ${checkboxError ? styles["agree__checkbox--error"] : ""}`;

  return (
    <div className={styles.agree}>
      <label className={styles.agree__label}>
        <input
          onChange={handleChangeChecked}
          ref={checkboxRef}
          type="checkbox"
        />
        <span className={className}></span>
        <p className={styles["agree__box-text"]}>
          Я согласен с <a href="#">офертой рекуррентных платежей</a> и{" "}
          <a href="#">Политикой конфиденциальности</a>
        </p>
      </label>
      <button onClick={handleBuyTariff} className={styles.agree__btn}>
        Купить
      </button>
      <p className={styles.agree__descr}>
        Нажимая кнопку «Купить», Пользователь соглашается на разовое списание
        денежных средств для получения пожизненного доступа к приложению.
        Пользователь соглашается, что данные кредитной/дебетовой карты будут
        сохранены для осуществления покупок дополнительных услуг сервиса в
        случае желания пользователя.
      </p>
    </div>
  );
}

export default PricingAgree;
