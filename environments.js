// Gardener's Atlas: Environment register

const environments = {

    e0001: {
    id: 'e0001',
    name: 'Bog Garden Paths',
    description: '',
    image: 'e0001-boggardenpaths.jpg',
    sound: 'sounds/e0001-birds-castlewellan-june-2025.m4a',

    weather: {
        date: 'Met Office',
        temperature: '-*',
        conditions: 'No current alerts'
    },

        layers: [
        {
            id: 'e0001-l0001',
            image: 'layers/e0001-l0001-sprayer.png',
            x: 78,
            y: 52.5,
            width: 7.0,
            target: 'e0002'
        },

        {
            id: 'e0001-l0002',
            image: 'images/alert-phone.png',
            x: 5,
            y: 70,
            width: 18,
            type: 'phone',

            screen: {
                date: 'JULY 2026',
                temperature: '15°C',
                conditions: 'SUN + CLOUD · DRY'
            }
        },

        {
            id: 'e0001-l0003',
            image: 'e0003-window.jpg',
            x: 18,
            y: 42,
            width: 26,
            target: 'e0003',

            target: 'e0003',
preview: {
    animation: 'images/rain.svg'
}
        },

                {
            id: 'e0001-l0004',
            image: 'images/down-arrow.svg',
            x: 47,
            y: 89,
            width: 6,
            target: 'e0004'
        }
    ]
},

    e0002: {
    id: 'e0002',
    name: 'Spring Garden',
    description: '',
    image: 'e0002-springgarden.jpg',
    sound: 'sounds/e0002-hustler-spring-garden-2025.m4a',

        weather: {
        date: 'Met Office',
        temperature: '-*',
        conditions: 'No current alerts'
    },

    layers: [

    // Animated lawnmower layer — behind the phone

    {
        id: 'e0002-l0002',
        image: 'layers/e0002-l0002-lawnmower.png',
        x: 35,
        y: 65,
        width: 14
    },

    // Phone layer — displayed above the lawnmower

    {
        id: 'e0002-l0001',
        image: 'images/alert-phone.png',
        x: 5,
        y: 70,
        width: 18,
        type: 'phone',

        screen: {
            date: 'August 2025',
            temperature: '18°C',
            conditions: 'SUN · DRY'
        }
    },

    {
    id: 'e0002-l0003',
    image: 'images/left-arrow.svg',
    x: 5,
    y: 50,
    width: 6,
    target: 'e0001'
}

]
},


    e0003: {
        id: 'e0003',
        name: 'Bog Garden Paths — 2023',
        description: '',
        image: 'e0003-boggardenpaths-2023.jpg',
        sound: 'sounds/e0003-boggardenpaths-2023-rain.mp3',

                weather: {
            date: 'Met Office',
            temperature: '-*',
            conditions: 'Yellow - Rain'
        },

        layers: [
    {
        id: 'e0003-l0001',
        image: 'images/alert-phone.png',
        x: 5,
        y: 70,
        width: 18,
        type: 'phone',
        screen: {
            date: 'June 2023',
            temperature: '11°C',
            conditions: 'Drizzle + Cloud'
        }
    },

    {
    id: 'e0003-l0002',
    image: 'images/return-arrow.svg',
    x: 47,
    y: 89,
    width: 6,
    target: 'e0001'
}
]
    },

        e0004: {
        id: 'e0004',
        name: 'Office',
        description: '',
        image: 'e0004-office.jpg',
        sound: 'sounds/e0004-office.mp3',

                weather: {
            date: 'Met Office',
            temperature: '-*',
            conditions: 'No alerts'
        },

        layers: [
            {
                id: 'e0004-l0001',
                image: 'images/down-arrow.svg',
                x: 47,
                y: 89,
                width: 6,
                target: 'e0001'
            },

               {
                id: 'e0004-l0002',
                image: 'images/alert-phone.png',
                x: 5,
                y: 70,
                width: 18,
                type: 'phone',

                screen: {
                    date: 'JANUARY 2025',
                    temperature: '3°C',
                    conditions: 'Icy'
                }
            },

                        {
                id: 'e0004-l0003',
                image: 'images/coffee-steam.svg',
                x: 16,
                y: 43,
                width: 10
            }
        ]
    }



};