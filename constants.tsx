
import { ExperienceLevel, PilatesClass } from './types';

export const MOCK_CLASSES: PilatesClass[] = [
  {
    id: '1',
    title: 'Fundamentos del Core',
    duration: '15 min',
    focus: 'Alineación y Respiración',
    thumbnail: 'https://images.unsplash.com/photo-1518611012118-296072bb5604?q=80&w=2070&auto=format&fit=crop',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    level: ExperienceLevel.BEGINNER,
    tips: [
      { icon: 'spa', title: 'Respiración Costal', description: 'Inhala expandiendo las costillas, exhala cerrando el centro.' }
    ]
  },
  {
    id: '2',
    title: 'Estabilidad Pélvica',
    duration: '20 min',
    focus: 'Control y Precisión',
    thumbnail: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=2070&auto=format&fit=crop',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    level: ExperienceLevel.INTERMEDIATE,
    tips: [
      { icon: 'vertical_align_bottom', title: 'Hombros relajados', description: 'Evita la tensión en el tren superior mientras activas el centro.' },
      { icon: 'center_focus_strong', title: 'Activa el core', description: 'Lleva el ombligo hacia la columna antes de elevar la cadera.' },
      { icon: 'straighten', title: 'Alineación neutral', description: 'Mantén la curvatura natural de la espalda durante todo el ejercicio.' }
    ]
  }
];
