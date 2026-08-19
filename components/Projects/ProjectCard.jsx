import Image from "next/image";
import styles from "./Projects.module.css";

export default function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          className={styles.image}
        />
      </div>

      <div className={styles.cardContent}>
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <a
          href={project.link}
          className={styles.projectLink}
        >
          Lihat Project →
        </a>
      </div>
    </article>
  );
}