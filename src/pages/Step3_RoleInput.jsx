import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Step3_RoleInput() {
  const navigate = useNavigate();
  
  const [repos, setRepos] = useState([]);
  const [selectedRepoId, setSelectedRepoId] = useState(null);

  useEffect(() => {
    const savedRepos = JSON.parse(localStorage.getItem('temp_repos_array') || '[]');
    
    if (!savedRepos || savedRepos.length === 0) {
      alert('분석할 저장소 정보가 없어 1단계로 이동합니다.');
      navigate('/step1');
      return;
    }

    const initialRepos = savedRepos.map(id => ({
      id,
      isCompleted: false,
      data: {
        roles: [],
        participationRate: 50,
        mainRole: '',
        summary: '',
        details: ''
      }
    }));
    setRepos(initialRepos);
    setSelectedRepoId(initialRepos[0].id);
  }, [navigate]);

  const selectedRepo = repos.find(r => r.id === selectedRepoId);
  const isAllCompleted = repos.length > 0 && repos.every(r => r.isCompleted);

  const handleRemoveRepo = (idToRemove) => {
    const updatedRepos = repos.filter(r => r.id !== idToRemove);
    setRepos(updatedRepos);
    
    if (updatedRepos.length === 0) {
      alert('분석할 저장소가 모두 제외되어 1단계로 돌아갑니다.');
      navigate('/step1');
    } else {
      setSelectedRepoId(updatedRepos[0].id);
    }
  };

  const handleRoleToggle = (role) => {
    if (!selectedRepo) return;
    const currentRoles = selectedRepo.data.roles;
    const newRoles = currentRoles.includes(role) 
      ? currentRoles.filter(r => r !== role)
      : [...currentRoles, role];
    
    updateRepoData({ roles: newRoles });
  };

  const updateRepoData = (newData) => {
    setRepos(repos.map(repo => {
      if (repo.id === selectedRepoId) {
        return { ...repo, data: { ...repo.data, ...newData } };
      }
      return repo;
    }));
  };

  const handleSaveRepo = () => {
    if (!selectedRepo.data.mainRole || !selectedRepo.data.details) {
      alert('대표 역할과 직접 구현한 내용을 모두 입력해주세요.');
      return;
    }
    setRepos(repos.map(repo => repo.id === selectedRepoId ? { ...repo, isCompleted: true } : repo));
    alert('현재 저장소 역할 작성이 완료되었습니다.');
  };

  const handleStartAnalysis = () => {
    if (!isAllCompleted) {
      alert('모든 저장소의 역할 입력을 완료해야 합니다.');
      return;
    }
    localStorage.setItem('final_portfolio_data', JSON.stringify(repos));
    navigate('/loading');
  };

  const roleOptions = ['프론트엔드', '백엔드', '데이터베이스', '인프라/DevOps', '기획/설계', 'PM/리더'];

  if (repos.length === 0) return null;

  return (
    <div className="w-full space-y-6">
      {/* 상단 탭 (용어 통일 및 이전 단계 이동 링크 추가) */}
      <div className="flex items-center justify-center gap-12 border-b border-[#30363d] pb-4">
        <span onClick={() => navigate('/step1')} className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-white transition-colors">1. Repo 선택</span>
        <span onClick={() => navigate('/step2')} className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-white transition-colors">2. 분석 설정</span>
        <span className="text-[14px] font-bold text-[#2ea043] border-b-2 border-[#238636] pb-3">3. 역할 입력</span>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-xl font-bold text-[#f0f6fc]">저장소별 상세 역할 입력</h3>
          <p className="text-[13px] text-[#8b949e] mt-1">선택한 프로젝트에서 본인이 구체적으로 어떤 역할을 했는지 명시해 주세요.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-[260px] shrink-0 space-y-2">
          {repos.map(repo => (
            <div 
              key={repo.id}
              onClick={() => setSelectedRepoId(repo.id)}
              className={`p-3 rounded-[6px] border cursor-pointer transition-all flex items-center justify-between ${
                selectedRepoId === repo.id 
                  ? 'bg-[#1f242c] border-[#58a6ff] border-l-4' 
                  : 'bg-[#0d1117] border-[#30363d] hover:border-[#8b949e]'
              }`}
            >
              <span className={`font-bold text-[13px] truncate pr-2 ${selectedRepoId === repo.id ? 'text-[#f0f6fc]' : 'text-[#8b949e]'}`}>
                {repo.id}
              </span>
              {repo.isCompleted ? (
                <span className="text-[#2ea043] text-sm shrink-0" title="작성 완료">✔️</span>
              ) : (
                <span className="text-[#d29922] text-[10px] bg-[#bb8009]/20 px-1.5 py-0.5 rounded shrink-0">작성 중</span>
              )}
            </div>
          ))}
        </div>

        {selectedRepo && (
          <div className="flex-1 bg-[#161b22] border border-[#30363d] rounded-[8px] p-6 space-y-6">
            <div className="border-b border-[#30363d] pb-4 flex justify-between items-center">
              <h4 className="text-[16px] font-bold text-[#58a6ff]">📦 {selectedRepo.id}</h4>
              <button 
                onClick={() => handleRemoveRepo(selectedRepo.id)}
                className="text-[12px] text-[#f85149] hover:underline"
              >
                저장소 제외하기
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[13px] font-bold text-[#f0f6fc] mb-2">담당 역할 (복수 선택 가능)</label>
                <div className="flex flex-wrap gap-2">
                  {roleOptions.map(role => (
                    <button 
                      key={role}
                      onClick={() => handleRoleToggle(role)}
                      className={`px-3 py-1.5 rounded-[4px] text-[12px] font-bold transition-colors ${
                        selectedRepo.data.roles.includes(role)
                          ? 'bg-[#58a6ff]/20 text-[#58a6ff] border border-[#58a6ff]/50'
                          : 'bg-[#21262d] text-[#8b949e] border border-[#30363d] hover:bg-[#30363d]'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-bold text-[#f0f6fc] mb-2">참여 수준 ({selectedRepo.data.participationRate}%)</label>
                  <input 
                    type="range" min="0" max="100" step="10"
                    value={selectedRepo.data.participationRate}
                    onChange={(e) => updateRepoData({ participationRate: e.target.value })}
                    className="w-full accent-[#58a6ff]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-bold text-[#f0f6fc] mb-2">대표 역할 명칭</label>
                  <input 
                    type="text" 
                    value={selectedRepo.data.mainRole}
                    onChange={(e) => updateRepoData({ mainRole: e.target.value })}
                    className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] px-3 py-2 text-[13px] text-[#f0f6fc] focus:border-[#58a6ff] outline-none"
                    placeholder="예: 메인 백엔드 개발자"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#f0f6fc] mb-2">역할 요약</label>
                <input 
                  type="text" 
                  value={selectedRepo.data.summary}
                  onChange={(e) => updateRepoData({ summary: e.target.value })}
                  className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] px-3 py-2 text-[13px] text-[#f0f6fc] focus:border-[#58a6ff] outline-none"
                  placeholder="예: 결제 시스템 API 설계 및 DB 최적화 담당"
                />
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#f0f6fc] mb-2">직접 구현하거나 해결한 내용</label>
                <textarea 
                  rows="4" 
                  value={selectedRepo.data.details}
                  onChange={(e) => updateRepoData({ details: e.target.value })}
                  className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] p-3 text-[13px] text-[#f0f6fc] focus:border-[#58a6ff] outline-none leading-relaxed"
                  placeholder="AI가 분석할 수 있도록 경험을 자유롭게 작성해 주세요."
                ></textarea>
              </div>

              <div className="flex justify-end pt-2">
                <button 
                  onClick={handleSaveRepo}
                  className="bg-[#21262d] text-[#f0f6fc] hover:bg-[#30363d] border border-[#30363d] font-bold text-[13px] px-4 py-2 rounded-[6px] transition-all"
                >
                  이 저장소 작성 완료
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 하단 영역 (이전 단계 버튼 추가) */}
      <div className="flex justify-between items-end pt-6 border-t border-[#30363d]">
        <button 
          onClick={() => navigate('/step2')}
          className="text-[#8b949e] hover:text-[#f0f6fc] bg-[#21262d] border border-[#30363d] font-bold text-[13px] px-5 py-2.5 rounded-[6px] transition-colors"
        >
          이전 단계
        </button>

        <div className="flex flex-col items-end">
          {!isAllCompleted && (
            <p className="text-[#8b949e] text-[12px] mb-3 animate-pulse">
              좌측 목록의 모든 저장소 작성을 완료해야 AI 코칭을 시작할 수 있어요.
            </p>
          )}
          <button 
            disabled={!isAllCompleted}
            onClick={handleStartAnalysis}
            className={`font-bold text-[14px] px-6 py-2.5 rounded-[6px] transition-all flex items-center gap-2 ${
              isAllCompleted 
                ? 'bg-[#238636] hover:bg-[#2ea043] text-white shadow-sm' 
                : 'bg-[#21262d] text-[#8b949e] border border-[#30363d] cursor-not-allowed opacity-60'
            }`}
          >
            <span>{isAllCompleted ? 'AI 코칭 평가 시작 ⚡' : '모든 저장소 입력을 완료해 주세요 🔒'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}