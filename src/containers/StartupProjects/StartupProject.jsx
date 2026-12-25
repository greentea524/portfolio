import React, { useContext } from "react";
import "./StartupProjects.scss";
import { bigProjects } from "../../portfolio";
// import { Fade } from "react-awesome-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function StartupProject() {
  const { isDark } = useContext(StyleContext);
  if (!bigProjects.display) {
    return null;
  }
  return (
    <>
      <div className="main" id="projects">
        <div>
          <h2 className="skills-heading">{bigProjects.title}</h2>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>

          <div className="projects-container">
            {bigProjects.projects.map((project) => {
              return (
                <div
                  key={project.projectName || project.projectDesc}
                  className={[
                    isDark
                      ? "dark-mode project-card project-card-dark"
                      : "project-card project-card-light",
                    project.fullWidth ? "project-card-wide" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {project.image ? (
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.projectName}
                        className="card-image"
                      ></img>
                    </div>
                  ) : null}
                  <div className="project-detail">
                    <h3
                      className={isDark ? "dark-mode card-title" : "card-title"}
                    >
                      {project.projectName}
                    </h3>
                    <p
                      className={
                        isDark ? "dark-mode card-subtitle" : "card-subtitle"
                      }
                    >
                      {project.projectDesc}
                    </p>
                    {project.techStack ? (
                      <div className="project-tech-stack">
                        {project.techStack.map((tech) => (
                          <span
                            key={`${project.projectName}-${tech}`}
                            className={
                              isDark
                                ? "dark-mode project-tag tech-tag"
                                : "project-tag tech-tag"
                            }
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {project.gallery ? (
                      <div className="project-gallery">
                        {project.gallery.map((shot) => {
                          const thumb = (
                            <>
                              <img
                                src={shot.image}
                                alt={`${shot.name} screenshot`}
                                className="gallery-image"
                                loading="lazy"
                              />
                              <span className="gallery-caption">
                                {shot.name}
                              </span>
                            </>
                          );
                          return shot.url ? (
                            <a
                              key={shot.name}
                              className="gallery-item"
                              href={shot.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Play ${shot.name} (opens in a new tab)`}
                            >
                              {thumb}
                            </a>
                          ) : (
                            <div key={shot.name} className="gallery-item">
                              {thumb}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}
                    {project.footerLink ? (
                      <div className="project-card-footer">
                        {project.footerLink.map((link) => {
                          return (
                            <a
                              key={
                                link.url ||
                                `${project.projectName}-${link.name}`
                              }
                              className={
                                isDark ? "dark-mode project-tag" : "project-tag"
                              }
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${link.name}: ${project.projectName} (opens in a new tab)`}
                            >
                              {link.name}
                            </a>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
