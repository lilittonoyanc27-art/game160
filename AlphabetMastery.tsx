import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Settings2, 
  Volume2, 
  Info, 
  CheckCircle2, 
  Sparkles, 
  Mic2,
  ChevronRight,
  Lightbulb,
  GraduationCap
} from 'lucide-react';

// --- Data: The Alphabet ---
interface LetterInfo {
  letter: string;
  name: string;
  example: string;
  translation: string;
  note?: string;
}

const ALPHABET: LetterInfo[] = [
  { letter: "A", name: "a", example: "Amigo", translation: "Ընկեր" },
  { letter: "B", name: "be", example: "Bueno", translation: "Լավ" },
  { letter: "C", name: "ce", example: "Casa / Cielo", translation: "Տուն / Երկինք", note: "Հնչում է 'Կ' (A,O,U) կամ 'Ս/Թ' (E,I) դեպքում:" },
  { letter: "D", name: "de", example: "Día", translation: "Օր" },
  { letter: "E", name: "e", example: "España", translation: "Իսպանիա" },
  { letter: "F", name: "efe", example: "Flor", translation: "Ծաղիկ" },
  { letter: "G", name: "ge", example: "Gato / Gente", translation: "Կատու / Մարդիկ", note: "Հնչում է 'Գ' (A,O,U) կամ 'Խ' (E,I) դեպքում:" },
  { letter: "H", name: "hache", example: "Hola", translation: "Բարև", note: "Միշտ համր է: Երբեք չի արտասանվում:" },
  { letter: "I", name: "i", example: "Isla", translation: "Կղզի" },
  { letter: "J", name: "jota", example: "Jardín", translation: "Այգի", note: "Արտասանվում է որպես խորը 'Խ':" },
  { letter: "K", name: "ka", example: "Kilo", translation: "Կիլո" },
  { letter: "L", name: "ele", example: "Libro", translation: "Գիրք" },
  { letter: "M", name: "eme", example: "Mesa", translation: "Սեղան" },
  { letter: "N", name: "ene", example: "Noche", translation: "Գիշեր" },
  { letter: "Ñ", name: "eñe", example: "Niño", translation: "Տղա", note: "Իսպաներենի խորհրդանիշը: Հնչում է 'ՆՅ':" },
  { letter: "O", name: "o", example: "Ojo", translation: "Աչք" },
  { letter: "P", name: "pe", example: "Pan", translation: "Հաց" },
  { letter: "Q", name: "cu", example: "Queso", translation: "Պանիր", note: "Միշտ 'QU' + E/I: 'U'-ն չի հնչում (Կե, Կի):" },
  { letter: "R", name: "ere", example: "Río", translation: "Գետ" },
  { letter: "S", name: "ese", example: "Sol", translation: "Արև" },
  { letter: "T", name: "te", example: "Toro", translation: "Ցուլ" },
  { letter: "U", name: "u", example: "Uva", translation: "Խաղող" },
  { letter: "V", name: "uve", example: "Vida", translation: "Կյանք", note: "Հնչում է գրեթե ինչպես 'B':" },
  { letter: "W", name: "uve doble", example: "Web", translation: "Վեբ" },
  { letter: "X", name: "equis", example: "Éxito", translation: "Հաջողություն" },
  { letter: "Y", name: "i griega", example: "Yo", translation: "Ես" },
  { letter: "Z", name: "zeta", example: "Zorro", translation: "Աղվես", note: "Արտասանվում է որպես 'Ս' կամ անգլիական 'TH':" },
];

const SPECIAL_RULES = [
  {
    title: "Համր 'H' (La H muda)",
    description: "Իսպաներենում 'H' տառը ԵՐԲԵՔ չի արտասանվում: Այն գոյություն ունի միայն գրավոր խոսքում:",
    example: "Hola (Բարև) -> Արտասանվում է 'Օլա'",
    icon: <Settings2 className="text-blue-400" />
  },
  {
    title: "Կախարդական 'C' և 'G'",
    description: "Այս տառերը փոխում են իրենց ձայնը կախված նրանից, թե որ ձայնավորն է հաջորդում:",
    example: "CA, CO, CU (Կ) vs CE, CI (Ս/Թ)",
    icon: <Sparkles className="text-amber-400" />
  },
  {
    title: "Ուժեղ 'RR'",
    description: "Երբ բառը սկսվում է R-ով կամ ունի կրկնակի RR, այն պետք է 'թրթռա':",
    example: "Perro (Շուն) vs Pero (Բայց)",
    icon: <Volume2 className="text-red-400" />
  }
];

// --- Components ---

const Header = () => (
  <header className="w-full max-w-5xl flex justify-between items-center py-8 border-b border-white/5">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-600/20">
        <GraduationCap size={24} className="text-white" />
      </div>
      <div>
        <h1 className="text-2xl font-black tracking-tighter uppercase italic leading-none">Maestro del <span className="text-amber-500">Alfabeto</span></h1>
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-500">The Ultimate Learning App</p>
      </div>
    </div>
    <div className="hidden md:flex gap-8">
      <div className="text-right">
        <p className="text-[10px] font-black text-stone-500 uppercase">Interactive</p>
        <p className="text-sm font-bold italic">Pronunciation</p>
      </div>
      <div className="text-right">
        <p className="text-[10px] font-black text-stone-500 uppercase">Expert</p>
        <p className="text-sm font-bold italic">Linguistic Theory</p>
      </div>
    </div>
  </header>
);

