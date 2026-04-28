/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  Brain, 
  Dumbbell, 
  BarChart2, 
  Settings, 
  Flame, 
  Zap, 
  Moon, 
  PlayCircle, 
  History, 
  TrendingUp, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  Gauge, 
  Play, 
  RotateCcw, 
  Bookmark, 
  Info, 
  Send 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Screen = 'home' | 'coach' | 'workouts' | 'stats';

// --- Components ---

const Header = () => (
  <header className="bg-white/70 backdrop-blur-xl sticky top-0 z-50 border-b border-brand-surface-container-high px-6 py-4 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-primary/20">
        <img 
          alt="User" 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover"
        />
      </div>
      <span className="font-display font-bold text-xl tracking-tight text-brand-on-surface">AICoach</span>
    </div>
    <button className="p-2 hover:bg-brand-surface-container-low rounded-full transition-all active:scale-95">
      <Settings className="w-6 h-6 text-brand-on-surface-variant" />
    </button>
  </header>
);

const BottomNav = ({ activeScreen, setScreen }: { activeScreen: Screen, setScreen: (s: Screen) => void }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'coach', label: 'AI Coach', icon: Brain },
    { id: 'workouts', label: 'Workouts', icon: Dumbbell },
    { id: 'stats', label: 'Stats', icon: BarChart2 },
  ] as const;

  return (
    <nav className="bg-white/80 backdrop-blur-2xl border-t border-brand-surface-container px-6 pt-3 pb-8 fixed bottom-0 w-full rounded-t-2xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)] flex justify-around items-center z-50">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setScreen(id)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${
            activeScreen === id 
              ? 'text-brand-primary scale-110 font-bold' 
              : 'text-brand-outline opacity-80 active:scale-90'
          }`}
        >
          <Icon className={`w-6 h-6 ${activeScreen === id ? 'fill-brand-primary/20' : ''}`} />
          <span className="font-display text-[11px] tracking-wide">{label}</span>
        </button>
      ))}
    </nav>
  );
};

// --- Screens ---

const HomeScreen = ({ onStartWorkout }: { onStartWorkout: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-8 pb-32 pt-4 px-6"
  >
    <section>
      <h1 className="text-4xl font-extrabold leading-tight mb-2">Seu treinador inteligente diário</h1>
      <div className="flex items-center gap-2 text-brand-tertiary font-bold text-sm">
        <Flame className="w-5 h-5 fill-brand-tertiary" />
        <span>12 DIAS SEGUIDOS</span>
      </div>
    </section>

    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="glass-card p-6 rounded-2xl shadow-sm space-y-4 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <span className="text-brand-on-surface-variant font-bold text-xs tracking-wider uppercase">Estado Diário</span>
          <Zap className="w-6 h-6 text-brand-primary" />
        </div>
        <div className="flex items-end gap-2">
          <span className="text-5xl font-extrabold text-brand-primary">85%</span>
          <span className="text-brand-on-surface-variant mb-2">Energia</span>
        </div>
        <div className="w-full bg-brand-surface-container rounded-full h-2">
          <div className="bg-brand-primary h-2 rounded-full w-[85%]" />
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl shadow-sm space-y-4">
        <div className="flex justify-between items-start">
          <span className="text-brand-on-surface-variant font-bold text-xs tracking-wider uppercase">Sono</span>
          <Moon className="w-6 h-6 text-brand-secondary" />
        </div>
        <div className="flex items-end gap-2">
          <span className="text-5xl font-extrabold text-brand-secondary">7.2h</span>
          <span className="text-brand-on-surface-variant mb-2">Qualidade Ótima</span>
        </div>
        <p className="text-brand-on-surface-variant text-sm">Recuperação muscular em 92%</p>
      </div>
    </section>

    <button 
      onClick={onStartWorkout}
      className="w-full bg-brand-primary text-brand-on-primary py-6 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] transition-transform"
    >
      <PlayCircle className="w-7 h-7 fill-white/20" />
      COMEÇAR TREINO DE HOJE
    </button>

    <section className="grid grid-cols-2 gap-4">
      <button className="glass-card p-6 rounded-2xl flex flex-col items-center gap-3 text-brand-on-surface-variant hover:bg-white transition-colors">
        <History className="w-8 h-8 text-brand-primary" />
        <span className="font-bold text-xs tracking-wider">HISTÓRICO</span>
      </button>
      <button className="glass-card p-6 rounded-2xl flex flex-col items-center gap-3 text-brand-on-surface-variant hover:bg-white transition-colors">
        <TrendingUp className="w-8 h-8 text-brand-tertiary" />
        <span className="font-bold text-xs tracking-wider">EVOLUÇÃO</span>
      </button>
    </section>

    <section className="glass-card p-6 rounded-2xl relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-2xl font-bold mb-1">Foco de Hoje: Peitoral</h3>
        <p className="text-brand-on-surface-variant mb-4">4 exercícios • 45 min aproximado</p>
        <div className="flex gap-2">
          <span className="bg-brand-secondary-container text-brand-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">HIPERTROFIA</span>
          <span className="bg-brand-secondary-container text-brand-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">AVANÇADO</span>
        </div>
      </div>
      <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
        <Dumbbell className="w-32 h-32 text-brand-primary" />
      </div>
    </section>

    <div className="fixed bottom-[110px] left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-brand-primary text-white px-6 py-3 rounded-full flex items-center justify-between shadow-xl z-40">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        <span className="text-sm font-bold">Pronto para treinar?</span>
      </div>
      <span className="text-xs opacity-80">Meta diária: 400kcal</span>
    </div>
  </motion.div>
);

const WorkoutScreen = () => {
  const exercises = [
    { name: 'Agachamento', target: 'QUADRÍCEPS', sets: '4 x 12 reps', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=100&auto=format&fit=crop' },
    { name: 'Flexão', target: 'PEITORAL', sets: '3 x Falha', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=100&auto=format&fit=crop' },
    { name: 'Remada', target: 'COSTAS', sets: '4 x 10 reps', img: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=100&auto=format&fit=crop' },
    { name: 'Prancha', target: 'CORE', sets: '3 x 60 seg', img: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?q=80&w=100&auto=format&fit=crop' },
    { name: 'Cardio final', target: 'RESISTÊNCIA', sets: '10 min', img: 'https://images.unsplash.com/photo-1541534741688-6078c65b5a33?q=80&w=100&auto=format&fit=crop', accent: true },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6 pb-32 pt-4 px-6 max-w-2xl mx-auto"
    >
      <section className="space-y-1">
        <h1 className="text-4xl font-extrabold text-brand-primary mb-2">Seu treino ideal de hoje</h1>
        <div className="flex items-center gap-2 text-brand-on-surface-variant font-medium">
          <Clock className="w-5 h-5" />
          <span>45 min • Alta Intensidade</span>
        </div>
      </section>

      <section className="glass-card rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-brand-primary">
          <Sparkles className="w-5 h-5" />
          <h2 className="text-xl font-bold">Motivo da escolha</h2>
        </div>
        <p className="text-brand-on-surface-variant leading-relaxed">
          Com base na sua recuperação muscular de 85% e foco em queima calórica semanal, este treino combina força multiarticular com cardio final para otimizar seu metabolismo basal.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="font-bold text-xs text-brand-on-surface-variant flex items-center justify-between tracking-widest uppercase">
          <span>Lista de Exercícios</span>
          <span className="text-brand-tertiary">5 MOVIMENTOS</span>
        </h3>
        
        <div className="space-y-3">
          {exercises.map((ex, i) => (
            <div 
              key={i} 
              className={`glass-card p-4 rounded-2xl flex items-center gap-4 transition-all active:scale-[0.98] ${ex.accent ? 'border-l-4 border-brand-tertiary' : ''}`}
            >
              <div className="w-16 h-16 rounded-xl bg-brand-surface-container overflow-hidden flex-shrink-0">
                <img className="w-full h-full object-cover" src={ex.img} alt={ex.name} />
              </div>
              <div className="flex-grow">
                <h4 className="font-bold text-lg">{ex.name}</h4>
                <div className="flex gap-2 mt-1 items-center">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${ex.accent ? 'bg-brand-tertiary/10 text-brand-tertiary' : 'bg-brand-secondary/10 text-brand-secondary'}`}>
                    {ex.target}
                  </span>
                  <span className="text-brand-on-surface-variant text-xs">{ex.sets}</span>
                </div>
              </div>
              {ex.accent ? <Gauge className="w-5 h-5 text-brand-tertiary" /> : <ChevronRight className="w-5 h-5 text-brand-outline-variant" />}
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <button className="bg-brand-primary text-brand-on-primary w-full py-5 rounded-2xl font-bold text-lg shadow-lg shadow-brand-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-transform">
          <Play className="w-5 h-5 fill-white" />
          Iniciar treino
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-brand-surface-container-low text-brand-secondary border border-brand-outline-variant/30 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <RotateCcw className="w-5 h-5" />
            Trocar treino
          </button>
          <button className="bg-brand-surface-container-low text-brand-secondary border border-brand-outline-variant/30 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <Bookmark className="w-5 h-5" />
            Salvar
          </button>
        </div>
      </section>
    </motion.div>
  );
};

const CoachScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-[calc(100vh-160px)]"
    >
      <section className="px-6 pt-4 pb-2">
        <div className="flex justify-between items-end mb-2">
          <span className="font-bold text-xs text-brand-primary uppercase tracking-widest">Pergunta 1 de 12</span>
          <span className="font-bold text-xs text-brand-outline">8% completo</span>
        </div>
        <div className="w-full h-1.5 bg-brand-surface-container rounded-full overflow-hidden">
          <div className="h-full bg-brand-primary w-[8%] rounded-full" />
        </div>
      </section>

      <main className="flex-1 px-6 py-8 space-y-6 overflow-y-auto">
        <div className="flex items-start gap-3 max-w-[85%]">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-primary-container flex items-center justify-center text-white">
            <Brain className="w-5 h-5 fill-white/20" />
          </div>
          <div className="glass-card p-4 rounded-2xl rounded-tl-none">
            <p className="text-brand-on-surface">Olá! Sou seu AI Coach. Vamos ajustar seu treino para o melhor rendimento possível hoje.</p>
            <p className="text-brand-on-surface mt-2 font-bold">Como está sua energia hoje? (1 a 10)</p>
          </div>
        </div>

        <div className="flex items-start gap-3 max-w-[85%]">
          <div className="w-8 h-8 opacity-0" />
          <div className="glass-card p-4 rounded-2xl rounded-tl-none border-l-4 border-brand-tertiary-container/30">
            <div className="flex items-center gap-2 mb-1">
              <Info className="w-4 h-4 text-brand-tertiary" />
              <span className="font-bold text-[10px] text-brand-tertiary uppercase tracking-widest">Dica do Coach</span>
            </div>
            <p className="text-sm leading-relaxed text-brand-on-surface-variant italic">
              Sua energia dita o volume de carga. Seja honesto para evitar sobretreino.
            </p>
          </div>
        </div>
      </main>

      <section className="bg-white/80 backdrop-blur-2xl border-t border-brand-surface-container p-6 space-y-6 rounded-t-3xl">
        <div className="flex flex-wrap justify-center gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <button 
              key={num}
              className={`w-11 h-11 rounded-full border flex items-center justify-center font-display text-sm font-bold transition-all active:scale-90 ${
                num === 9 
                  ? 'border-brand-primary bg-brand-primary-container text-white ring-4 ring-brand-primary/10' 
                  : 'border-brand-outline-variant text-brand-secondary hover:bg-brand-surface-container-high'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
        <div className="relative">
          <input 
            className="w-full bg-brand-surface-container-low border border-brand-outline-variant/30 rounded-full py-4 px-6 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all pr-12" 
            placeholder="Ou digite sua resposta..." 
            type="text"
          />
          <button className="absolute right-2 top-2 bg-brand-primary text-white p-2 rounded-full active:scale-95 transition-transform">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </section>
    </motion.div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');

  return (
    <div className="min-h-screen flex flex-col font-sans max-w-lg mx-auto bg-brand-surface shadow-2xl overflow-x-hidden">
      <Header />
      
      <main className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {screen === 'home' && (
            <div key="home">
              <HomeScreen onStartWorkout={() => setScreen('workouts')} />
            </div>
          )}
          {screen === 'workouts' && (
            <div key="workouts">
              <WorkoutScreen />
            </div>
          )}
          {screen === 'coach' && (
            <div key="coach">
              <CoachScreen />
            </div>
          )}
          {screen === 'stats' && (
            <div key="stats" className="flex items-center justify-center h-full text-brand-outline">
              Stats coming soon...
            </div>
          )}
        </AnimatePresence>
      </main>

      <BottomNav activeScreen={screen} setScreen={setScreen} />
    </div>
  );
}
