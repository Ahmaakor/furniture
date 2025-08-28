import React from 'react'
import styles from "./Newsletter.module.css"
import { FaRegUser } from "react-icons/fa";
import { IoMailOpenOutline } from "react-icons/io5";

function Newsletter() {
  return (
    <div className={styles.testimonial}>
        <div className={`container ${styles.container}`}>
            <div className={styles.text}>
                <div className={styles.title}>Subscibe To Our Newsletter</div>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellendus, assumenda?</p>
            </div>
            <div className={styles.form}>
                <div className={styles.formTitle}>Enter Your Email Address</div>
                <form className={styles.formReal}>
                    <div className={styles.nameInput}>
                        <div className={styles.icon}><FaRegUser /></div>
                        <input type="text" placeholder="Enter your Fullname" required/>
                    </div>
                    <div className={styles.emailInput}>
                        <div className={styles.icon}><IoMailOpenOutline /></div>
                        <input type="text" placeholder="Enter your Email Address" required/>
                    </div>
                    <button className={styles.btn} type="submit">Subscribe</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Newsletter