const LetterCard = ({ info, onPlay }: { info: LetterInfo, onPlay: (t: string) => void }) => (
  <motion.button
    whileHover={{ scale: 1.05, y: -5 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => onPlay(info.letter)}
    className="relative aspect-square bg-stone-900/40 border border-white/5 rounded-3xl p-4 flex flex-col items-center justify-center group overflow-hidden transition-all hover:bg-stone-800 hover:border-amber-500/30"
  >
    <div className="absolute top-2 left-3 opacity-20 text-[10px] font-black uppercase tracking-widest group-hover:opacity-100 group-hover:text-amber-500 transition-all">
      {info.name}
    </div>
    <span className="text-5xl font-black italic text-white mb-1 group-hover:scale-110 transition-transform">{info.letter}</span>
    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 group-hover:text-stone-300">{info.example}</span>
    
    <div className="absolute bottom-0 left-0 w-full h-1 bg-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
    <Volume2 size={14} className="absolute bottom-3 right-3 text-stone-600 group-hover:text-amber-400" />
  </motion.button>
);

export default function AlphabetMastery() {
  const [activeLetter, setActiveLetter] = useState<LetterInfo | null>(null);

  const playVoice = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleLetterClick = (letter: string) => {
    const info = ALPHABET.find(a => a.letter === letter);
    if (info) {
      setActiveLetter(info);
      playVoice(info.letter);
      // Wait a bit then play example
      setTimeout(() => playVoice(info.example), 1000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0f] text-stone-100 selection:bg-amber-500/30 overflow-x-hidden pb-20">
      
      {/* Abstract Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-amber-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[30vw] h-[30vw] bg-blue-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 md:px-8">
        <Header />

        <main className="w-full max-w-5xl mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Alphabet Grid */}
          <section className="lg:col-span-7 space-y-8">
            <div className="flex items-end justify-between px-2">
               <div>
                 <h2 className="text-3xl font-black italic uppercase tracking-tighter">Alfabeto <span className="text-stone-500">Real</span></h2>
                 <p className="text-xs font-bold text-stone-500 mt-1 uppercase tracking-widest flex items-center gap-2">
                   <Mic2 size={12} className="text-amber-500" /> Click letters to listen
                 </p>
               </div>
               <div className="text-[10px] font-black uppercase text-amber-500/50 bg-amber-500/5 px-3 py-1 rounded-full border border-amber-500/10">
                 27 Fundamental Letters
               </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
              {ALPHABET.map((item) => (
                <LetterCard 
                  key={item.letter} 
                  info={item} 
                  onPlay={() => handleLetterClick(item.letter)} 
                />
              ))}
            </div>
          </section>

          {/* Right Column: Deep Dive & Rules */}
          <aside className="lg:col-span-5 space-y-8">
            
            {/* Active Letter Detail */}
            <AnimatePresence mode="wait">
              {activeLetter ? (
                <motion.div
                  key={activeLetter.letter}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-gradient-to-br from-stone-800 to-stone-900 border border-white/5 p-8 rounded-[40px] shadow-2xl relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 text-9xl font-black italic">{activeLetter.letter}</div>
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-black font-black">
                        {activeLetter.letter}
                      </span>
                      <h3 className="text-2xl font-black italic uppercase text-white tracking-tight">
                        "{activeLetter.name}"
                      </h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-black uppercase text-stone-500 tracking-widest">Example Word</p>
                        <p className="text-4xl font-black text-amber-500 italic leading-none">{activeLetter.example}</p>
                        <p className="text-lg font-bold text-stone-400 mt-1">{activeLetter.translation}</p>
                      </div>

                      {activeLetter.note && (
                        <div className="bg-white/5 p-4 rounded-2xl border-l-4 border-amber-500 flex gap-3 italic text-xs leading-relaxed text-stone-300">
                          <Lightbulb size={16} className="shrink-0 text-amber-500" />
                          <p>{activeLetter.note}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-stone-900/40 border border-dashed border-white/10 p-12 rounded-[40px] flex flex-col items-center justify-center text-center space-y-4 text-stone-500">
                  <BookOpen size={48} className="opacity-20 translate-y-2" />
                  <p className="text-sm font-bold italic">Select a letter to see details and pronunciation rules.</p>
                </div>
              )}
            </AnimatePresence>

            {/* General Rules */}
            <div className="space-y-4">
              <h3 className="text-xl font-black italic uppercase tracking-tight px-2">Secret rules <span className="text-stone-600">&</span> Theory</h3>
              <div className="space-y-3">
                {SPECIAL_RULES.map((rule, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-6 bg-stone-900/60 border border-white/5 rounded-[32px] hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                        {rule.icon}
                      </div>
                      <h4 className="font-bold italic uppercase text-sm tracking-tight">{rule.title}</h4>
                    </div>
                    <p className="text-xs text-stone-400 leading-relaxed">{rule.description}</p>
                    <div className="mt-3 py-2 px-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-amber-500">Pro Tip</span>
                      <span className="text-[10px] font-bold italic text-stone-300">{rule.example}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </aside>
        </main>
      </div>

      {/* Floating CTA / Footer Info */}
      <footer className="fixed bottom-0 left-0 w-full p-6 pointer-events-none flex justify-center">
        <div className="bg-stone-900/80 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-full pointer-events-auto flex items-center gap-4 shadow-2xl">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">Mastery Mode Active</p>
          <div className="w-px h-4 bg-white/10" />
          <button className="text-[10px] font-black uppercase text-white hover:text-amber-500 transition-colors flex items-center gap-2">
            Practice Spelling <ChevronRight size={12} />
          </button>
        </div>
      </footer>

    </div>
  );
}
