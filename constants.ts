
import { Course } from './types';

export const COURSES: Course[] = [
  {
    id: 'fundamentos-leche',
    title: 'Fundamentos de la Leche',
    description: 'Aprende la composición química básica y cómo seleccionar la mejor materia prima para tus quesos.',
    isFree: true,
    points: 500,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=400',
    duration: '2h',
    level: 'Novato',
    videoUrl: 'https://www.youtube.com/embed/placeholder1',
    intro: 'La leche es un sistema coloidal complejo donde la proteína y la grasa deben estar en equilibrio perfecto para el cuajado.',
    keyPoints: [
      { 
        title: 'La Micela de Caseína', 
        detail: 'Es la estructura proteica que forma la red tridimensional del queso. La temperatura de pasteurización y el pH afectan su capacidad de agregación durante el corte.' 
      },
      { 
        title: 'Grasa Libre vs Emulsionada', 
        detail: 'Una manipulación brusca rompe los glóbulos de grasa, provocando pérdidas en el suero. Esto no solo reduce el rendimiento, sino que afecta el perfil sensorial y la cremosidad.' 
      },
      { 
        title: 'Equilibrio de Calcio Soluble', 
        detail: 'El cloruro de calcio es vital en leche pasteurizada para restaurar los puentes de calcio que se pierden por el calor, garantizando una cuajada firme y elástica.' 
      }
    ],
    practicalAction: 'Realiza una prueba de alcohol a tu próxima entrega de leche para verificar la estabilidad térmica de las micelas.'
  },
  {
    id: 'higiene-ia',
    title: 'Protocolo del Maestro: Higiene y Guía de IA',
    description: 'Los 3 pilares de sanitización y cómo usar el Consultorio Visual IA para detectar defectos en tiempo real.',
    isFree: true,
    points: 400,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
    duration: '1.5h',
    level: 'Novato',
    videoUrl: 'https://www.youtube.com/embed/placeholder2',
    intro: 'La microbiología controlada empieza con una superficie estéril. La IA es tu segundo par de ojos en la quesería.',
    keyPoints: [
      { 
        title: 'El Ciclo de Sinner', 
        detail: 'La limpieza perfecta depende de 4 factores: Tiempo, Acción Química, Temperatura y Acción Mecánica. Si uno baja, los otros deben subir para evitar contaminaciones.' 
      },
      { 
        title: 'Diagnóstico Visual por IA', 
        detail: 'Para un análisis preciso, toma fotos a 15cm de distancia con luz natural. La IA detectará patrones de hinchazón temprana o crecimientos fúngicos indeseados.' 
      },
      { 
        title: 'Prevención de Biofilms', 
        detail: 'Las colonias bacterianas invisibles se adhieren al acero inoxidable. Una limpieza profunda rutinaria con alcalinos y ácidos previene defectos crónicos en el sabor.' 
      }
    ],
    practicalAction: 'Sube una foto de tu tina de cuajado al Consultorio IA para verificar si existen sombras o reflejos que oculten suciedad.'
  },
  {
    id: 'cultivos-lacticos',
    title: 'Iniciación a los Cultivos Lácticos',
    description: 'La importancia vital de las bacterias y fermentos en la manufactura de quesos artesanales y su taxonomía.',
    isFree: true,
    points: 600,
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=400',
    duration: '3h',
    level: 'Novato',
    videoUrl: 'https://www.youtube.com/embed/placeholder3',
    intro: 'Los cultivos lácticos son microorganismos vivos que definen la identidad, el sabor y la seguridad de cada queso.',
    keyPoints: [
      { 
        title: 'Mesófilas vs Termófilas', 
        detail: 'Las mesófilas trabajan entre 20-35°C (quesos frescos y madurados suaves), mientras que las termófilas soportan cocciones de hasta 55°C (tipo Parmesano o Gruyère).' 
      },
      { 
        title: 'La Fase Lag de Acidificación', 
        detail: 'Es el tiempo de "pre-maduración" tras inocular el cultivo. Respetar este tiempo antes de añadir el cuajo es crucial para que las bacterias dominen el medio.' 
      },
      { 
        title: 'Gestión del pH y Sinéresis', 
        detail: 'La producción de ácido láctico contrae la cuajada y expulsa el suero. Controlar el pH final define si tendrás un queso cremoso o uno quebradizo y ácido.' 
      }
    ],
    practicalAction: 'Compara el descenso de pH en dos muestras de leche con diferentes tiempos de pre-maduración (30 vs 60 min).'
  },
  {
    id: 'pasta-hilada',
    title: 'Quesos de Pasta Hilada',
    description: 'Técnicas avanzadas para Mozzarella, Provolone y Quesillo. Domina el hilado perfecto.',
    isFree: false,
    points: 1200,
    image: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&q=80&w=400',
    duration: '5h',
    level: 'Intermedio'
  },
  {
    id: 'microbiologia-aplicada',
    title: 'Microbiología Aplicada',
    description: 'Domina los cultivos iniciadores y la gestión de la proteólisis y lipólisis durante la maduración.',
    isFree: false,
    points: 3000,
    image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=400',
    duration: '12h',
    level: 'Maestro'
  },
  {
    id: 'haccp-master',
    title: 'Certificación HACCP Artisan',
    description: 'Implementa seguridad alimentaria de clase mundial en tu pequeña quesería bajo estándares internacionales.',
    isFree: false,
    points: 5000,
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=400',
    duration: '20h',
    level: 'Maestro'
  }
];
