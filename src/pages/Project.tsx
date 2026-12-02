import { Link, useParams } from 'react-router-dom'
import { projects } from '../projects'

export default function Project() {
    const { slug } = useParams()
    const project = projects.find((item) => item.slug === slug)

    return (
        <main className="portfolio">
            <article className="portfolio-wrap portfolio-section portfolio-detail">
                <a href="/#proyectos">Ver todos los proyectos</a>
                {project ? (
                    <>
                        {project.engine && <p className="portfolio-label">{project.engine}</p>}
                        <h1>{project.title}</h1>
                        {project.description && <p className="portfolio-intro">{project.description}</p>}
                        {project.contribution && (
                            <section>
                                <h2>Mi aporte</h2>
                                <p className="portfolio-intro">{project.contribution}</p>
                            </section>
                        )}
                        {!!project.images?.length && (
                            <div className="portfolio-grid">
                                {project.images.map(({ src, alt }) => (
                                    <img className="portfolio-project-image" key={src} src={src} alt={alt} loading="lazy" />
                                ))}
                            </div>
                        )}
                        {project.video && (
                            <video
                                className="portfolio-project-video"
                                aria-label={`Video de ${project.title}`}
                                controls
                                playsInline
                                preload="none"
                                poster={project.images[0]?.src}
                                src={project.video}
                            />
                        )}
                        <div className="portfolio-project-links">
                            {project.demo && <Link className="portfolio-button" to={project.demo}>Abrir demo</Link>}
                            {project.website && <a href={project.website.href}>{project.website.label}</a>}
                        </div>
                    </>
                ) : (
                    <h1>Proyecto no encontrado</h1>
                )}
            </article>
        </main>
    )
}
