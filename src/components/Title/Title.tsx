import styles from "./Title.module.scss";

function Title() {
  return (
    <h1 className={styles.title}>
      Выбери подходящий для себя <span>тариф</span>
    </h1>
  );
}

export default Title;
