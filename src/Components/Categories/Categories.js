import React from "react";
import styles from "./Categories.module.css";

function Categories() {
  return (
    <div className={styles.categories}>
      <div className={`container ${styles.container}`}>
        <div className={styles.title}>Shop by Categories</div>
        <div className={styles.categoriesCards}>
          <div className={styles.card}>
            <div className={styles.imageContainer}><img src="https://i.digsdigs.com/giessegi-modular-living-room-furniture-4.jpg" alt="" /></div>
            <div className={styles.desc}>Living Room</div>
          </div>
          <div className={styles.card}>
            <div className={styles.imageContainer}><img src="https://avatars.mds.yandex.net/i?id=3c8898f407f59aaa4bcb68c27a3c5c6cc4232d41-5271165-images-thumbs&n=13" alt="" /></div>
            <div className={styles.desc}>Bedroom</div>
          </div>
          <div className={styles.card}>
            <div className={styles.imageContainer}><img src="https://i.pinimg.com/originals/e6/19/44/e61944058d96b4bde1f001d806f2df2d.jpg" alt="" /></div>
            <div className={styles.desc}>Dining & Kitchen</div>
          </div>
          <div className={styles.card}>
            <div className={styles.imageContainer}><img src="https://knollmorrison.com/wp-content/uploads/2017/09/DF_BridgesII_SHOT-01_G20_6000x4000.jpg" alt="" /></div>
            <div className={styles.desc}>Office & Study</div>
          </div>
          <div className={styles.card}>
            <div className={styles.imageContainer}><img src="https://paradiseteak.com/wp-content/themes/paradise-teak/images/sliderindex.jpg" alt="" /></div>
            <div className={styles.desc}>Outdoor & Patio</div>
          </div>
          <div className={styles.card}>
            <div className={styles.imageContainer}><img src="https://www.thesimplicityhabit.com/wp-content/uploads/2018/07/AdobeStock_199564842.jpeg" alt="" /></div>
            <div className={styles.desc}>Kids & Nursery</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Categories