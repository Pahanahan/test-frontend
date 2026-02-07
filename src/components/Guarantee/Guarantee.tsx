import styles from "./Guarantee.module.scss";

function Guarantee() {
  return (
    <div className={styles.guarantee}>
      <div className={styles.guarantee__days}>гарантия возврата 30 дней</div>
      <p className={styles.guarantee__text}>
        Мы уверены, что наш план сработает для тебя и ты увидишь видимые
        результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
        деньги в течение 30 дней с момента покупки, если ты не получишь видимых
        результатов.
      </p>
    </div>
  );
}

export default Guarantee;
