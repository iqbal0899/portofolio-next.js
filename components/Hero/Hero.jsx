import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="about" className={styles.hero}>
      <div className={styles.heroContent}>
        <p className={styles.eyebrow}>
          WEB DEVELOPER
        </p>

        <h1>
          Halo, saya{" "}
          <span>Muhammad Iqbal.</span>
        </h1>

        <p className={styles.description}>
          Saya seorang Web Developer yang membangun
          website modern, responsive, dan memiliki
          pengalaman pengguna yang menarik.
        </p>

        <div className={styles.actions}>
          <a
            href="#projects"
            className={styles.primaryButton}
          >
            Lihat Project
          </a>

          <a
            href="#contact"
            className={styles.secondaryButton}
          >
            Hubungi Saya
          </a>
        </div>
      </div>

      <div className={styles.heroDecoration}>
        <div className={styles.circle}></div>
        <div className={styles.circleSmall}></div>
      </div>
    </section>
  );
}