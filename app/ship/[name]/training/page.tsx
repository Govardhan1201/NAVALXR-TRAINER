'use client';

import { useState, useEffect, use } from 'react';
import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Target, ShieldAlert, CheckCircle2, XCircle, ChevronRight, Activity, TerminalSquare } from 'lucide-react';
import { getExamData, ShipExam, ExamQuestion } from '@/lib/examData';
import { useExamState } from '@/lib/useExamState';
import { SHIPS } from '@/lib/ships';

export default function CadetTrainingPage({ params }: { params: Promise<{ name: string }> }) {
  const router = useRouter();
  const { name: shipName } = use(params);
  
  // Match configuration (e.g. INS_Kursura)
  const baseShipConfig = SHIPS.find((cfg) => {
    return cfg.id.toLowerCase() === shipName.toLowerCase() || 
           cfg.id.split('_').pop()?.toLowerCase() === shipName.toLowerCase();
  });

  const [examData, setExamData] = useState<ShipExam | null>(null);
  const [loading, setLoading] = useState(true);

  // Gamification state
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'evaluating' | 'result'>('idle');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({}); // Mapping questionId -> optionId
  const [currentScore, setCurrentScore] = useState(0);

  // Load Exam Data
  useEffect(() => {
    if (baseShipConfig) {
      const data = getExamData(baseShipConfig.id);
      if (data) {
        setExamData(data);
      }
    }
    setLoading(false);
  }, [baseShipConfig]);

  // Hook for saving to local storage
  const { examState, submitScore } = useExamState(baseShipConfig?.id || '');

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#020617] text-cyan-500 font-mono tracking-[0.25em] uppercase animate-pulse">Initializing Training Simulation...</div>;
  if (!examData || !baseShipConfig) return notFound();

  const handleStart = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setCurrentScore(0);
  };

  const handleSelectOption = (questionId: string, optionId: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < examData.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Evaluate
      setGameState('evaluating');
      
      // Calculate Score
      let finalScore = 0;
      examData.questions.forEach((q) => {
        if (selectedAnswers[q.id] === q.correctOptionId) {
          finalScore += q.points;
        }
      });
      
      // Fake delay for cinematic computing effect
      setTimeout(() => {
        const percentage = Math.round((finalScore / (examData.questions.length * 10)) * 100);
        setCurrentScore(percentage);
        submitScore(percentage, examData.passingScore);
        setGameState('result');
      }, 2500);
    }
  };

  const currentQuestion = examData.questions[currentQuestionIndex];
  const totalQuestions = examData.questions.length;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
  const passed = currentScore >= examData.passingScore;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-100 flex flex-col relative overflow-hidden">
      
      {/* Background Decorators */}
      <div className="fixed inset-0 grid-bg opacity-10 pointer-events-none" />
      <div className="fixed -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,rgba(8,145,178,0.03)_0%,transparent_50%)] pointer-events-none" />

      {/* Header */}
      <header className="border-b border-cyan-900/30 bg-[#020817]/80 backdrop-blur-xl p-4 shrink-0 sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <Link href={`/ship/${shipName}`} className="flex items-center gap-2 text-cyan-600 hover:text-cyan-400 transition-all group">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold">Abort Simulation</span>
          </Link>
          <div className="flex items-center gap-3">
            <TerminalSquare size={16} className="text-cyan-500" />
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-cyan-400">Tactical Assessment: {baseShipConfig.name}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[800px] w-full mx-auto p-4 py-12 flex flex-col items-center justify-center relative z-10">
        
        {/* =========================================
            STATE: IDLE (Start Screen)
           ========================================= */}
        {gameState === 'idle' && (
          <div className="w-full text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex w-24 h-24 rounded-full bg-cyan-950/40 border-2 border-cyan-800/50 items-center justify-center mb-8 shadow-[0_0_50px_rgba(8,145,178,0.2)]">
              <Target size={40} className="text-cyan-400" strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4 uppercase">Cadet Training</h1>
            <p className="text-cyan-300/70 font-mono text-sm tracking-wide mb-12 max-w-lg mx-auto">
              You are about to undergo the tactical assessment for {baseShipConfig.name}. Prove your proficiency to unlock mission clearance.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 text-left">
              <div className="bg-[#0f172a]/80 border border-slate-800 p-5 rounded-2xl">
                <div className="text-[10px] text-cyan-500 font-mono tracking-widest uppercase mb-1">Total Questions</div>
                <div className="text-2xl font-bold text-slate-100">{totalQuestions} Queries</div>
              </div>
              <div className="bg-[#0f172a]/80 border border-slate-800 p-5 rounded-2xl">
                <div className="text-[10px] text-cyan-500 font-mono tracking-widest uppercase mb-1">Marking Scheme</div>
                <div className="text-2xl font-bold text-slate-100">10 Pts / Q.</div>
              </div>
              <div className="bg-[#0f172a]/80 border border-emerald-900/50 p-5 rounded-2xl shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]">
                <div className="text-[10px] text-emerald-500 font-mono tracking-widest uppercase mb-1">Required to Pass</div>
                <div className="text-2xl font-bold text-emerald-400">{examData.passingScore}%</div>
              </div>
            </div>

            {examState.passed && (
               <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-emerald-950/40 text-emerald-400 border border-emerald-900 rounded-full font-mono text-[10px] uppercase tracking-widest">
                  <CheckCircle2 size={14} />
                  You have previously cleared this assessment
               </div>
            )}

            <button 
              onClick={handleStart}
              className="px-12 py-5 bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl transition-all shadow-[0_0_30px_rgba(8,145,178,0.4)] hover:shadow-[0_0_50px_rgba(8,145,178,0.6)] active:scale-95"
            >
              Initiate Simulation
            </button>
          </div>
        )}

        {/* =========================================
            STATE: PLAYING (Question Screen)
           ========================================= */}
        {gameState === 'playing' && (
          <div className="w-full max-w-2xl animate-in fade-in duration-500">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
               <div className="font-mono text-cyan-500 text-sm font-bold tracking-widest">
                 QUERY {String(currentQuestionIndex + 1).padStart(2, '0')} // {totalQuestions}
               </div>
               <div className="flex gap-1">
                 {examData.questions.map((_, i) => (
                   <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === currentQuestionIndex ? 'w-6 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]' : i < currentQuestionIndex ? 'w-2 bg-cyan-800' : 'w-2 bg-slate-800'}`} />
                 ))}
               </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-100 leading-snug mb-10">
              {currentQuestion.question}
            </h2>

            <div className="flex flex-col gap-3 mb-10">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedAnswers[currentQuestion.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(currentQuestion.id, opt.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 group flex items-start gap-4
                      ${isSelected 
                        ? 'bg-cyan-950/40 border-cyan-500 shadow-[0_0_20px_rgba(8,145,178,0.15)] text-white' 
                        : 'bg-[#0f172a]/60 border-slate-800 hover:border-cyan-800 hover:bg-[#1e293b]/60 text-slate-300'}`}
                  >
                    <div className={`mt-0.5 shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors
                      ${isSelected ? 'border-cyan-400' : 'border-slate-600 group-hover:border-cyan-700'}`}
                    >
                      {isSelected && <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full" />}
                    </div>
                    <span className="font-medium text-[15px] sm:text-base leading-snug">{opt.text}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex justify-center mt-6">
              <button
                disabled={!selectedAnswers[currentQuestion.id]}
                onClick={handleNextQuestion}
                className="w-full md:w-auto px-12 py-4 bg-white disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed hover:bg-slate-200 text-slate-950 font-black uppercase tracking-[0.2em] text-[12px] rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 group"
              >
                <span>{isLastQuestion ? 'Submit Assessment' : 'Next'}</span>
                {isLastQuestion ? null : <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />}
              </button>
            </div>
          </div>
        )}

        {/* =========================================
            STATE: EVALUATING
           ========================================= */}
        {gameState === 'evaluating' && (
          <div className="text-center animate-pulse flex flex-col items-center">
            <Activity size={48} className="text-cyan-500 mb-6" strokeWidth={1.5} />
            <h2 className="text-2xl font-mono text-white tracking-widest mb-2 uppercase">Processing Telemetry</h2>
            <p className="text-cyan-600/80 font-mono text-sm capitalize">Executing final structural assessment constraints...</p>
          </div>
        )}

        {/* =========================================
            STATE: RESULT (Pass/Fail)
           ========================================= */}
        {gameState === 'result' && (
          <div className="w-full max-w-2xl animate-in zoom-in-95 duration-700">
            
            <div className={`text-center p-12 rounded-[2.5rem] border mb-8 relative overflow-hidden backdrop-blur-sm
              ${passed ? 'bg-emerald-950/20 border-emerald-900/50 shadow-[0_0_80px_rgba(16,185,129,0.1)]' : 'bg-rose-950/20 border-rose-900/50 shadow-[0_0_80px_rgba(225,29,72,0.1)]'}`}
            >
              {/* Decorative glows */}
              {passed && <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] pointer-events-none" />}
              {!passed && <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 blur-[100px] pointer-events-none" />}

              <div className={`inline-flex w-20 h-20 rounded-full items-center justify-center mb-6 border-2 
                ${passed ? 'bg-emerald-900/40 border-emerald-500/50 text-emerald-400' : 'bg-rose-900/40 border-rose-500/50 text-rose-400'}`}
              >
                {passed ? <CheckCircle2 size={40} strokeWidth={2} /> : <XCircle size={40} strokeWidth={2} />}
              </div>

              <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">
                {currentScore}%
              </h2>
              <div className={`text-[11px] font-mono tracking-[0.3em] uppercase mb-8
                ${passed ? 'text-emerald-500' : 'text-rose-500'}`}>
                {passed ? 'Assessment Passed' : 'Assessment Failed'}
              </div>

              {!passed && (
                <div className="text-slate-300 mb-10 max-w-sm mx-auto">
                  Missing required proficiency bounds. Review the ship\'s structural telemetry and deep-dive documentation before attempting again. Minimum {examData.passingScore}% required.
                </div>
              )}

              {passed && (
                <div className="text-left bg-[#020817]/60 border border-emerald-900/30 p-6 sm:p-8 rounded-2xl relative">
                  <div className="absolute top-0 left-6 -mt-3 bg-[#020817] px-2 text-[10px] text-emerald-500 font-mono tracking-widest uppercase">
                    Mission Briefing
                  </div>
                  <p className="text-slate-200 text-sm leading-relaxed mb-6 italic">
                    "{examData.missionInstructions}"
                  </p>
                  
                  <div className="text-[10px] text-cyan-500 font-mono tracking-widest uppercase mb-3 flex items-center gap-2">
                    <ShieldAlert size={14} /> Mission Precautions:
                  </div>
                  <ul className="space-y-3">
                    {examData.precautions.map((precaution, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-slate-300">
                        <span className="text-emerald-500 font-mono mt-0.5">[{idx+1}]</span>
                        <span className="leading-snug">{precaution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>

            <div className="flex gap-4 justify-center">
              <button 
                onClick={handleStart}
                className="px-8 py-4 bg-[#0f172a] hover:bg-[#1e293b] border border-slate-700 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-xl transition-all active:scale-95 flex items-center gap-2"
              >
                Reattempt Training
              </button>
              <Link 
                href={`/ship/${shipName}`}
                className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-xl transition-all shadow-[0_0_20px_rgba(8,145,178,0.3)] active:scale-95 flex items-center gap-2"
              >
                Return to Command
              </Link>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
