import Image from "next/image";

import body from "../../../../../public/body.png";
import styles from "./ImageBG.module.scss";

function ImageBG() {
  return <Image className={styles.image} src={body} alt="body" />;
}

export default ImageBG;
