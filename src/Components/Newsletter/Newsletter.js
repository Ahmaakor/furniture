import React from 'react'
import styles from "./Newsletter.module.css"
// import { FaRegUser } from "react-icons/fa";
import { IoMailOpenOutline } from "react-icons/io5";

function Newsletter() {
  return (
    <div className={styles.testimonial}>
        <div className={`container ${styles.container}`}>
            <div className={styles.text}>
                <div className={styles.title}>Subscibe To Our Newsletter</div>
                <p>Be the first to know about our updates, new added products and Promos dropped.</p>
            </div>
            <form className={styles.formReal}>
                <div className={styles.emailInput}>
                    <div className={styles.icon}><IoMailOpenOutline /></div>
                    <input type="text" placeholder="Enter your Email Address" required/>
                </div>
                <button className={styles.btn} type="submit">Subscribe</button>
            </form>
        </div>
    </div>
  )
}

export default Newsletter