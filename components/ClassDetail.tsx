
import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { MOCK_CLASSES } from '../constants';

const ClassDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const pilatesClass = MOCK_CLASSES.find(c => c.id === id) || MOCK_CLASSES[1]; // Default to pelvic stability for demo
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [completed, setCompleted] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#112121] pb-20 relative overflow-x-hidden">
      {/* Header */}
      <div className="flex items-center bg-white dark:bg-[#112121] p-4 pb-2 justify-between sticky top-0 z-20 backdrop-blur-md">
        <button onClick={() => navigate(-1)} className="text-[#111818] dark:text-white flex size-10 shrink-0 items-center justify-center cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-[#111818] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Detalle de Clase</h2>
      </div>

      <main className="flex-1 overflow-y-auto no-scrollbar">
        {/* Video Player Mock */}
        <div 
          className="relative flex items-center justify-center bg-[#111818] bg-cover bg-center aspect-video overflow-hidden group cursor-pointer" 
          style={{backgroundImage: `url(${pilatesClass.thumbnail})`}}
          onClick={() => setIsPlaying(!isPlaying)}
        >
          <div className={`absolute inset-0 bg-black/30 transition-all ${isPlaying ? 'bg-black/0' : 'group-hover:bg-black/50'}`}></div>
          
          {!isPlaying && (
            <button className="relative z-10 flex shrink-0 items-center justify-center rounded-full size-16 bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:scale-110 transition-transform shadow-2xl">
              <span className="material-symbols-outlined text-3xl font-variation-fill">play_arrow</span>
            </button>
          )}

          {/* Video Controls Overlay */}
          <div className="absolute inset-x-0 bottom-0 px-4 py-4 bg-gradient-to-t from-black/60 to-transparent">
            <div className="flex h-1.5 items-center justify-center mb-2">
              <div className="h-1 flex-1 rounded-full bg-primary"></div>
              <div className="relative"><div className="absolute -left-1.5 -top-1.5 size-3 rounded-full bg-white shadow-lg"></div></div>
              <div className="h-1 flex-[2] rounded-full bg-white/30"></div>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-white text-xs font-medium leading-normal tracking-wide">08:12</p>
              <p className="text-white text-xs font-medium leading-normal tracking-wide">{pilatesClass.duration}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col flex-1 px-4">
          <h2 className="text-[#111818] dark:text-white tracking-tight text-[28px] font-bold leading-tight text-left pb-1 pt-6">
            {pilatesClass.title}
          </h2>
          <p className="text-[#5c7272] dark:text-gray-400 text-sm font-medium leading-normal pb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">schedule</span> {pilatesClass.duration} • Nivel: {pilatesClass.level.charAt(0).toUpperCase() + pilatesClass.level.slice(1)}
          </p>
          
          <div className="w-full h-px bg-gray-100 dark:bg-gray-800 mb-6"></div>

          <div className="flex items-center gap-2 pb-4">
            <span className="material-symbols-outlined text-primary font-variation-fill">lightbulb</span>
            <h3 className="text-[#111818] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Tips Técnicos</h3>
          </div>

          {/* Technical Tips List */}
          <div className="space-y-4 mb-6">
            {pilatesClass.tips.map((tip, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10 transition-all hover:bg-primary/10">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <span className="material-symbols-outlined text-[20px] font-variation-fill">{tip.icon}</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-[#111818] dark:text-white text-base font-semibold">{tip.title}</p>
                  <p className="text-[#5c7272] dark:text-gray-400 text-sm">{tip.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="py-4 mb-12">
            <button 
              onClick={() => setCompleted(!completed)}
              className={`w-full py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 font-bold ${completed ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500' : 'bg-primary text-[#112121] shadow-primary/20 hover:bg-primary/90'}`}
            >
              <span className={`material-symbols-outlined ${completed ? 'font-variation-fill' : ''}`}>
                {completed ? 'check_circle' : 'circle'}
              </span>
              {completed ? 'Clase Completada' : 'Marcar como completada'}
            </button>
          </div>
        </div>
      </main>

      {/* Navigation Bar */}
      <div className="fixed bottom-0 left-0 w-full max-w-[480px] bg-white/95 dark:bg-[#112121]/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 flex justify-around items-center pt-2 pb-6 z-30 nav-shadow">
        <Link to="/dashboard" className="flex flex-col items-center gap-1 text-[#5c7272] dark:text-gray-400">
          <span className="material-symbols-outlined text-[24px]">home</span>
          <span className="text-[10px] font-medium">Inicio</span>
        </Link>
        <div className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined text-[24px] font-variation-fill">fitness_center</span>
          <span className="text-[10px] font-medium">Rutinas</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-[#5c7272] dark:text-gray-400">
          <span className="material-symbols-outlined text-[24px]">bar_chart</span>
          <span className="text-[10px] font-medium">Progreso</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-[#5c7272] dark:text-gray-400">
          <span className="material-symbols-outlined text-[24px]">person</span>
          <span className="text-[10px] font-medium">Perfil</span>
        </div>
      </div>
    </div>
  );
};

export default ClassDetailScreen;
