import React from 'react'
import styles from './Header.module.css';
import { Link } from 'react-router-dom'

function Header() {
  return (
    <>
      <header className={styles.header} id="main-header">
        <div className="container">
          <div className={styles.navbar}>
            <Link to='/' className={styles.logo}>
              <h1>Furniture </h1>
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
          </div>
        </div>
      </header>
    </>
  )
}

export default Header