import { useState } from 'react';
import { projects } from '../assets/portfolioAssets.js';

export default function Projects() {
    const [activeIndex, setActiveIndex] = useState(0);

    const showSlide = (index) => {
        setActiveIndex((index + projects.length) % projects.length);
    };

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            showSlide(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
        }
    };

    return (
        <section className="projects-section" id="projects" aria-labelledby="projects-heading">
            <div className="projects-inner">
                <h2 className="heading" id="projects-heading">My <span>Projects</span></h2>
                <p className="projects-intro">A selection of web experiences and applications I have worked on.</p>
                <div
                    className="projects-carousel"
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Project slideshow"
                    tabIndex={0}
                    onKeyDown={handleKeyDown}
                >
                    <div className="projects-viewport">
                        <div
                            className="projects-grid"
                            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                        >
                            {projects.map((project, index) => {
                                const isActive = index === activeIndex;

                                return (
                                    <a
                                        className="project-card"
                                        key={project.id}
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        role="group"
                                        aria-roledescription="slide"
                                        aria-label={`Slide ${index + 1} of ${projects.length}: ${project.title}. Open live demo`}
                                        aria-hidden={!isActive}
                                        inert={!isActive}
                                    >
                                        <div
                                            className={`project-gallery${project.images.length === 1 ? ' project-gallery--single' : ''}`}
                                            aria-label={project.galleryLabel}
                                        >
                                            {project.images.map(({ src, alt }) => (
                                                <img key={src} src={src} alt={alt} loading="lazy" />
                                            ))}
                                        </div>
                                        <div className="project-card-content">
                                            <h3>{project.title}</h3>
                                            <p className="project-description">{project.description}</p>
                                            <div className="project-technologies" aria-label="Technologies used">
                                                {project.technologies.map((technology) => (
                                                    <span className="project-tech" key={technology}>{technology}</span>
                                                ))}
                                            </div>
                                            <span className="project-action project-action--primary">
                                                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                                                Live Demo
                                            </span>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                    <div className="projects-controls">
                        <button
                            className="project-nav"
                            type="button"
                            aria-label="Previous project"
                            onClick={() => showSlide(activeIndex - 1)}
                        >
                            <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                        </button>
                        <div className="projects-pagination" role="group" aria-label="Choose a project">
                            {projects.map((project, index) => (
                                <button
                                    className="projects-pagination-dot"
                                    key={project.id}
                                    type="button"
                                    aria-label={`Show ${project.title}`}
                                    aria-current={index === activeIndex ? 'true' : 'false'}
                                    onClick={() => showSlide(index)}
                                />
                            ))}
                        </div>
                        <button
                            className="project-nav"
                            type="button"
                            aria-label="Next project"
                            onClick={() => showSlide(activeIndex + 1)}
                        >
                            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
