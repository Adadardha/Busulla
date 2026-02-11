
import React, { useState, useEffect, useRef } from 'react';
import { AppState, QuizAnswer, PredictionResult } from './types';
import { TRANSLATIONS, QUIZ_QUESTIONS } from './i18n';
import Scene from './components/3D/Scene';
import Compass from './components/3D/Compass';
import { predictCareer, getAssistantResponse, evaluateFinalInterview } from './services/gemini';
import { motion, AnimatePresence } from 'framer-motion';
import { ASCOIIHeader, ASCIIGrid, ASCIILoader } from './components/ASCII/Decorations';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppState>(AppState.LANDING);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [customValue, setCustomValue] = useState("");
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const startQuiz = () => setCurrentStep(AppState.QUIZ);

  const handleAnswer = (answer: string, isCustom = false) => {
    const newAnswers = [...quizAnswers];
    newAnswers[currentQuestionIndex] = {
      questionId: QUIZ_QUESTIONS[currentQuestionIndex].id,
      answer,
      isCustom
    };
    setQuizAnswers(newAnswers);
    setCustomValue("");

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      processResults(newAnswers);
    }
  };

  const processResults = async (finalAnswers: QuizAnswer[]) => {
    setCurrentStep(AppState.ANALYZING);
    setIsLoading(true);
    try {
      const result = await predictCareer(finalAnswers);
      setPrediction(result);
      setCurrentStep(AppState.RESULTS);
    } catch (error) {
      console.error(error);
      alert("Ndodhi një gabim. Ju lutem provoni përsëri.");
      setCurrentStep(AppState.QUIZ);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-white selection:text-black overflow-x-hidden bg-[#050505]">
      <ASCIIGrid />
      
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 backdrop-blur-sm bg-black/50 border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 border-2 border-white rotate-45 flex items-center justify-center bg-white text-black font-bold">
            <span className="text-[12px] -rotate-45">B</span>
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg tracking-tighter uppercase leading-none">Busulla</span>
            <span className="text-[10px] font-mono opacity-50 uppercase tracking-[0.3em]">PRO_EDITION</span>
          </div>
        </div>
        <button onClick={() => window.location.reload()} className="text-xs font-bold uppercase tracking-widest border border-white/20 px-4 py-2 hover:bg-white hover:text-black transition-all">
          {currentStep !== AppState.LANDING ? "Restart" : "sq-AL"}
        </button>
      </nav>

      <main className="relative flex flex-col items-center justify-center min-h-screen px-4">
        {currentStep !== AppState.INTERVIEW && (
          <Scene>
            <Compass isSpinning={currentStep === AppState.LANDING || currentStep === AppState.ANALYZING} />
          </Scene>
        )}

        <AnimatePresence mode="wait">
          {currentStep === AppState.LANDING && (
            <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-4xl text-center space-y-12">
              <ASCOIIHeader />
              <div className="space-y-6">
                <h1 className="text-7xl md:text-9xl font-heading font-black uppercase leading-[0.85] tracking-tighter">
                  {TRANSLATIONS.landing.title.split(' ').map((word, j) => <span key={j} className="block hover:italic">{word}</span>)}
                </h1>
                <p className="text-xl md:text-2xl text-gray-400 max-w-xl mx-auto italic border-l-2 border-white/20 pl-6">
                  {TRANSLATIONS.landing.subtitle}
                </p>
              </div>
              <button onClick={startQuiz} className="px-16 py-8 bg-white text-black font-heading font-black text-3xl uppercase brutalist-button transition-all">
                {TRANSLATIONS.common.start} →
              </button>
            </motion.div>
          )}

          {currentStep === AppState.QUIZ && (
            <motion.div key="quiz" initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="w-full max-w-4xl">
              <div className="brutalist-border bg-black p-8 md:p-12">
                <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-6">
                  <h2 className="text-4xl font-heading font-bold">{currentQuestionIndex + 1} / {QUIZ_QUESTIONS.length}</h2>
                  <div className="w-64 h-1 bg-white/10"><div className="h-full bg-white shadow-[0_0_10px_white]" style={{ width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }} /></div>
                </div>
                <div className="space-y-12">
                  <h3 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter">{QUIZ_QUESTIONS[currentQuestionIndex].text}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {QUIZ_QUESTIONS[currentQuestionIndex].options.map((opt, i) => (
                      <button key={i} onClick={() => handleAnswer(opt)} className="p-8 text-left border-2 border-white/10 hover:border-white hover:bg-white hover:text-black transition-all">
                        <span className="text-xl font-bold uppercase">{opt}</span>
                      </button>
                    ))}
                    <div className="col-span-1 md:col-span-2 mt-8">
                      <input type="text" value={customValue} onChange={(e) => setCustomValue(e.target.value)} placeholder={TRANSLATIONS.common.customPlaceholder} className="w-full bg-white/5 border-b-4 border-white/20 py-8 px-6 outline-none focus:border-white text-2xl font-heading" />
                      <button disabled={!customValue.trim()} onClick={() => handleAnswer(customValue, true)} className="mt-4 px-8 py-3 bg-white text-black font-black uppercase text-sm disabled:opacity-0">Vazhdo</button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === AppState.ANALYZING && (
            <motion.div key="analyzing" className="text-center space-y-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ASCIILoader />
              <h2 className="text-5xl font-heading font-black uppercase tracking-tighter animate-pulse">{TRANSLATIONS.analyzing.title}</h2>
            </motion.div>
          )}

          {currentStep === AppState.RESULTS && prediction && (
            <motion.div key="results" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-7xl pb-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 brutalist-border bg-white text-black p-12 md:p-20">
                  <span className="px-6 py-2 bg-black text-white text-[10px] font-black uppercase tracking-[0.4em]">{TRANSLATIONS.results.match}</span>
                  <h1 className="text-6xl md:text-9xl font-heading font-black uppercase leading-[0.8] tracking-tighter italic mt-6">{prediction.primary.title}</h1>
                  <p className="text-2xl mt-8 border-l-8 border-black pl-8">{prediction.primary.description}</p>
                  <button onClick={() => setCurrentStep(AppState.INTERVIEW)} className="w-full mt-12 py-8 bg-black text-white font-heading font-black text-3xl uppercase brutalist-button">Praktiko Intervistën →</button>
                </div>
                <div className="lg:col-span-4 space-y-8">
                  <div className="brutalist-border bg-black p-8 space-y-6">
                    <h3 className="text-xl font-heading font-bold uppercase italic border-b border-white/20 pb-2">Rruga e mësimit</h3>
                    {prediction.primary.learningPath.courses.map((c, i) => (
                      <div key={i} className="flex gap-4"><span className="text-[10px] bg-white text-black px-2 py-1 h-fit font-bold">0{i+1}</span><p className="text-sm font-bold">{c}</p></div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === AppState.INTERVIEW && prediction && (
            <motion.div key="interview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-6xl h-[85vh] flex flex-col pt-8">
              <LeetCodeInterview career={prediction.primary.title} />
            </motion.div>
          )}
        </AnimatePresence>

        <Chatbot career={prediction?.primary.title} />
      </main>
    </div>
  );
};

const LeetCodeInterview: React.FC<{ career: string }> = ({ career }) => {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes for intense session
  const [isFinished, setIsFinished] = useState(false);
  const [finalVerdict, setFinalVerdict] = useState<{ hired: boolean, feedback: string } | null>(null);
  const [level, setLevel] = useState<'EASY' | 'MEDIUM' | 'HARD'>('EASY');
  const [questionCount, setQuestionCount] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 0) startInterview();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isFinished) {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            finishInterview();
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const startInterview = async () => {
    setIsTyping(true);
    const { generateInterviewQuestion } = await import('./services/gemini');
    const q = await generateInterviewQuestion(career, [], 'EASY');
    setMessages([{ role: 'ai', text: `[LEVEL: EASY] ACCESS GRANTED.\n\n${q}` }]);
    setIsTyping(false);
  };

  const finishInterview = async () => {
    setIsFinished(true);
    setIsTyping(true);
    try {
      const verdict = await evaluateFinalInterview(career, messages);
      setFinalVerdict(verdict);
    } catch (e) {
      setFinalVerdict({ hired: false, feedback: "Error analyzing results." });
    } finally {
      setIsTyping(false);
    }
  };

  const handleRun = async () => {
    if (!input.trim() || isTyping || isFinished) return;
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const { evaluateAnswer, generateInterviewQuestion } = await import('./services/gemini');
    
    try {
      const lastQ = messages.filter(m => m.role === 'ai').slice(-1)[0]?.text || "";
      const evaluation = await evaluateAnswer(career, lastQ, userMsg);
      
      const newCount = questionCount + 1;
      setQuestionCount(newCount);
      
      let nextLevel: 'EASY' | 'MEDIUM' | 'HARD' = 'EASY';
      if (newCount >= 2) nextLevel = 'MEDIUM';
      if (newCount >= 4) nextLevel = 'HARD';
      setLevel(nextLevel);

      if (newCount >= 6) {
        setMessages(prev => [...prev, { role: 'ai', text: `[EVAL] ${evaluation}\n\n[SYSTEM] Interview session complete. Processing verdict...` }]);
        finishInterview();
      } else {
        const nextQ = await generateInterviewQuestion(career, [...messages, { role: 'user', text: userMsg }], nextLevel);
        setMessages(prev => [...prev, 
          { role: 'ai', text: `[EVAL] ${evaluation}` },
          { role: 'ai', text: `[LEVEL: ${nextLevel}] ${nextQ}` }
        ]);
      }
    } catch (e) {
      setMessages(prev => [...prev, { role: 'ai', text: "SYSTEM ERROR: REBOOTING INTERFACE..." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex-1 brutalist-border bg-[#0a0a0a] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.1)]">
      <div className="h-14 bg-white/5 border-b border-white/10 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500" /><div className="w-3 h-3 rounded-full bg-yellow-500" /><div className="w-3 h-3 rounded-full bg-green-500" /></div>
          <span className="text-[10px] font-mono opacity-40 uppercase tracking-[0.2em]">IDE_SIMULATOR_SQ_v1</span>
          <span className={`text-[10px] font-mono px-2 py-0.5 border ${level === 'EASY' ? 'border-green-500 text-green-500' : level === 'MEDIUM' ? 'border-yellow-500 text-yellow-500' : 'border-red-500 text-red-500'}`}>
            DIFF: {level}
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className={`font-mono text-sm ${timeLeft < 30 ? 'text-red-500 animate-pulse' : 'text-white/60'}`}>
            [{Math.floor(timeLeft/60)}:{String(timeLeft%60).padStart(2,'0')}]
          </span>
          <button disabled={isFinished || !input.trim()} onClick={handleRun} className="bg-white text-black px-4 py-1.5 text-[10px] font-black uppercase disabled:opacity-30">Run Answer</button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/3 border-r border-white/10 p-6 space-y-6 overflow-y-auto bg-black/50 custom-scrollbar">
          <h2 className="text-2xl font-heading font-black uppercase italic tracking-tighter">Sfidë: {career}</h2>
          <div className="space-y-4 opacity-70 text-sm">
            <p>Ju jeni në fazën e fundit të vlerësimit. Ky është një mjedis interaktiv ku matet aftësia juaj për të menduar nën presion.</p>
            <div className="p-4 bg-white/5 border border-white/10 font-mono text-[10px] uppercase">
              <p>Rregullat:</p>
              <ul className="list-disc pl-4 mt-2">
                <li>3 Nivele Vështirësie</li>
                <li>Maksimumi 6 Pyetje</li>
                <li>Timer: 5 Minuta</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-black">
          <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto font-mono text-xs leading-relaxed space-y-6 custom-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-4 border-l-2 max-w-[85%] ${m.role === 'user' ? 'border-white bg-white/5' : 'border-white/20 bg-black'}`}>
                  <span className="text-[8px] opacity-30 block mb-1">{m.role === 'ai' ? 'SYSTEM' : 'USER'}</span>
                  <div className="whitespace-pre-wrap">{m.text}</div>
                </div>
              </div>
            ))}
            {isTyping && !isFinished && <div className="text-[8px] opacity-30 animate-pulse">PROCESSING RESPONSE...</div>}
            
            <AnimatePresence>
              {isFinished && finalVerdict && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 brutalist-border bg-white text-black space-y-6 mt-12 mb-24">
                  <h3 className="text-5xl font-heading font-black uppercase italic tracking-tighter">
                    {finalVerdict.hired ? "Jeni të Punësuar! ✓" : "Nuk u Përzgjodhët ✗"}
                  </h3>
                  <div className="h-px bg-black/10" />
                  <p className="text-lg leading-relaxed font-medium">{finalVerdict.feedback}</p>
                  <button onClick={() => window.location.reload()} className="px-6 py-2 bg-black text-white text-xs font-bold uppercase tracking-widest brutalist-button">Mbyll Simullimin</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-6 bg-white/5 border-t border-white/10">
            <textarea 
              disabled={isFinished}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleRun()}
              placeholder={isFinished ? "Simulimi përfundoi." : "Shkruani përgjigjen këtu... (Enter dërgon)"}
              className="w-full bg-transparent border-none outline-none resize-none text-white font-mono text-sm h-24 py-2 placeholder:opacity-10"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Chatbot: React.FC<{ career?: string }> = ({ career }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([
    { role: 'ai', text: "Përshëndetje! Jam Busulla AI. Si mund t'ju ndihmoj sot?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);
    try {
      const resp = await getAssistantResponse(userMsg, career);
      setMessages(prev => [...prev, { role: 'ai', text: resp }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'ai', text: "Gabim në lidhje." }]);
    } finally { setIsTyping(false); }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[2000]">
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="absolute bottom-24 right-0 w-96 h-[500px] brutalist-border bg-black border-2 border-white flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 border-b-2 border-white/20 bg-white text-black flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest">Busulla AI / Live</span>
              <button onClick={() => setIsOpen(false)} className="font-black text-xl hover:scale-125 transition-transform">×</button>
            </div>
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 font-mono text-[11px] bg-[#050505] custom-scrollbar">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-4 ${m.role === 'user' ? 'bg-white/10 text-white border-l-2 border-white' : 'bg-white text-black'} max-w-[85%] brutalist-border`}>
                    <p className="whitespace-pre-wrap">{m.text}</p>
                  </div>
                </div>
              ))}
              {isTyping && <div className="text-[10px] opacity-30 animate-pulse">[BUSULLA PO SHKRUAN...]</div>}
            </div>
            <div className="p-4 border-t-2 border-white/20 bg-black flex gap-2">
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} 
                placeholder="Pyesni diçka..." className="flex-1 bg-transparent border-b border-white/50 py-2 text-xs outline-none focus:border-white font-mono" />
              <button onClick={handleSend} className="text-[10px] font-black uppercase bg-white text-black px-4 py-1.5 brutalist-button transition-all">Dërgo</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setIsOpen(!isOpen)} className="w-20 h-20 bg-white border-4 border-white flex items-center justify-center brutalist-button hover:scale-110 transition-transform shadow-2xl overflow-hidden relative group">
        <div className="w-full h-full pointer-events-none">
          <Scene>
            <Compass isSpinning={!isOpen} />
          </Scene>
        </div>
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
      </button>
    </div>
  );
};

export default App;
