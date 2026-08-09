import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Step3_RoleInput() {
  const navigate = useNavigate();
  
  const [role, setRole] = useState('');
  const [description, setDescription] = useState('');
  
  const currentRepo = localStorage.getItem('temp_repo') || 'react-dashboard-ui';

  const getFormattedDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  const handleStartAnalysis = () => {
    const newReport = {
      id: Date.now(),
      date: getFormattedDate(),
      repo: currentRepo,
      job: localStorage.getItem('temp_job') || '백엔드 (Backend)',
      purpose: localStorage.getItem('temp_purpose') || '기술 면접 실전 대비',
      role: role.trim() || '핵심 개발 담당',
      description: description.trim() || '전반적인 아키텍처 설계 및 비즈니스 로직 구현을 주도했습니다.'
    };

    const existingHistory = JSON.parse(localStorage.getItem('my_reports') || '[]');
    const updatedHistory = [newReport, ...existingHistory];
    localStorage.setItem('my_reports', JSON.stringify(updatedHistory));

    navigate('/loading');
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-center gap-12 border-b border-[#30363d] pb-4">
        <span className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-[#f0f6fc]" onClick={() => navigate('/step1')}>1. Repo 선택</span>
        <span className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-[#f0f6fc]" onClick={() => navigate('/step2')}>2. 분석 설정</span>
        <span className="text-[14px] font-bold text-[#2ea043] border-b-2 border-[#238636] pb-3">3. 역할 입력</span>
      </div>
      
      <div>
        <h3 className="text-xl font-bold">선택한 프로젝트의 세부 역할을 적어주세요</h3>
      </div>
      
      <div className="bg-[#161b22] border border-[#30363d] rounded-[6px]">
        <div className="p-4 flex justify-between items-center bg-[#1f242c] border-b border-[#30363d] rounded-t-[6px]">
          <div className="flex items-center gap-3">
            <span className="text-blue-400 font-bold text-[15px]">📘 {currentRepo}</span>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label htmlFor="role-input" className="block text-[13px] font-bold text-[#8b949e]">
              본인 핵심 역할 명칭
            </label>
            <input 
              id="role-input"
              type="text" 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              autoFocus
              className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] px-3.5 py-2.5 text-[14px] text-[#f0f6fc] focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] outline-none" 
              placeholder="예: 메인 프론트엔드 개발자" 
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="desc-input" className="block text-[13px] font-bold text-[#8b949e]">
              담당 구현 파트 및 경험 명세
            </label>
            <textarea 
              id="desc-input"
              rows="4" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] p-3.5 text-[14px] text-[#f0f6fc] focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] outline-none leading-relaxed" 
              placeholder="담당하신 모듈이나 최적화 경험을 자유롭게 작성해 주세요. (작성하신 내용은 AI 코칭 리포트에 반영됩니다)"
            ></textarea>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-[#30363d]">
        <button className="bg-[#21262d] text-[#f0f6fc] border border-[#30363d] font-bold text-[14px] px-5 py-2 rounded-[6px] hover:bg-[#30363d] transition-all" onClick={() => navigate('/step2')}>이전 단계</button>
        <button className="bg-[#238636] text-white font-bold text-[14px] px-5 py-2 rounded-[6px] hover:bg-[#2ea043] transition-all" onClick={handleStartAnalysis}>분석 시작 ⚡</button>
      </div>
    </div>
  );
}