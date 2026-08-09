import { useNavigate } from 'react-router-dom';

export default function AIReportResult() {
  const navigate = useNavigate();
  
  // 저장된 리포트 목록 중 가장 최근(첫 번째) 데이터를 불러옴
  const history = JSON.parse(localStorage.getItem('my_reports') || '[]');
  const latestReport = history[0] || {
    job: '백엔드 (Backend)',
    repo: 'ecommerce-spring-boot',
    purpose: '기술 면접 실전 대비',
    role: '메인 개발자',
    description: '전반적인 아키텍처 설계 및 비즈니스 로직 구현을 주도했습니다.'
  };

  return (
    <div className="w-full space-y-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end border-b border-[#30363d] pb-4 gap-2">
        <div>
          <div className="flex gap-2 mb-1.5">
            <span className="px-2 py-0.5 text-[11px] font-bold bg-[#238636]/20 text-[#2ea043] rounded border border-[#238636]/30">{latestReport.job}</span>
            <span className="px-2 py-0.5 text-[11px] font-bold bg-blue-500/20 text-blue-400 rounded border border-blue-500/30">📘 {latestReport.repo}</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">AI 포트폴리오 코칭 최종 리포트 ({latestReport.purpose})</h2>
        </div>
        <div className="text-[13px] text-[#8b949e] cursor-pointer hover:underline" onClick={() => navigate('/mypage')}>마이페이지에서 전체 이력 확인 ➔</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#161b22] border border-[#30363d] rounded-[6px] p-8 flex flex-col items-center justify-center text-center shadow-sm">
          <div className="text-4xl font-extrabold text-[#f0f6fc] mb-3">88점</div>
          <h4 className="font-bold text-[14px] text-[#8b949e]">포트폴리오 직무 준비도</h4>
        </div>
        <div className="md:col-span-2 bg-[#161b22] border border-[#30363d] rounded-[6px] p-8 space-y-3 shadow-sm flex flex-col justify-center">
          <h4 className="font-bold text-[15px] text-[#2ea043] tracking-wide">💡 [{latestReport.role}] 맞춤 종합 피드백</h4>
          <p className="text-[14px] text-[#f0f6fc] leading-relaxed">
            선택하신 <strong className="text-blue-400">{latestReport.repo}</strong> 프로젝트에서 <span className="underline decoration-[#2ea043] underline-offset-4 font-semibold">"{latestReport.description}"</span> 경험은 <strong>{latestReport.job}</strong> 직무의 <strong>{latestReport.purpose}</strong>에 매우 강력한 무기가 됩니다. 아래의 예상 면접 질문을 통해 논리적 답변을 준비해 보세요.
          </p>
        </div>
      </div>

      <div className="bg-[#161b22] border border-[#30363d] rounded-[6px] p-6 space-y-4 shadow-sm">
        <h4 className="font-bold text-[15px] text-[#f0f6fc]">💬 기술 면접 예상 질문</h4>
        <div className="border border-[#30363d] rounded-[6px] bg-[#0d1117]">
          <div className="p-4 font-bold text-[14px] text-[#58a6ff]">Q. {latestReport.repo} 프로젝트에서 본인이 담당한 [{latestReport.role}] 역할 중 가장 기술적 난이도가 높았던 부분과 해결 방법은?</div>
          <div className="p-5 border-t border-[#30363d] bg-[#161b22] text-[13.5px] text-[#8b949e] leading-relaxed">
            <strong className="text-[#2ea043] block mb-1">[답변 가이드]</strong> 
            작성하신 명세(<span className="italic text-[#c9d1d9]">"{latestReport.description}"</span>)를 바탕으로, 단순 구현을 넘어 왜 해당 아키텍처를 선택했는지 트레이드오프(Trade-off) 관점에서 설명하세요.
          </div>
        </div>
      </div>
    </div>
  );
}