import React from 'react'
import styles from "./WhyShopWithUs.module.css"
import { FaShippingFast } from "react-icons/fa";
import { MdHighQuality } from "react-icons/md";
import { MdOutlinePayment } from "react-icons/md";
import { MdOutlineConnectWithoutContact } from "react-icons/md";


function WhyShopWithUs() {
  return (
    <div className={styles.whyShop}>
      <div className={`container ${styles.container}`}>
        <div className={styles.title} >
            Why Shop With Us?
        </div>
        <div className={styles.cards} >
            <div className={styles.card} >
                <div className={styles.icon} ><FaShippingFast /></div>
                <div className={styles.key} >Fast Delivery</div>
                <div className={styles.desc} >NationWide Delivery Within 5 days.</div>
            </div>
            <div className={styles.card} >
                <div className={styles.icon} ><MdHighQuality /></div>
                <div className={styles.key} >Premium Quality</div>
                <div className={styles.desc} >Durable long-lasting materials.</div>
            </div>
            <div className={styles.card} >
                <div className={styles.icon} ><MdOutlinePayment /></div>
                <div className={styles.key} >Easy Payment</div>
                <div className={styles.desc} >Flexible installment plans.</div>
            </div>
            <div className={styles.card} >
                <div className={styles.icon} > <MdOutlineConnectWithoutContact /></div>
                <div className={styles.key} >Eco-Friendly</div>
                <div className={styles.desc} >Sustainable wood &fabriscs.</div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default WhyShopWithUs