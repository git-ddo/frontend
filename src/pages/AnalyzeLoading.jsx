import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AnalyzeLoading() {
  const navigate = useNavigate();

  useEffect(() => {
    // 3초 뒤에 자동으로 리포트 화면으로 넘어가는 로직
    const timer = setTimeout(() => {
      navigate('/report');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-[#0d1117] z-50 flex flex-col items-center justify-center">
      <div className="text-center space-y-6 max-w-[700px] w-full px-6">
        <div className="w-14 h-14 border-4 border-[#30363d] border-t-[#2ea043] rounded-full animate-spin mx-auto"></div>
        <h3 className="text-xl font-bold text-[#f0f6fc]">GitHub 저장소 데이터 파싱 중...</h3>
        <div className="w-full bg-[#05070a] border border-[#30363d] rounded-[6px] p-5 text-left font-mono text-[12px] space-y-2 text-[#8b949e]">
          <div className="text-[#2ea043] flex items-center gap-2"><span>🔄</span> [pending] 지정된 직무 프롬프트 셋 기반 맞춤형 AI 결과 도출 중...</div>
        </div>
      </div>
    </div>
  );
}