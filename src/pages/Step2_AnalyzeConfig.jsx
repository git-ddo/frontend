import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Step2_AnalyzeConfig() {
  const navigate = useNavigate();
  const [selectedJob, setSelectedJob] = useState('백엔드 (Backend)');
  const [selectedPurpose, setSelectedPurpose] = useState('기술 면접 실전 대비');

  const jobList = ['백엔드 (Backend)', '프론트엔드 (Frontend)', '인공지능 (AI / ML)', '클라우드 · 인프라'];
  const purposeList = ['GitHub 상태 진단', '포트폴리오 정리', '기술 면접 실전 대비'];

  // ★ 선택한 직무와 목적을 브라우저에 저장하고 다음으로 이동
  const handleNext = () => {
    localStorage.setItem('temp_job', selectedJob);
    localStorage.setItem('temp_purpose', selectedPurpose);
    navigate('/step3');
  };

  return (
    <div className="w-full space-y-8">
      <div className="flex items-center justify-center gap-12 border-b border-[#30363d] pb-4">
        <span className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-[#f0f6fc]" onClick={() => navigate('/step1')}>1. Repo 선택</span>
        <span className="text-[14px] font-bold text-[#2ea043] border-b-2 border-[#238636] pb-3">2. 분석 설정</span>
        <span className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-[#f0f6fc]" onClick={() => navigate('/step3')}>3. 역할 입력</span>
      </div>
      <div><h3 className="text-xl font-bold">어떤 기준과 목적에 맞추어 리포트를 생성할까요?</h3></div>
      <div className="space-y-6">
        <div className="space-y-3">
          <h4 className="text-[15px] font-bold text-[#8b949e]">1. 희망 직무 분야 선택</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {jobList.map((job) => (
              <div
                key={job}
                onClick={() => setSelectedJob(job)}
                className={`p-4 rounded-[6px] text-center cursor-pointer transition-all ${
                  selectedJob === job ? 'bg-[#238636]/10 border-2 border-[#238636] font-bold text-[#f0f6fc]' : 'bg-[#161b22] border border-[#30363d] text-[#8b949e] hover:bg-[#1c2128] hover:text-[#f0f6fc]'
                }`}
              >
                {job}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <h4 className="text-[15px] font-bold text-[#8b949e]">2. 리포트 생성 목적 선택</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {purposeList.map((purpose) => (
              <div
                key={purpose}
                onClick={() => setSelectedPurpose(purpose)}
                className={`p-4 rounded-[6px] text-center cursor-pointer transition-all ${
                  selectedPurpose === purpose ? 'bg-[#238636]/10 border-2 border-[#238636] font-bold text-[#f0f6fc]' : 'bg-[#161b22] border border-[#30363d] text-[#8b949e] hover:bg-[#1c2128] hover:text-[#f0f6fc]'
                }`}
              >
                {purpose}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-6 border-t border-[#30363d]">
        <button className="bg-[#21262d] text-[#f0f6fc] border border-[#30363d] font-bold text-[14px] px-5 py-2 rounded-[6px]" onClick={() => navigate('/step1')}>이전 단계</button>
        <button className="bg-[#238636] text-white font-bold text-[14px] px-5 py-2 rounded-[6px]" onClick={handleNext}>다음 단계로 ➔</button>
      </div>
    </div>
  );
}