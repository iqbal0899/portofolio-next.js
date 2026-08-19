"use client";

import { useState } from "react";
import styles from "./ContactForm.module.css";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setFeedback("");

    // Simulasi request API
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    setLoading(false);

    setFeedback(
      "Pesan berhasil dikirim. Terima kasih!"
    );

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={styles.form}
    >
      <div className={styles.field}>
        <label htmlFor="name">Nama</label>

        <input
          id="name"
          name="name"
          type="text"
          placeholder="Nama kamu"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Email</label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="email@example.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Pesan</label>

        <textarea
          id="message"
          name="message"
          rows="6"
          placeholder="Tulis pesan kamu..."
          value={form.message}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={styles.button}
      >
        {loading ? "Mengirim..." : "Kirim Pesan"}
      </button>

      {feedback && (
        <p className={styles.feedback}>
          {feedback}
        </p>
      )}
    </form>
  );
}