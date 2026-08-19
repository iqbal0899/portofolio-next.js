import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Projects from "../components/Projects/Projects";
import ContactForm from "../components/Contact/ContactForm";
import Footer from "../components/Footer/Footer";

import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <div className="container">
          <Hero />
        </div>

        <Projects />

        <section
          id="contact"
          className={styles.contact}
        >
          <div className="container">
            <div className={styles.contactGrid}>
              <div>
                <p className={styles.label}>
                  GET IN TOUCH
                </p>

                <h2>
                  Mari buat sesuatu yang
                  <span> keren bersama.</span>
                </h2>

                <p className={styles.description}>
                  Punya project atau ingin berdiskusi
                  mengenai pengembangan website?
                  Silakan kirim pesan kepada saya.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}