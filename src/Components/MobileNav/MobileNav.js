import React from 'react';
import styles from "./MobileNav.module.css";
import { Link } from 'react-router-dom';
import { AiOutlineClose } from "react-icons/ai";

const MobileNav = ({ close }) => {
  return (
    <nav className={styles.mobile_nav}>
      <div className={styles.navbar_closer} onClick={close}>
        <AiOutlineClose />
      </div>

      {/* Content */}
      <div className={styles.nav_content_container}>
        <div className={styles.logo_wrapper}>
          <Link to="/" className={styles.logo_link}>
            StackSmith
          </Link>
        </div>

        <ul className={styles.link_wrapper}>
          <li><Link to="/products" className={styles.nav_link}>Product</Link></li>
          <li><Link to="/cart" className={styles.nav_link}>Cart</Link></li>
          <li><Link to="/login" className={`${styles.nav_link} ${styles.login}`}>Login</Link></li>
          <li><Link to="/signup" className={`${styles.nav_link} ${styles.signup}`}>Signup</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default MobileNav;
