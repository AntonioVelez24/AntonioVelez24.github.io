import { Link, useLocation } from 'react-router-dom'

export default function MainNav() {
    const { pathname } = useLocation()
    const home = pathname === '/' ? '' : '/'

    return (
        <header className="portfolio-header">
            <nav className="portfolio-wrap portfolio-nav" aria-label="Navegación principal">
                <Link className="portfolio-brand" to="/">Antonio Velez</Link>
                <div className="portfolio-nav-links">
                    <a href={home + '#proyectos'}>Proyectos</a>
                    <a href={home + '#sobre-mi'}>Sobre mí</a>
                    <a href="#contacto">Contacto</a>
                </div>
            </nav>
        </header>
    )
}
