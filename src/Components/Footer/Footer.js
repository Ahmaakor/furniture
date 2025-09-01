import React from 'react'
import { Link } from 'react-router-dom'
import styles from "./Footer.module.css"

function Footer() {
  return (
    <div className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.top}>
                    <div className={styles.about}>
                        <div className={styles.companyName}>StackSmith</div>
                        <div className={styles.txt}>At HomeSmart, we make living easy and stylish. Whether you're designing a cozy nook or a full home makeover, we provide expert guidance and unique exclusive pieces. Start your next transformation with confidence. Furnish with HomeSmart today!</div>
                    </div>
                    <div className={styles.quickLinks}>
                        <h3 className={styles.about}>Quick Links</h3>
                        <Link to="/" >Home</Link>
                        <Link to="/product" >Product</Link>
                        <Link to="/cart" >Cart</Link>
                        <Link to="/login" >Login</Link>
                        <Link to="/signup" >Signup</Link>
                    </div>
                </div>
                <div className={styles.down}>
                    <div className={styles.copy}> &copy;Copy All Right Reserved 2025.</div>
                </div>
            </div>
        </div>
  )
}

export default Footer