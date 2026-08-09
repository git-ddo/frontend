import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Step3_RoleInput() {
  const navigate = useNavigate();
  
  // 1단계에서 넘겨받은 저장소 목록
  const [repos, setRepos] = useState([]);
  const [selectedRepoId, setSelectedRepoId] = useState(null);

  useEffect(() => {
    const savedRepos = JSON.parse(localStorage.getItem('temp_repos_array') || '[]');
    // 각 저장소별 입력 데이터 구조 초기화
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
    if (initialRepos.length > 0) setSelectedRepoId(initialRepos[0].id);
  }, []);

  const selectedRepo = repos.find(r => r.id === selectedRepoId);
  const isAllCompleted = repos.length > 0 && repos.every(r => r.isCompleted);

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
    alert('저장되었습니다.');
  };

  const handleStartAnalysis = () => {
    if (!isAllCompleted) {
      alert('모든 저장소의 기여도 입력을 완료해야 합니다.');
      return;
    }
    // 데이터 저장 후 로딩(분석) 화면으로 이동
    localStorage.setItem('final_portfolio_data', JSON.stringify(repos));
    navigate('/loading');
  };

  const roleOptions = ['프론트엔드', '백엔드', '데이터베이스', '인프라/DevOps', '기획/설계', 'PM/리더'];

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-center gap-12 border-b border-[#30363d] pb-4">
        <span className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer">1. Repo 선택</span>
        <span className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer">2. 분석 설정</span>
        <span className="text-[14px] font-bold text-[#2ea043] border-b-2 border-[#238636] pb-3">3. 기여도 입력</span>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-xl font-bold text-[#f0f6fc]">저장소별 상세 기여도 입력</h3>
          <p className="text-[13px] text-[#8b949e] mt-1">선택한 프로젝트에서 본인이 구체적으로 어떤 역할을 했는지 명시해 주세요.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* 좌측: 저장소 탭 목록 */}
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

        {/* 우측: 상세 입력 폼 */}
        {selectedRepo && (
          <div className="flex-1 bg-[#161b22] border border-[#30363d] rounded-[8px] p-6 space-y-6">
            <div className="border-b border-[#30363d] pb-4 flex justify-between items-center">
              <h4 className="text-[16px] font-bold text-[#58a6ff]">📦 {selectedRepo.id}</h4>
              <button 
                onClick={() => setRepos(repos.filter(r => r.id !== selectedRepo.id))}
                className="text-[12px] text-[#f85149] hover:underline"
              >
                저장소 제외하기
              </button>
            </div>

            <div className="space-y-4">
              {/* 담당 역할 (복수 선택) */}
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

              {/* 참여 수준 및 대표 역할 */}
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

              {/* 역할 요약 */}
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

              {/* 직접 구현/해결 내용 */}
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
                  현재 저장소 정보 임시 저장
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-[#30363d]">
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
  );
}