
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExperienceLevel } from '../types';

interface OnboardingProps {
  onComplete: (level: ExperienceLevel) => void;
}

const OnboardingScreen: React.FC<OnboardingProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState<ExperienceLevel>(ExperienceLevel.BEGINNER);

  const levels = [
    { id: ExperienceLevel.BEGINNER, icon: 'spa', title: 'Principiante', desc: 'Sin experiencia previa. Enfoque en fundamentos y respiración.' },
    { id: ExperienceLevel.INTERMEDIATE, icon: 'self_improvement', title: 'Intermedio', desc: 'Práctica constante. Buscas una mayor conexión con el core.' },
    { id: ExperienceLevel.ADVANCED, icon: 'fitness_center', title: 'Avanzado', desc: 'Practicante experimentado. Listo para flujos complejos y precisión.' }
  ];

  const handleNext = () => {
    onComplete(selectedLevel);
    navigate('/dashboard');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <div className="w-full pt-6 px-6">
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <button className="text-earth-tone/60 dark:text-white/60">
              <span className="material-symbols-outlined">arrow_back_ios</span>
            </button>
            <p className="text-earth-tone dark:text-white/80 text-sm font-medium">Paso 2 de 5</p>
            <div className="w-6"></div>
          </div>
          <div className="h-1.5 w-full bg-earth-tone/10 dark:bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: '40%' }}></div>
          </div>
        </div>
      </div>
      
      <main className="flex-1 px-6 flex flex-col">
        <div className="pt-10 pb-8 text-center">
          <h1 className="text-earth-tone dark:text-white text-3xl font-semibold tracking-tight">¿Cuál es tu nivel?</h1>
          <p className="text-earth-tone/70 dark:text-white/60 text-base font-normal mt-3 leading-relaxed">
            Esto nos ayuda a adaptar tus correcciones técnicas y la intensidad del flujo.
          </p>
        </div>

        <div className="flex flex-col gap-4 pb-12">
          {levels.map((level) => (
            <label 
              key={level.id} 
              className={`group relative flex items-center gap-4 rounded-xl border-2 p-5 cursor-pointer transition-all hover:shadow-md shadow-sm ring-1 ${selectedLevel === level.id ? 'border-primary ring-primary/20 bg-white dark:bg-zinc-800' : 'border-transparent bg-white/50 dark:bg-background-dark/50 ring-black/5 dark:ring-white/5'}`}
            >
              <input 
                type="radio" 
                name="experience-level" 
                className="hidden" 
                checked={selectedLevel === level.id}
                onChange={() => setSelectedLevel(level.id)}
              />
              <div className="flex-1 flex flex-col text-left">
                <div className="flex items-center gap-3 mb-1">
                  <span className={`material-symbols-outlined text-primary text-2xl ${selectedLevel === level.id ? 'font-variation-fill' : ''}`}>{level.icon}</span>
                  <p className="text-earth-tone dark:text-white text-lg font-semibold">{level.title}</p>
                </div>
                <p className="text-earth-tone/60 dark:text-white/50 text-sm leading-snug">{level.desc}</p>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedLevel === level.id ? 'bg-primary border-primary' : 'border-earth-tone/20 dark:border-white/20'}`}>
                <div className={`w-2 h-2 bg-white rounded-full ${selectedLevel === level.id ? 'opacity-100' : 'opacity-0'}`}></div>
              </div>
            </label>
          ))}
        </div>
      </main>

      <footer className="px-6 pb-12 pt-4">
        <button 
          onClick={handleNext}
          className="w-full h-14 bg-earth-tone dark:bg-primary text-white dark:text-background-dark font-semibold text-lg rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <span>Siguiente</span>
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
        <p className="text-center text-earth-tone/40 dark:text-white/30 text-xs mt-6 font-medium tracking-wide uppercase">
          Personalizando tu práctica...
        </p>
      </footer>

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[40%] bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[5%] -left-[5%] w-[40%] h-[30%] bg-earth-tone/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default OnboardingScreen;
