import ImageBG from "./components/ImageBG/ImageBG";
import Pricing from "./components/Pricing/Pricing";

import { TimeLeft } from "@/src/types/types";
import styles from "./Main.module.scss";

function Main({ timeLeft }: TimeLeft) {
  return (
    <section className={styles.main}>
      <ImageBG />
      <Pricing timeLeft={timeLeft} />
    </section>
  );
}

export default Main;
