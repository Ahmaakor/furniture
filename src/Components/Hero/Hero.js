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
        </div>
      </div>
    </div>
  );
}

export default Hero;
