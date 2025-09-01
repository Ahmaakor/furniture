import React from "react";
import { Link } from "react-router-dom";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <div className={styles.hero}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <div className={styles.text}>
            <div className={styles.headline}>Elegant Furnitures</div>
            <p className={styles.desc}>
              At HomeSmart, we make living easy and stylish. Whether you're designing a cozy nook or a full home makeover, we provide expert guidance and unique exclusive pieces. Start your next transformation with confidence. Furnish with HomeSmart today!
            </p>
            <div className={styles.buttons}>
              <Link to="/products" className={styles.shopBtn} >Shop Now</Link>
              <Link to="/" className={styles.exploreBtn} >Explore Collections</Link>
            </div>
          </div>
          {/* <div className={styles.heroImage}>
            <img src="https://avatars.mds.yandex.net/i?id=4c7f126c10cd8a7cddce457f710097e9_l-5233529-images-thumbs&ref=rim&n=13&w=1500&h=1000" alt="" />
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default Hero;
