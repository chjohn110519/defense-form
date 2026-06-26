'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { MorphButton } from '@/components/ui/morph-button';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function DefenseForm() {
  const router = useRouter();
  const [essay, setEssay] = React.useState('');
  const [department, setDepartment] = React.useState('');
  const [studentId, setStudentId] = React.useState('');
  const [name, setName] = React.useState('');
  
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showModal, setShowModal] = React.useState(false);
  
  const [timeLeft, setTimeLeft] = React.useState(300); // 5 mins
  const [defenseText, setDefenseText] = React.useState('');
  const [isFinalSubmitting, setIsFinalSubmitting] = React.useState(false);
  const [isCompleted, setIsCompleted] = React.useState(false);
  const [generatedQuestion, setGeneratedQuestion] = React.useState<{type: 'custom' | 'fallback', kw1?: string, kw2?: string} | null>(null);

  const generateQuestion = (text: string) => {
    const words = text.split(/\s+/).filter(w => w.length >= 2);
    if (words.length < 10) return { type: 'fallback' as const };
    const unique = Array.from(new Set(words));
    const sorted = unique.sort((a, b) => b.length - a.length);
    const clean = (w: string) => w.replace(/[은는이가을를의과와에도]$/, '').replace(/[.,?!]/g, '');
    return { type: 'custom' as const, kw1: clean(sorted[0]), kw2: clean(sorted[1] || sorted[0]) };
  };

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!essay.trim() || !department.trim() || !studentId.trim() || !name.trim()) return;
    
    setIsSubmitting(true);
    // Simulate AI analyzing the text
    setTimeout(() => {
      setGeneratedQuestion(generateQuestion(essay));
      setIsSubmitting(false);
      setShowModal(true);
    }, 1800);
  };

  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showModal && !isCompleted && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    }
    if (showModal && !isCompleted && timeLeft === 0) {
      router.push('/success');
    }
    return () => clearInterval(timer);
  }, [showModal, isCompleted, timeLeft]);

  const handleFinalSubmit = () => {
    if (!defenseText.trim()) return;
    setIsFinalSubmitting(true);
    setTimeout(() => {
      setIsFinalSubmitting(false);
      setShowModal(false);
      router.push('/success');
    }, 1500);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = (timeLeft / 300) * 100;
  const wordCount = essay.split(/\s+/).filter(w => w.length > 0).length;

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Form Container */}
      <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-[0_2px_12px_rgb(0,0,0,0.03)] overflow-hidden">
        <div className="px-8 py-10 sm:px-12 sm:py-12 border-b border-zinc-100">
          <div className="mb-10">
            <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-900 mb-2">Defense Form</h1>
            <p className="text-zinc-500 text-sm sm:text-base">제출할 에세이 본문과 정보를 정확히 입력해주세요.</p>
          </div>

          <form onSubmit={handleInitialSubmit} className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700">학과(전공)</label>
                <input 
                  required
                  value={department}
                  onChange={e => setDepartment(e.target.value)}
                  className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all sm:text-sm"
                  placeholder="예: 사회학과"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700">학번</label>
                <input 
                  required
                  value={studentId}
                  onChange={e => setStudentId(e.target.value)}
                  className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all sm:text-sm"
                  placeholder="예: 20240123"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700">이름</label>
                <input 
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all sm:text-sm"
                  placeholder="예: 홍길동"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-baseline mb-1">
                <label className="text-sm font-medium text-zinc-700">에세이 본문</label>
                <span className="text-xs text-zinc-400">{wordCount} words</span>
              </div>
              <textarea 
                required
                value={essay}
                onChange={e => setEssay(e.target.value)}
                className="w-full min-h-[300px] bg-zinc-50/50 border border-zinc-200 rounded-lg px-5 py-4 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-y leading-relaxed text-[15px]"
                placeholder="완성한 에세이를 이 곳에 작성하거나 붙여넣어 주세요..."
              />
            </div>

            <div className="pt-4 flex justify-end">
              <MorphButton 
                type="submit"
                text="제출하기" 
                icon={<ArrowRight className="w-4 h-4" />}
                isLoading={isSubmitting}
                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 h-11 text-sm font-medium border-0 shadow-sm transition-colors"
              />
            </div>
          </form>
        </div>
      </div>

      {/* Defense Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="bg-white rounded-2xl shadow-xl border border-zinc-200 w-full max-w-2xl overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="bg-zinc-50 border-b border-zinc-200 px-8 py-6 flex items-start gap-4">
                <div className="mt-1">
                  <AlertCircle className="text-emerald-600" size={24} />
                </div>
                <div>
                  <h2 className="text-[17px] font-semibold text-zinc-900 mb-1">에세이 제출 확인: 맞춤형 논리 방어</h2>
                  <p className="text-[14px] text-zinc-600 leading-relaxed">
                    {generatedQuestion?.type === 'custom' ? (
                      <>
                        작성하신 글에서 주된 키워드로 분석된 <span className="font-semibold text-zinc-900 bg-zinc-200/50 px-1.5 py-0.5 rounded mx-0.5">{generatedQuestion.kw1}</span> 개념을 
                        전혀 다른 맥락이나 <span className="font-semibold text-zinc-900 bg-zinc-200/50 px-1.5 py-0.5 rounded mx-0.5">{generatedQuestion.kw2}</span> 측면에 적용했을 때 
                        발생할 수 있는 논리적 한계점이나 모순을 비판적으로 서술해 보세요.
                      </>
                    ) : (
                      <>
                        작성하신 에세이의 핵심 주장에 대해 <span className="font-semibold text-zinc-900 bg-zinc-200/50 px-1.5 py-0.5 rounded border border-zinc-200">가장 강력한 반례</span>를 
                        스스로 제시해보고, 이를 어떻게 재반박할 것인지 작성자 본인만의 언어로 서술해 보세요.
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Body */}
              <div className="px-8 py-8 flex flex-col">
                <div className="flex items-center justify-between mb-3 text-sm">
                  <span className="text-zinc-500 font-medium">제한 시간</span>
                  <span className={`font-mono font-medium ${timeLeft < 60 ? 'text-red-500' : 'text-emerald-600'}`}>
                    {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
                  </span>
                </div>
                
                <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden mb-6">
                  <motion.div 
                    className={`h-full ${timeLeft < 60 ? 'bg-red-500' : 'bg-emerald-500'}`}
                    initial={{ width: '100%' }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: 'linear' }}
                  />
                </div>

                <textarea 
                  value={defenseText}
                  onChange={e => setDefenseText(e.target.value)}
                  className="w-full min-h-[180px] bg-white border border-zinc-200 rounded-lg px-4 py-4 text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-y mb-6 leading-relaxed"
                  placeholder="당신의 논리로 질문을 방어해주세요..."
                  autoFocus
                />

                <div className="flex justify-end pt-2">
                  <MorphButton 
                    onClick={handleFinalSubmit}
                    text="방어 제출 완료" 
                    icon={<ArrowRight className="w-4 h-4" />}
                    isLoading={isFinalSubmitting}
                    className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-full px-8 h-11 text-sm font-medium border-0 transition-colors"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
