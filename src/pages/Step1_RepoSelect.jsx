import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Step1_RepoSelect() {
  const navigate = useNavigate();
  
  // ★ 1. 목록의 첫 번째 항목에 시선과 키보드 포커스가 가도록 연결할 Ref
  const firstItemRef = useRef(null);

  const [searchTerm, setSearchTerm] = useState('');
  
  // ★ 2. 기존 두 번째 항목('react-dashboard-ui') 대신 목록 맨 위의 첫 번째 항목을 기본 선택으로 변경!
  const [selectedRepos, setSelectedRepos] = useState(['ecommerce-spring-boot']);

  const allRepos = [
    { id: 'ecommerce-spring-boot', owner: 'github_dev_user', name: 'ecommerce-spring-boot', desc: '마이크로서비스 기반 쇼핑몰 결제 시스템', lang: 'Java', updated: '2일 전' },
    { id: 'react-dashboard-ui', owner: 'github_dev_user', name: 'react-dashboard-ui', desc: '사내 관리자 웹 프론트엔드 UI 컴포넌트', lang: 'TypeScript', updated: '오늘' },
    { id: 'algorithm-python', owner: 'algo-study-team', name: 'algorithm-python', desc: '코딩 테스트 대비 알고리즘 및 자료구조 풀이', lang: 'Python', updated: '5일 전' },
    { id: 'study-group-service', owner: 'univ-project', name: 'study-group-service', desc: '스터디 및 팀 프로젝트 일정 관리 웹 애플리케이션', lang: 'JavaScript', updated: '1주 전' },
    { id: 'linux-system-monitor', owner: 'github_dev_user', name: 'linux-system-monitor', desc: '리눅스 서버 자원 모니터링 셸 스크립트 도구', lang: 'Shell', updated: '2주 전' },
    { id: 'ios-weather-app', owner: 'swift-master', name: 'ios-weather-app', desc: 'SwiftUI 기반 실시간 위치 날씨 위젯 앱', lang: 'Swift', updated: '3주 전' },
    { id: 'data-pipeline-airflow', owner: 'data-engineering', name: 'data-pipeline-airflow', desc: '대용량 로그 수집 및 자동화 배치 파이프라인', lang: 'Python', updated: '1달 전' }
  ];

  // ★ 페이지 진입 시 목록의 첫 번째 항목으로 키보드/스크롤 포커스를 살짝 이동시켜 시선을 집중시킴
  useEffect(() => {
    if (firstItemRef.current) {
      firstItemRef.current.focus();
    }
  }, []);

  const filteredRepos = allRepos.filter(repo => 
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repo.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repo.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repo.lang.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleToggleRepo = (repoId) => {
    if (selectedRepos.includes(repoId)) {
      setSelectedRepos(selectedRepos.filter(id => id !== repoId));
    } else {
      setSelectedRepos([...selectedRepos, repoId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedRepos.length === filteredRepos.length && filteredRepos.length > 0) {
      setSelectedRepos([]);
    } else {
      setSelectedRepos(filteredRepos.map(r => r.id));
    }
  };

  const handleNextStep = () => {
    // 2중 안전장치: 버튼이 비활성화되지만 혹시 강제 호출되어도 차단
    if (selectedRepos.length === 0) {
      alert('최소 1개 이상의 Repository를 선택해 주세요!');
      return;
    }

    const mainRepoName = selectedRepos[0];
    const displayRepoName = selectedRepos.length > 1 
      ? `${mainRepoName} 외 ${selectedRepos.length - 1}건` 
      : mainRepoName;

    localStorage.setItem('temp_repo', displayRepoName);
    localStorage.setItem('temp_repos_array', JSON.stringify(selectedRepos));
    
    navigate('/step2');
  };

  const isAllSelected = filteredRepos.length > 0 && selectedRepos.length === filteredRepos.length;
  const isNoneSelected = selectedRepos.length === 0;

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-center gap-12 border-b border-[#30363d] pb-4">
        <span className="text-[14px] font-bold text-[#2ea043] border-b-2 border-[#238636] pb-3 cursor-pointer">1. Repo 선택</span>
        <span className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-[#f0f6fc]" onClick={() => !isNoneSelected && navigate('/step2')}>2. 분석 설정</span>
        <span className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-[#f0f6fc]" onClick={() => !isNoneSelected && navigate('/step3')}>3. 역할 입력</span>
      </div>
      
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-xl font-bold">분석할 Repository를 선택하세요</h3>
          <p className="text-[13px] text-[#8b949e] mt-1">
            포트폴리오 코칭을 적용할 public 저장소를 여러 개 선택할 수 있습니다. (다중 선택 지원)
          </p>
        </div>
        
        {/* 선택 안 됐을 때 빨간색 경고 배지로 변환 */}
        <div className={`text-sm font-semibold px-3 py-1.5 rounded-full border transition-colors ${
          isNoneSelected 
            ? 'text-[#f85149] bg-[#f85149]/15 border-[#f85149]/30' 
            : 'text-[#2ea043] bg-[#238636]/15 border-[#238636]/30'
        }`}>
          {isNoneSelected ? '⚠️ 선택된 항목 없음' : `✓ 총 ${selectedRepos.length}개 선택됨`}
        </div>
      </div>
      
      <div className="bg-[#161b22] p-4 border border-[#30363d] rounded-t-[6px] flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-80">
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="저장소 이름, 소유자(Owner), 언어로 검색..."
            className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] px-3.5 py-2 text-xs text-[#f0f6fc] focus:border-[#58a6ff] outline-none pr-8 transition-colors"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#8b949e] hover:text-white"
              title="검색어 초기화"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex items-center gap-4 self-end sm:self-auto">
          {searchTerm && (
            <span className="text-xs text-[#8b949e] font-mono">
              검색 결과: <strong className="text-[#f0f6fc]">{filteredRepos.length}</strong>건
            </span>
          )}
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              id="select-all"
              checked={isAllSelected}
              onChange={handleSelectAll}
              className="w-4 h-4 accent-[#238636] rounded cursor-pointer"
            />
            <label htmlFor="select-all" className="text-xs font-bold text-[#8b949e] cursor-pointer hover:text-[#f0f6fc]">
              현재 검색 목록 전체 선택
            </label>
          </div>
        </div>
      </div>

      <div className="bg-[#0d1117] border border-[#30363d] border-t-0 rounded-b-[6px] max-h-[420px] overflow-y-auto divide-y divide-[#30363d]">
        {filteredRepos.length > 0 ? (
          filteredRepos.map((repo, index) => {
            const isChecked = selectedRepos.includes(repo.id);
            return (
              <div 
                key={repo.id}
                /* ★ 첫 번째 리스트 아이템에 Ref를 연결해 초기 포커스 부여 */
                ref={index === 0 ? firstItemRef : null}
                tabIndex={0}
                onClick={() => handleToggleRepo(repo.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggleRepo(repo.id);
                  }
                }}
                className={`p-4 flex items-center justify-between transition-colors cursor-pointer outline-none focus:ring-1 focus:ring-[#58a6ff] focus:bg-[#1f242c] ${
                  isChecked ? 'bg-[#238636]/15' : 'hover:bg-[#161b22]'
                }`}
              >
                <div className="flex items-center gap-4 overflow-hidden">
                  <input 
                    type="checkbox" 
                    checked={isChecked}
                    onChange={() => {}}
                    className="w-4 h-4 accent-[#238636] rounded cursor-pointer shrink-0"
                  />
                  <div className="overflow-hidden">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#8b949e] font-mono shrink-0">
                        {repo.owner} /
                      </span>
                      <span className="font-bold text-sm text-[#58a6ff] hover:underline truncate">
                        {repo.name}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#21262d] text-[#8b949e] border border-[#30363d] shrink-0 ml-1">
                        {repo.lang}
                      </span>
                    </div>
                    <p className="text-xs text-[#8b949e] mt-1 truncate">
                      {repo.desc}
                    </p>
                  </div>
                </div>

                <div className="text-[11px] text-[#8b949e] shrink-0 ml-4 hidden sm:block font-mono">
                  {repo.updated}
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-12 text-center text-[#8b949e] text-sm italic">
            '{searchTerm}' 검색 결과와 일치하는 Repository가 없습니다.
          </div>
        )}
      </div>

      {/* ★ 하단 이동 버튼 (선택 사항이 없으면 완벽 차단 및 비활성화 스타일 적용) */}
      <div className="flex justify-end gap-3 pt-4 border-t border-[#30363d]">
        <button 
          onClick={handleNextStep}
          disabled={isNoneSelected}
          className={`font-bold text-[14px] px-6 py-2 rounded-[6px] transition-all flex items-center gap-2 shadow-sm ${
            isNoneSelected 
              ? 'bg-[#21262d] text-[#8b949e] border border-[#30363d] cursor-not-allowed opacity-60' 
              : 'bg-[#238636] hover:bg-[#2ea043] text-white cursor-pointer'
          }`}
        >
          <span>{isNoneSelected ? 'Repository를 선택하세요 🔒' : '다음 단계로 ➔'}</span>
        </button>
      </div>
    </div>
  );
}