type PortfolioProject = {
    slug: string
    title: string
    engine: string
    description: string
    contribution?: string
    images: { src: string; alt: string }[]
    video?: string
    website?: { href: string; label: string }
    demo?: string
}

export const projects: PortfolioProject[] = [
    {
        slug: 'one-piece-island-experience',
        title: 'One Piece: Island Experience (Fan-Project)',
        engine: 'Unity',
        description: 'Escenario de playa inspirado en One Piece, creado como una demostración de gráficos en tiempo real.',
        contribution: 'Desarrollé los shaders con Shader Graph y los efectos visuales (VFX) que se muestran en el recorrido por la isla.',
        images: [{ src: '/projects/island.jpg', alt: 'Vista del escenario de playa en Unity' }],
        video: '/projects/island.mp4',
    },
    {
        slug: 'wicked-forest',
        title: 'Wicked Forest NPCs',
        engine: 'Unity',
        description: 'Simulación de un bosque mágico donde criaturas y animales interactúan de forma autónoma. Los NPC usan árboles de comportamiento para decidir cómo responder a otros personajes y a amenazas del entorno.',
        contribution: 'Diseñé el comportamiento general de todos los NPC del bosque. Para el pato, el hada y el unicornio, implementé los modelos y las animaciones y desarrollé por completo la lógica de comportamiento de cada uno.',
        images: [{ src: '/projects/forest.jpg', alt: 'Portada de Wicked Forest' }],
        website: { href: 'https://vjcr.itch.io/wicked-forest', label: 'Ver en itch.io' },
    },
    {
        slug: 'avance-western',
        title: 'Avance: Western',
        engine: 'Unity · Android y Windows',
        description: 'RPG autobattle ambientado en un Viejo Oeste de magia arcana y criaturas extrañas. Los ataques se ejecutan automáticamente, mientras que el jugador elige cuándo activar habilidades para curar al equipo, interrumpir a un jefe o atacar con explosivos.',
        contribution: 'Diseñé los personajes, los objetos, las mecánicas y la jugabilidad. También trabajé en las animaciones y desarrollé e implementé el sistema de guardado en la nube con Unity Cloud Save.',
        images: [{ src: '/projects/western.jpg', alt: 'Portada de Avance: Western' }],
        website: { href: 'https://anthonycrimson.itch.io/avance-western', label: 'Ver en itch.io' },
    },
    {
        slug: 'houseland',
        title: 'HouseLand',
        engine: 'Unity · Game jam',
        description: 'Tres minijuegos de Halloween ambientados en una mansión embrujada. Para conseguir caramelos, el jugador supera las pruebas del Rey Calabaza entre trampas y fantasmas.',
        contribution: 'En un equipo de seis personas, contribuí al arte del juego, implementé audio y efectos sonoros, edité voces y diseñé mecánicas para el tercer minijuego.',
        images: [{ src: '/projects/houseland.jpg', alt: 'Portada de HouseLand' }],
        website: { href: 'https://dreamotter-games.itch.io/houseland', label: 'Ver en itch.io' },
    },
    {
        slug: 'martians-lock-loaded',
        title: 'Martians: Lock & Loaded',
        engine: 'Unity · Windows',
        description: 'Demo de un shooter espacial 3D sobre raíles inspirado en Star Fox. El jugador pilota una nave marciana y defiende su planeta de una invasión humana.',
        contribution: 'Desarrollé la demo en un equipo de dos personas. Apliqué algoritmos y estructuras de datos a sistemas como el selector de niveles y trabajé en las mecánicas de juego y el movimiento del personaje y de los enemigos.',
        images: [{ src: '/projects/martians.jpg', alt: 'Portada de Martians: Lock & Loaded' }],
        website: { href: 'https://ddulla.itch.io/martians-lock-loaded', label: 'Ver en itch.io' },
    },
    {
        slug: 'construct',
        title: 'Star Wars: Ataque Infernal',
        engine: 'Construct 2 · Fan project',
        description: 'Shoot ’em up espacial en 2D con desplazamiento vertical. Pilotas un X-Wing de la Alianza Rebelde y defiendes un puesto de avanzada durante la Guerra Civil Galáctica. Esquiva disparos y destruye oleadas de cazas TIE de un escuadrón imperial de élite.',
        contribution: 'Desarrollé este juego al inicio de mi carrera. Fue el primer videojuego que logré crear.',
        images: [{ src: '/Game6/images/wing-sheet0.png', alt: 'X-Wing del juego Star Wars: Ataque Infernal' }],
        website: { href: 'https://www.construct.net/en/free-online-games/star-wars-ataque-infernal-61133/play', label: 'Ver en Construct Arcade' },
        demo: '/game6',
    },
]
