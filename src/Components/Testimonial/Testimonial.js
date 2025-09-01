import React from 'react'
import styles from "./Testimonial.module.css"
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";

function Testimonial() {
  return (
    <div className={styles.testimonial}>
        <div className={`container ${styles.container}`}>
            <div className={styles.title}>What Our Clients Says</div>
            <div className={styles.testCards}>
                <div className={styles.card}>
                    <div className={styles.top}>
                        <p>StackSmith transformed my living room! Stylish furniture, top quality, and affordable prices. Delivery was quick and hassle-free—highly recommended.”</p>
                    </div>
                    <div className={styles.down}>
                        <div className={styles.profilePic}><img src="https://avatars.mds.yandex.net/i?id=b9b15f9931052416bfca24ea2e8c57442f233e59-9068434-images-thumbs&ref=rim&n=33&w=300&h=300" alt="" /></div>
                        <div className={styles.info}>
                            <div className={styles.star}><FaStar /><FaStar /><FaStar /><FaRegStar /><FaRegStar /></div>
                            <div className={styles.name}>Abbey Olawale</div>
                        </div>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.top}>
                        <p>“I love my new dining set! It’s sturdy, elegant, and fits perfectly. Customer support guided me throughout the buying process. Also I really love thier service.”</p>
                    </div>
                    <div className={styles.down}>
                        <div className={styles.profilePic}><img src="https://avatars.mds.yandex.net/get-yapic/6218514/jePie26xUj9e0iVMbGI4pBMgfNA-1/orig" alt="" /></div>
                        <div className={styles.info}>
                            <div className={styles.star}><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></div>
                            <div className={styles.name}>Isaac Newton</div>
                        </div>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.top}>
                        <p>“Best purchase ever! The sofa is super comfortable, durable, and adds charm to my home. My family really love your products. StackSmith delivers true value.”</p>
                    </div>
                    <div className={styles.down}>
                        <div className={styles.profilePic}><img src="https://avatars.mds.yandex.net/i?id=b3275c946c1cfe3f9fa46be4603f0588f59f743f-4078040-images-thumbs&n=13" alt="" /></div>
                        <div className={styles.info}>
                            <div className={styles.star}><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div>
                            <div className={styles.name}>Mary Tella</div>
                        </div>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.top}>
                        <p>“From browsing to delivery, the experience was seamless. Beautiful designs, excellent craftsmanship, and reliable service made my purchase worthwhile.”</p>
                    </div>
                    <div className={styles.down}>
                        <div className={styles.profilePic}><img src="https://avatars.mds.yandex.net/i?id=9e4845868fbbd6c43e034765ae76429abd7f4929-4078141-images-thumbs&n=13" alt="" /></div>
                        <div className={styles.info}>
                            <div className={styles.star}><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></div>
                            <div className={styles.name}>Sans Franco</div>
                        </div>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.top}>
                        <p>“I ordered a bedroom set, and it exceeded expectations. High-quality wood, modern finish, and timely delivery made everything perfect.”</p>
                    </div>
                    <div className={styles.down}>
                        <div className={styles.profilePic}><img src="https://miro.medium.com/v2/resize:fit:2400/1*kT5hPwNfJ-Tjmv_JPKmCig.jpeg" alt="" /></div>
                        <div className={styles.info}>
                            <div className={styles.star}><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></div>
                            <div className={styles.name}>Frank Caleb</div>
                        </div>
                    </div>
                </div>
                <div className={styles.card}>
                    <div className={styles.top}>
                        <p>“Fantastic store! Unique designs, fair pricing, and trustworthy service. My home looks more stylish than ever. StackSmith never disappoints.”</p>
                    </div>
                    <div className={styles.down}>
                        <div className={styles.profilePic}><img src="https://avatars.mds.yandex.net/i?id=d430c088440215b2c6e89b7332c6d5c097e4e378-4936976-images-thumbs&n=13" alt="" /></div>
                        <div className={styles.info}>
                            <div className={styles.star}><FaStar /><FaStar /><FaStar /><FaRegStar /><FaRegStar /></div>
                            <div className={styles.name}>Jerry Smith</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Testimonial