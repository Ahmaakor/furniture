import React from "react";
import { Link } from "react-router-dom";
import styles from "./Featured.module.css";

function Featured() {
  return (
    <div className={styles.featured}>
      <div className={`container ${styles.container}`}>
        <div className={styles.title}>Featured Collections</div>
        <div className={styles.featuredCards}>
          <div className={`${styles.card} ${styles.card1}`}>
            <div className={styles.img}>
              <img
                src="https://i.pinimg.com/originals/82/34/5d/82345d989630d9b4b8dcca81eb317c46.png"
                alt=""
              />
            </div>
            <div className={styles.text}>
              <div className={styles.headline}>Classic Wooden Chair</div>
              <div className={styles.desc}>
                Elegant form and warm wood tones combine to deliver a timeless
                dining chair that complements modern and traditional interiors.
              </div>
              <div className={styles.button}>
                <Link className={styles.btn} to="/product">
                  View Collection
                </Link>
              </div>
            </div>
          </div>
          <div className={`${styles.card} ${styles.card2}`}>
            <div className={styles.img}>
              <img
                src="https://avatars.mds.yandex.net/i?id=6c6bff08cf9d6fd5b4e1d096a50e9a66956c6777-8487335-images-thumbs&n=13"
                alt=""
              />
            </div>
            <div className={styles.text}>
              <div className={styles.headline}>Heritage Armchair</div>
              <div className={styles.desc}>
                Hand-carved frame and exquisite upholstery — a statement piece
                for refined living spaces that honors craftsmanship.
              </div>
              <div className={styles.button}>
                <Link className={styles.btn} to="/product">
                  View Collection
                </Link>
              </div>
            </div>
          </div>
          <div className={`${styles.card} ${styles.card3}`}>
            <div className={styles.img}>
              <img
                src="https://images.homedepot-static.com/productImages/896aa62f-442b-4ff6-a597-e38b7d331683/svn/dark-green-dark-brown-noble-house-accent-chairs-7130-64_400.jpg"
                alt=""
              />
            </div>
            <div className={styles.text}>
              <div className={styles.headline}>Accent Chair</div>
              <div className={styles.desc}>
                A refined accent piece for lounge and reading nooks — delicate
                details and plush comfort.
              </div>
              <div className={styles.button}>
                <Link className={styles.btn} to="/product">
                  View Collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Featured;
