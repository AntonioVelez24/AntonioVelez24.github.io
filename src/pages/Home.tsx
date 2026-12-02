import { Link } from 'react-router-dom'
import portrait from '../assets/images/pfplettuce.png'
import { projects } from '../projects'
import '../Home.css'

export default function Home() {
    return (
        <main className="portfolio">
            <section className="portfolio-hero portfolio-wrap">
                <div>
                    <p className="portfolio-label">Fabricio Antonio Velez Bazán</p>
                    <h1>Desarrollador de videojuegos</h1>
                    <p className="portfolio-intro">Explora mis proyectos de videojuegos y juega el prototipo espacial en tu navegador.</p>
                    <a className="portfolio-button" href="#proyectos">Ver proyectos</a>
                </div>
                <img className="portfolio-portrait" src={portrait} alt="Avatar de una lechuga con gafas de sol" />
            </section>

            <section className="portfolio-wrap portfolio-section" id="proyectos">
                <h2>Proyectos destacados</h2>
                <div className="portfolio-grid">
                    {projects.map((project) => (
                        <Link className="portfolio-card" key={project.slug} to={`/proyectos/${project.slug}`}>
                            <div className={`portfolio-cover portfolio-cover--${project.slug}`} aria-hidden="true">
                                {project.images[0] && <img src={project.images[0].src} alt="" loading="lazy" />}
                            </div>
                            <div className="portfolio-card-body">
                                <p className="portfolio-label">{project.engine}</p>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <span className="portfolio-card-action">Ver proyecto</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="portfolio-wrap portfolio-section" id="sobre-mi">
                <h2>Sobre mí</h2>
                <p className="portfolio-intro">
                    Soy egresado de Diseño y Desarrollo de Simuladores y Videojuegos en Tecsup.
                    Me apasiona crear experiencias interactivas que combinen creatividad y tecnología
                    para ofrecer algo memorable a quienes juegan.
                </p>
                <p className="portfolio-intro">
                    Me especializo en diseñar mecánicas, ajustar el balance y crear sistemas que
                    hagan que el juego se sienta fluido y atractivo. He desarrollado videojuegos
                    2D y 3D con Unity, Unreal Engine y Construct.
                </p>
                <p className="portfolio-intro">
                    En este portafolio reúno proyectos personales, prototipos y juegos creados
                    en game jams que muestran mi evolución como desarrollador.
                </p>
            </section>
        </main>
    )
}
