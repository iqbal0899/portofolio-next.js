import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <a href="#" className={styles.logo}>
          IQ<span>.</span>
        </a>

        <nav className={styles.nav}>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className={styles.navButton}>
          Lets Talk
        </a>
      </div>
    </header>
  );
}