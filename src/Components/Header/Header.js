import React from 'react'
import {useState} from 'react'
import styles from './Header.module.css';
import { Link } from 'react-router-dom'
import { GiHamburgerMenu } from "react-icons/gi";
import MobileNav from '../MobileNav/MobileNav';

function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const openClose =()=>{
    setIsMobileOpen(!isMobileOpen)
  }

  const closeNav =()=>{
    setIsMobileOpen(false)
  }

  return (
    <>
      {isMobileOpen && <MobileNav close={closeNav}/>}
      <header className={styles.header} id="main-header">
        <div className={`container ${styles.container}`}>
          <div className={styles.navbar}>
            <Link to='/' className={styles.logo}>
              <h1>StackSmith </h1>
            </Link>

            <nav className={styles.nav}>
              <ul>
                <li className={styles.link}><Link to="/" >Home</Link></li>
                <li className={styles.link}><Link to="/products" >Product</Link></li>
                <li className={styles.link}><Link to="/cart" >Cart</Link></li>
                <li className={styles.link}><Link to="/login"  className={styles.login}>Login</Link></li>
                <li className={styles.link}><Link to="/signup" className={styles.signup}>Signup</Link></li>
              </ul>
            </nav>
            <nav className={styles.menu} onClick={openClose}><GiHamburgerMenu /></nav>

          </div>
        </div>
      </header>
    </>
  )
}

export default Header