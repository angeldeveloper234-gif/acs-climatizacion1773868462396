export interface GalleryItem {
    title: string;
    category: string;
    image: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: string;
    desc: string;
    image: string;
}

export interface ServiceItem {
    id: string;
    icon: string;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    landingClientId: string;
    supabase: {
        url: string;
        anonKey: string;
    };
    analytics: {
        webhookUrl: string;
    };
    bookingUrl: string;
    paymentLink: string;
    googleMapsReviewUrl: string;
    dynamicContent: {
        city: string;
        localAnchor: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: string;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    testimonials: TestimonialItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
        phone: string;
        address: string;
        mapLink: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    gallery: GalleryItem[];
    products: ProductItem[];
}

export const config: Config = {
    branding: {
        name: "Acs Climatización",
        slogan: "Expertos en Clima y Confort",
        logo: "ACS-CLIMA",
        trade: "Servicios Técnicos HVAC",
    },

    landingClientId: "abd3b948-c6e7-4e4f-80d4-2e5564415623",

    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL || "",
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
    },
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    bookingUrl: "#contact",
    paymentLink: "#",
    googleMapsReviewUrl: "#",

    dynamicContent: {
        city: "Tijuana, B.C.",
        localAnchor: "Zona Río y Alrededores",
        stats: {
            projectsDone: 1500,
            experienceYears: 10,
            happyClients: "100%"
        },
        specialization: {
            title: "CLIMATIZACIÓN",
            pain: "Calor Extremo y Fugas",
            ego: "Técnicos Certificados",
            hook: "Garantía de Limpieza"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico",
                desc: "Evaluación técnica en sitio o remota para identificar la necesidad real."
            },
            {
                step: "02",
                title: "Cotización Fija",
                desc: "Precio transparente sin sorpresas finales ni costos ocultos."
            },
            {
                step: "03",
                title: "Ejecución Limpia",
                desc: "Instalación profesional cuidando tu espacio y limpieza total al terminar."
            }
        ],
        pricing: {
            basic: "Instalación desde $1,200 MXN",
            comprehensive: "Mantenimiento desde $600 MXN",
            retainer: "Impermeabilización por m²"
        }
    },

    services: [
        {
            id: "01",
            icon: "Fan",
            title: "MiniSplits",
            problem: "¿Calor insoportable o equipo ruidoso?",
            agitation: "Un equipo mal instalado consume más luz y enfría menos. No tires tu dinero.",
            solve: "Venta, instalación y reparación. Cálculo exacto de BTUs para tu espacio.",
            price: "pricing.basic"
        },
        {
            id: "02",
            icon: "Flame",
            title: "Boilers de Paso",
            problem: "¿Agua fría en pleno invierno?",
            agitation: "Bañarse con agua fría o esperar horas a que caliente el boiler es cosa del pasado.",
            solve: "Instalación segura y mantenimiento para agua caliente sin interrupciones.",
            price: "pricing.comprehensive"
        },
        {
            id: "03",
            icon: "Droplets",
            title: "Impermeabilización",
            problem: "¿Goteras y humedad en el techo?",
            agitation: "La humedad destruye la estructura de tu casa y genera moho dañino para la salud.",
            solve: "Protección total contra lluvias y humedad para techos residenciales.",
            price: "pricing.retainer"
        }
    ],

    testimonials: [
        {
            name: "Mia Chanel García",
            role: "Cliente Residencial",
            text: "Excelente servicio. La atención es 10/10, siempre responden con claridad y respetan los precios. Dejan todo limpio y ordenado.",
            tags: ["Limpieza", "Atención"]
        },
        {
            name: "Josue Bajonero",
            role: "Cliente Verificado",
            text: "Excelente servicio cuando vienen los técnicos a instalar. La atención para agendar cita es 10/10. SUPER RECOMENDADOS.",
            tags: ["Puntualidad", "Calidad"]
        },
        {
            name: "Nerey Bajonero",
            role: "Propietario",
            text: "Muy buen servicio, excelente atención. Los instaladores son muy puntuales y muy limpios en su servicio.",
            tags: ["Confianza", "Profesionalismo"]
        }
    ],

    demoUser: {
        name: "Acs Climatización",
        email: "contacto@acsclima.com",
        whatsapp: "+526632190356",
        phone: "+52 663 219 0356",
        address: "C. Tecate, 22226 Tijuana, B.C., México",
        mapLink: "https://maps.app.goo.gl/KM2vSft6mNzifEGQ7"
    },

    features: {
        showGallery: true,
        showProducts: true,
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },

    gallery: [
        {
            title: "Instalación Profesional AC",
            category: "Residencial",
            image: "/gallery/hvac1.png"
        },
        {
            title: "Mantenimiento Preventivo",
            category: "Servicio",
            image: "/gallery/hvac2.png"
        },
        {
            title: "Instalación de Boiler",
            category: "Equipamiento",
            image: "/gallery/hvac3.png"
        },
        {
            title: "Sistemas Industriales",
            category: "Comercial",
            image: "/gallery/hvac4.png"
        }
    ],

    products: [
        {
            id: "p1",
            name: "MiniSplit Inverter 1.5 Ton",
            price: "$12,499",
            desc: "Alta eficiencia energética, tecnología inverter para enfriamiento rápido y silencioso. Incluye control WiFi.",
            image: "/products/minisplit.png"
        },
        {
            id: "p2",
            name: "Smart Thermostat Pro",
            price: "$3,850",
            desc: "Controla tu clima desde cualquier parte del mundo. Compatible con Alexa y Google Home.",
            image: "/products/thermostat.png"
        },
        {
            id: "p3",
            name: "Boiler de Paso Tankless XT",
            price: "$5,199",
            desc: "Agua caliente ilimitada y ahorro de gas de hasta un 70%. Diseño compacto y ultra moderno.",
            image: "/products/tankless.png"
        }
    ]
};