import projects from "../../data/projects";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <div className={styles.heading}>
          <p>MY WORK</p>

          <h2>
            Project yang pernah
            <span> saya kerjakan.</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}