import React from 'react'
import styles from "./Testimonial.module.css"
import { FaStar } from "react-icons/fa";

function Testimonial() {
  return (
    <div className={styles.testimonial}>
        <div className={`container ${styles.container}`}>
            <div className={styles.title}>What Our Clients Says</div>
            <div className={styles.testCards}>
                <div className={styles.card}>
                    <div className={styles.top}>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellendus, assumenda. Nostrum fugit eum optio similique temporibus est repellendus, beatae suscipit? </p>
                    </div>
                    <div className={styles.down}>
                        <div className={styles.profilePic}><img src="https://avatars.mds.yandex.net/get-yapic/27232/AET5BT9wsGqH5PebAqSp7VrHfvc-1/orig" alt="" /></div>
                        <div className={styles.info}>
                            <div className={styles.star}><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div>
                            <div className={styles.name}>John  Doe</div>
                        </div>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.top}>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellendus, assumenda. Nostrum fugit eum optio similique temporibus est repellendus, beatae suscipit? </p>
                    </div>
                    <div className={styles.down}>
                        <div className={styles.profilePic}><img src="https://avatars.mds.yandex.net/i?id=67ff06377da1581bcbbe857b8c90c83a8ef3ea45-5252983-images-thumbs&n=13" alt="" /></div>
                        <div className={styles.info}>
                            <div className={styles.star}><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div>
                            <div className={styles.name}>John  Doe</div>
                        </div>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.top}>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellendus, assumenda. Nostrum fugit eum optio similique temporibus est repellendus, beatae suscipit? </p>
                    </div>
                    <div className={styles.down}>
                        <div className={styles.profilePic}><img src="https://avatars.mds.yandex.net/i?id=d430c088440215b2c6e89b7332c6d5c097e4e378-4936976-images-thumbs&n=13" alt="" /></div>
                        <div className={styles.info}>
                            <div className={styles.star}><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div>
                            <div className={styles.name}>John  Doe</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Testimonial