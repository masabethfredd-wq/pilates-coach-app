
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Layout from './Layout';
import { UserState } from '../types';
import { MOCK_CLASSES } from '../constants';
import { getAIPilatesCorrection } from '../geminiService';

interface DashboardProps {
  user: UserState;
}

const DashboardScreen: React.FC<DashboardProps> = ({ user }) => {
  const navigate = useNavigate();
  const [aiTip, setAiTip] = useState<{ title: string; tip: string } | null>(null);
  const [loadingTip, setLoadingTip] = useState(false);

  useEffect(() => {
    fetchTip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchTip = async () => {
    setLoadingTip(true);
    const tip = await getAIPilatesCorrection(user.level);
    setAiTip(tip);
    setLoadingTip(false);
  };

  const activeClass = MOCK_CLASSES[0];

  return (
    <Layout>
      <header className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 backdrop-blur-sm bg-white/90 dark:bg-background-dark/90">
        <div className="flex size-12 shrink-0 items-center">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20" 
            style={{backgroundImage: 'url("https://picsum.photos/200/200?random=1")'}}
          ></div>
        </div>
        <h2 className="text-[#111818] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 ml-3">
          Buenos días, {user.name}
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700">
            <span className="material-symbols-outlined text-[#111818] dark:text-white">notifications</span>
          </button>
        </div>
      </header>

      <main className="flex-1 px-4 space-y-6">
        {/* Active Class Card */}
        <section className="mt-4">
          <div className="flex flex-col items-stretch justify-start rounded-xl overflow-hidden shadow-lg bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 group">
            <div 
              className="relative w-full aspect-video bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105" 
              style={{backgroundImage: `url(${activeClass.thumbnail})`}}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <span className="bg-primary text-[#112121] text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md">Rutina Sugerida</span>
              </div>
            </div>
            <div className="flex w-full flex-col items-stretch justify-center gap-3 p-5">
              <div>
                <p className="text-[#111818] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">{activeClass.title}</p>
                <p className="text-[#638888] dark:text-zinc-400 text-sm font-normal leading-normal mt-1">
                  {activeClass.duration} • {activeClass.focus}
                </p>
              </div>
              <button 
                onClick={() => navigate(`/class-detail/${activeClass.id}`)}
                className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 bg-primary text-[#111818] text-base font-bold leading-normal transition-all active:scale-95 hover:bg-primary/90"
              >
                <span className="truncate">Continuar Clase</span>
                <span className="material-symbols-outlined ml-2">play_circle</span>
              </button>
            </div>
          </div>
        </section>

        {/* Weekly Progress */}
        <section>
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-[#111818] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Progreso Semanal</h3>
            <span className="text-primary text-sm font-medium">{user.progress}/7 días</span>
          </div>
          <div className="flex gap-3 py-2 overflow-x-auto no-scrollbar">
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day, i) => {
              const done = user.weeklyHistory[i];
              const isCurrent = i === user.progress;
              return (
                <div key={day} className="flex flex-col items-center gap-2 shrink-0">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all ${done ? 'bg-primary/20 text-primary border-primary' : isCurrent ? 'bg-primary text-[#111818] shadow-md shadow-primary/30 border-primary' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 border-transparent'}`}>
                    <span className={`material-symbols-outlined text-[20px] ${done || isCurrent ? 'font-variation-fill' : ''}`}>
                      {done ? 'check_circle' : isCurrent ? 'fitness_center' : 'circle'}
                    </span>
                  </div>
                  <p className={`text-xs ${isCurrent ? 'text-primary font-bold' : 'text-[#638888] dark:text-zinc-500 font-medium'}`}>{day}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* AI Correction Card */}
        <section>
          <div className="flex flex-1 flex-col items-start justify-between gap-4 rounded-xl border border-[#dce5e5] dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 p-5 backdrop-blur-sm transition-all hover:bg-white dark:hover:bg-zinc-900">
            <div className="flex flex-col gap-1 w-full">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl font-variation-fill">psychology</span>
                  <p className="text-[#111818] dark:text-white text-base font-bold leading-tight">Coach AI: Tip de hoy</p>
                </div>
                <button onClick={fetchTip} disabled={loadingTip} className="text-zinc-400 hover:text-primary transition-colors">
                  <span className={`material-symbols-outlined text-sm ${loadingTip ? 'animate-spin' : ''}`}>refresh</span>
                </button>
              </div>
              {loadingTip ? (
                <div className="h-20 flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : (
                <div className="animate-fade-in">
                  <p className="text-[#111818] dark:text-white text-sm font-semibold mt-2">{aiTip?.title}</p>
                  <p className="text-[#638888] dark:text-zinc-400 text-sm font-normal leading-normal mt-1">{aiTip?.tip}</p>
                </div>
              )}
            </div>
            <Link to="/class-detail/2" className="text-sm font-bold leading-normal tracking-[0.015em] flex items-center gap-1 text-primary hover:underline">
              Explorar técnica
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </Link>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-2 gap-4 pb-8">
          <button className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 flex flex-col items-center justify-center text-center gap-2 active:scale-95 transition-all">
            <div className="bg-primary/10 p-2 rounded-full">
              <span className="material-symbols-outlined text-primary">menu_book</span>
            </div>
            <p className="text-sm font-semibold">Biblioteca</p>
          </button>
          <button className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 flex flex-col items-center justify-center text-center gap-2 active:scale-95 transition-all">
            <div className="bg-primary/10 p-2 rounded-full">
              <span className="material-symbols-outlined text-primary">calendar_month</span>
            </div>
            <p className="text-sm font-semibold">Agendar</p>
          </button>
        </section>
      </main>
    </Layout>
  );
};

export default DashboardScreen;
