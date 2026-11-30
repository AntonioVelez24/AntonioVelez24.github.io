export const projects = [
    {
        slug: 'react-unity',
        title: 'Integración React + Unity',
        engine: 'Unity WebGL',
        description: 'Demo de Tecsup que conecta una interfaz en React con una escena de Unity. Un botón en la web envía un mensaje al juego para generar enemigos.',
        demo: '/game',
    },
    {
        slug: 'construct',
        title: 'Prototipo espacial',
        engine: 'Construct 2',
        description: 'Prototipo de acción espacial exportado con Construct 2 e integrado en la web mediante un iframe.',
        demo: '/game6',
        image: '/Game6/images/wing-sheet0.png',
    },
    ...[3, 4, 5].map((number) => ({
        slug: `prototipo-unity-${number}`,
        title: `Prototipo de Unity ${number}`,
        engine: 'Unity WebGL',
        description: 'Prototipo jugable en navegador.',
        demo: `/game${number}`,
    })),
] satisfies Array<{
    slug: string
    title: string
    engine: string
    description: string
    demo: string
    image?: string
}>
