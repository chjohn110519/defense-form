import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg mx-auto flex flex-col items-center justify-center p-12 sm:p-16 bg-white rounded-[2rem] border border-zinc-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.02)] text-center animate-in fade-in zoom-in-95 duration-500 ease-out">
        <div className="flex items-center justify-center w-20 h-20 bg-emerald-50 rounded-full mb-8 text-emerald-500 border border-emerald-100/50 shadow-inner">
          <CheckCircle2 size={40} strokeWidth={2.5} />
        </div>
        
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-4 tracking-tight">최종 제출이<br/>완벽하게 끝났습니다!</h1>
        <p className="text-zinc-500 mb-10 leading-relaxed text-[15px]">
          작성해 주신 에세이 본문과 논리 방어 답변이 모두 교수님 채점 대시보드로 성공적으로 전송되었습니다.<br/>
          긴장감 넘치는 지식 방어 시뮬레이션에 참여하시느라 수고 많으셨습니다.
        </p>
        
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 px-6 py-3.5 text-sm font-semibold rounded-full transition-all hover:scale-105 active:scale-95"
        >
          <ArrowLeft size={16} strokeWidth={2.5} />
          다시 제출하기 (테스트용)
        </Link>
      </div>
    </main>
  );
}
