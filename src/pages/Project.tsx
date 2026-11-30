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
                        <p className="portfolio-label">{project.engine}</p>
                        <h1>{project.title}</h1>
                        <p className="portfolio-intro">{project.description}</p>
                        <p>Para jugar, usa un navegador de escritorio.</p>
                        <Link className="portfolio-button" to={project.demo}>Abrir demo</Link>
                    </>
                ) : (
                    <h1>Proyecto no encontrado</h1>
                )}
            </article>
        </main>
    )
}
