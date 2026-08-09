import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  
  const [userInfo, setUserInfo] = useState({ name: '김깃헙', githubLogin: 'github_dev_user' });
  const [isSyncing, setIsSyncing] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user_info') || '{"name": "김깃헙", "githubLogin": "github_dev_user"}');
    setUserInfo(storedUser);
  }, []);

  const mockPortfolios = [
    { 
      id: 1, 
      title: '2026년 하반기 네카라쿠배 백엔드 지원용', 
      repoCount: 3, 
      repos: ['git-ddo/backend', 'order-service', 'user-service'],
      job: 'BACKEND', level: 'ENTRY',
      status: 'DONE', 
      score: 'A (89점)',
      lastModified: '2025-06-09 14:32' 
    },
    { 
      id: 2, 
      title: '토스뱅크 서버 개발자 직무 포트폴리오', 
      repoCount: 2, 
      repos: ['tosbank-core', 'transaction-service'],
      job: 'BACKEND', level: 'ENTRY',
      status: 'ANALYZING', 
      progress: 65,
      lastModified: '2025-06-09 10:18' 
    },
    { 
      id: 3, 
      title: '제목 없는 포트폴리오', 
      repoCount: 0, 
      repos: [],
      job: 'BACKEND', level: 'ENTRY',
      status: 'DRAFT', 
      progress: 30,
      lastModified: '2025-06-08 21:07' 
    }
  ];

  const handleSync = () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert('✅ GitHub 저장소 동기화가 완료되었습니다!\n최신 레포지토리 목록을 불러왔습니다.');
    }, 1500);
  };

  const handleToggleStep = (stepId) => {
    if (checkedSteps.includes(stepId)) {
      setCheckedSteps(checkedSteps.filter(id => id !== stepId));
    } else {
      setCheckedSteps([...checkedSteps, stepId]);
    }
  };

  const handleActionClick = (status) => {
    if (status === 'DONE') {
      navigate('/mypage'); 
    } else if (status === 'ANALYZING') {
      alert('⏳ 현재 AI가 포트폴리오를 분석하고 있습니다.\n분석이 완료되면 알림을 보내드릴게요!');
    } else {
      navigate('/step1');
    }
  };

  return (
    <div className="w-full max-w-[1650px] mx-auto px-6 lg:px-10 pt-8 pb-16 flex flex-col lg:flex-row gap-8 lg:gap-10 items-start bg-[#0d1117] min-h-screen text-[#f0f6fc] font-sans">
      
      {/* =======================================
          좌측 사이드바 영역
      ======================================= */}
      <div className="w-full lg:w-[280px] xl:w-[310px] shrink-0 flex flex-col gap-6">
        <div className="bg-[#161b22] border border-[#30363d] rounded-[12px] overflow-hidden shadow-sm">
          <div className="p-6 flex flex-col items-center border-b border-[#30363d]">
            <div className="w-20 h-20 rounded-full bg-[#30363d] flex items-center justify-center text-[32px] font-bold text-white mb-4 shadow-inner">
              {userInfo.name ? userInfo.name.charAt(0) : 'U'}
            </div>
            <h2 className="text-[18px] font-bold tracking-tight">{userInfo.name}</h2>
            <p className="text-[13px] text-[#8b949e] mt-1 mb-5">@{userInfo.githubLogin}</p>
            
            <div className="w-full space-y-2.5 text-[13px] text-[#8b949e]">
              <div className="flex items-center gap-3"><span className="w-4 text-center">🏢</span> OO University</div>
              <div className="flex items-center gap-3"><span className="w-4 text-center">💻</span> Full-stack Developer</div>
              <div className="flex items-center gap-3">
                <span className="w-4 text-center">🐙</span> 
                <span className="flex items-center gap-1.5">GitHub 연동됨 <span className="w-2 h-2 rounded-full bg-[#2ea043]"></span></span>
              </div>
            </div>
          </div>

          <div className="p-6 border-b border-[#30363d]">
            <h3 className="text-[13px] font-bold text-[#8b949e] mb-4">기여 요약</h3>
            <ul className="space-y-4 text-[13px] font-semibold">
              <li className="flex justify-between items-center">
                <span className="flex items-center gap-2.5"><span className="text-[#2ea043]">🗂️</span> 연동 저장소</span><span>12</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="flex items-center gap-2.5"><span className="text-[#58a6ff]">✨</span> 코칭 포트폴리오</span><span>4</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="flex items-center gap-2.5"><span className="text-[#8957e5]">🎯</span> 평가 완료</span><span>2</span>
              </li>
            </ul>
          </div>

          <div className="p-6">
            <h3 className="text-[13px] font-bold text-[#8b949e] mb-2">빠른 메뉴</h3>
            <ul className="space-y-1">
              <li onClick={handleSync} className={`flex items-center justify-between p-2 rounded-[6px] cursor-pointer transition-colors group ${isSyncing ? 'bg-[#21262d] pointer-events-none' : 'hover:bg-[#21262d]'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full bg-[#21262d] border border-[#30363d] flex items-center justify-center transition-colors ${isSyncing ? 'text-[#2ea043]' : 'text-[#2ea043] group-hover:bg-[#2ea043] group-hover:text-white'}`}>
                    <span className={isSyncing ? 'animate-spin' : ''}>🔄</span>
                  </div>
                  <div>
                    <div className="text-[13px] font-bold">{isSyncing ? '동기화 진행 중...' : '저장소 동기화'}</div>
                    <div className="text-[11px] text-[#8b949e]">GitHub 저장소 정보 최신화</div>
                  </div>
                </div>
                <span className="text-[#8b949e]">›</span>
              </li>
              <li onClick={() => navigate('/step1')} className="flex items-center justify-between p-2 hover:bg-[#21262d] rounded-[6px] cursor-pointer transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#21262d] border border-[#30363d] flex items-center justify-center text-[#2ea043] group-hover:bg-[#2ea043] group-hover:text-white transition-colors">+</div>
                  <div>
                    <div className="text-[13px] font-bold">새 포트폴리오</div>
                    <div className="text-[11px] text-[#8b949e]">새 코칭 포트폴리오 만들기</div>
                  </div>
                </div>
                <span className="text-[#8b949e]">›</span>
              </li>
              <li onClick={() => navigate('/mypage')} className="flex items-center justify-between p-2 hover:bg-[#21262d] rounded-[6px] cursor-pointer transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#21262d] border border-[#30363d] flex items-center justify-center text-[#58a6ff] group-hover:bg-[#58a6ff] group-hover:text-white transition-colors">📊</div>
                  <div>
                    <div className="text-[13px] font-bold">평가 결과 보기</div>
                    <div className="text-[11px] text-[#8b949e]">완료된 평가 결과 확인</div>
                  </div>
                </div>
                <span className="text-[#8b949e]">›</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* =======================================
          우측 메인 영역
      ======================================= */}
      <div className="flex-1 w-full min-w-0 space-y-8">
        
        <div>
          <h1 className="text-[24px] md:text-[26px] font-extrabold tracking-tight">안녕하세요, {userInfo.name}님</h1>
          <p className="text-[14px] text-[#8b949e] mt-1 break-keep">증거 기반의 포트폴리오로 당신의 개발 역량을 증명하세요.</p>
        </div>

        {/* 1. 히어로 배너 */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-[12px] p-6 lg:p-8 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-8 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start sm:items-center min-w-0">
            <div onClick={() => navigate('/step1')} className="w-16 h-16 rounded-[12px] border-2 border-dashed border-[#8b949e] flex items-center justify-center text-[#8b949e] text-2xl hover:text-white hover:border-[#f0f6fc] hover:bg-[#21262d] transition-all cursor-pointer shrink-0">
              +
            </div>
            <div className="min-w-0">
              <h2 className="text-[18px] lg:text-[19px] font-bold mb-2 break-keep">새 코칭 포트폴리오를 시작해 보세요</h2>
              <p className="text-[13px] text-[#8b949e] mb-4 leading-relaxed break-keep">
                GitHub 저장소를 기반으로 역할·기여를 작성하고, <br />AI 코칭을 통해 완성도 높은 포트폴리오를 만들 수 있어요.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button onClick={() => navigate('/step1')} className="bg-[#238636] hover:bg-[#2ea043] text-white font-bold text-[13px] px-5 py-2.5 rounded-[6px] transition-colors shadow-sm whitespace-nowrap">
                  포트폴리오 만들기
                </button>
                <button onClick={() => alert('사용 방법 가이드 페이지로 이동합니다.')} className="text-[13px] font-medium text-[#8b949e] hover:text-[#f0f6fc] hover:underline transition-colors whitespace-nowrap">
                  사용 방법 보기 ›
                </button>
              </div>
            </div>
          </div>
          
          <div className="hidden xl:flex items-center gap-4 text-[13px] font-bold text-[#8b949e] shrink-0">
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full border-2 border-[#30363d] flex items-center justify-center">1</div><span>저장소 선택</span>
            </div>
            <div className="w-12 border-t-2 border-dashed border-[#30363d] -mt-6"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full border-2 border-[#30363d] flex items-center justify-center">2</div><span>역할·기여 작성</span>
            </div>
            <div className="w-12 border-t-2 border-dashed border-[#30363d] -mt-6"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full border-2 border-[#30363d] flex items-center justify-center">3</div><span>AI 코칭</span>
            </div>
          </div>
        </div>

        {/* ★ 상태 요약 4종 카드 (모든 카드의 하단 설명 문장 시작점을 숫자 라인과 동일하게 왼쪽 정렬로 깔끔하게 통일) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          
          <div className="bg-[#161b22] border border-[#30363d] rounded-[12px] px-6 py-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#8b949e] whitespace-nowrap">연동 저장소</span>
              <div className="w-10 h-10 rounded-full bg-[#21262d] flex items-center justify-center text-[#8957e5] text-lg shrink-0">📖</div>
            </div>
            <div className="mt-3">
              <div className="text-[28px] font-extrabold leading-none text-[#f0f6fc]">12</div>
              <div className="text-[11.5px] text-[#8b949e] mt-2 text-left whitespace-nowrap">최근 동기화: 1시간 전</div>
            </div>
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-[12px] px-6 py-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#8b949e] whitespace-nowrap">작성 중</span>
              <div className="w-10 h-10 rounded-full bg-[#21262d] flex items-center justify-center text-[#d29922] text-lg shrink-0">✏️</div>
            </div>
            <div className="mt-3">
              <div className="text-[28px] font-extrabold leading-none text-[#f0f6fc]">1</div>
              <div className="text-[11.5px] text-[#8b949e] mt-2 text-left whitespace-nowrap">이어서 작성할 포트폴리오</div>
            </div>
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-[12px] px-6 py-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#8b949e] whitespace-nowrap">분석 중</span>
              <div className="w-10 h-10 rounded-full bg-[#21262d] flex items-center justify-center text-[#58a6ff] text-lg shrink-0">🔄</div>
            </div>
            <div className="mt-3">
              <div className="text-[28px] font-extrabold leading-none text-[#f0f6fc]">1</div>
              <div className="text-[11.5px] text-[#8b949e] mt-2 text-left whitespace-nowrap">AI 분석이 진행 중이에요</div>
            </div>
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-[12px] px-6 py-5 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#8b949e] whitespace-nowrap">평가 완료</span>
              <div className="w-10 h-10 rounded-full bg-[#21262d] flex items-center justify-center text-[#2ea043] text-lg shrink-0">✅</div>
            </div>
            <div className="mt-3">
              <div className="text-[28px] font-extrabold leading-none text-[#f0f6fc]">2</div>
              <div className="text-[11.5px] text-[#8b949e] mt-2 text-left whitespace-nowrap">평가 결과 확인 가능</div>
            </div>
          </div>

        </div>

        {/* 3. 최근 포트폴리오 리스트 */}
        <div className="pt-2">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[16px] font-bold text-[#f0f6fc]">최근 포트폴리오</h3>
            <button onClick={() => navigate('/mypage')} className="text-[13px] text-[#58a6ff] hover:underline flex items-center gap-1">전체 보기 ›</button>
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-[12px] divide-y divide-[#30363d] shadow-sm">
            {mockPortfolios.map((pf) => (
              <div key={pf.id} className="p-6 lg:p-7 flex flex-col xl:flex-row xl:items-center justify-between gap-6 hover:bg-[#1f242c] transition-colors group">
                
                <div className="flex-1 flex flex-col sm:flex-row items-start gap-4 min-w-0">
                  <div className="mt-1 shrink-0">
                    {pf.status === 'DONE' && <span className="text-[11.5px] font-bold text-[#2ea043] bg-[#2ea043]/10 border border-[#2ea043]/30 px-2.5 py-1 rounded-[4px] whitespace-nowrap">평가 완료</span>}
                    {pf.status === 'ANALYZING' && <span className="text-[11.5px] font-bold text-[#58a6ff] bg-[#58a6ff]/10 border border-[#58a6ff]/30 px-2.5 py-1 rounded-[4px] whitespace-nowrap">분석 중</span>}
                    {pf.status === 'DRAFT' && <span className="text-[11.5px] font-bold text-[#d29922] bg-[#d29922]/10 border border-[#d29922]/30 px-2.5 py-1 rounded-[4px] whitespace-nowrap">작성 중</span>}
                  </div>
                  
                  <div className="space-y-2.5 w-full min-w-0">
                    <h4 onClick={() => handleActionClick(pf.status)} className="text-[16px] font-bold text-[#f0f6fc] group-hover:text-[#58a6ff] transition-colors cursor-pointer break-keep truncate">
                      {pf.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[#8b949e]">
                      <span>저장소 {pf.repoCount}개</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{pf.job}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{pf.level}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>업데이트 {pf.lastModified}</span>
                    </div>
                    {pf.repos.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {pf.repos.map((repo, idx) => (
                          <span key={idx} className="bg-[#21262d] border border-[#30363d] text-[12px] px-3 py-1 rounded-full flex items-center gap-1.5 text-[#c9d1d9] whitespace-nowrap">
                            <svg className="w-3.5 h-3.5 fill-current opacity-70 shrink-0" viewBox="0 0 16 16"><path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"></path></svg>
                            {repo}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between sm:justify-start xl:justify-end gap-6 lg:gap-10 shrink-0">
                  <div className="w-[120px] lg:w-[140px]">
                    {pf.status === 'DONE' && (
                      <div>
                        <div className="text-[13px] text-[#8b949e] mb-1">종합 평가</div>
                        <div className="text-[18px] font-extrabold text-[#2ea043]">{pf.score}</div>
                      </div>
                    )}
                    {(pf.status === 'ANALYZING' || pf.status === 'DRAFT') && (
                      <div>
                        <div className="flex justify-between text-[13px] mb-2 font-bold">
                          <span className="text-[#8b949e]">{pf.status === 'ANALYZING' ? 'AI 분석 진행률' : '작성 진행률'}</span>
                          <span className={pf.status === 'ANALYZING' ? 'text-[#58a6ff]' : 'text-[#d29922]'}>{pf.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-[#21262d] rounded-full overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-500 ${pf.status === 'ANALYZING' ? 'bg-[#58a6ff]' : 'bg-[#d29922]'}`} style={{ width: `${pf.progress}%` }}></div>
                        </div>
                      </div>
                    )}
                  </div>

                  <button onClick={() => handleActionClick(pf.status)} className="bg-[#21262d] border border-[#30363d] hover:bg-[#30363d] hover:text-white text-[#c9d1d9] font-bold text-[13px] px-5 py-2.5 rounded-[6px] transition-colors shrink-0 whitespace-nowrap">
                    {pf.status === 'DONE' ? '결과 보기 ›' : pf.status === 'ANALYZING' ? '진행 상황 ›' : '이어서 작성 ›'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. 하단 활동 내역 및 추천 단계 */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8 pt-2">
          
          <div className="bg-[#161b22] border border-[#30363d] rounded-[12px] p-6 lg:p-7 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[16px] font-bold text-[#f0f6fc]">최근 활동</h3>
              <button onClick={() => alert('전체 활동 내역을 불러옵니다.')} className="text-[13px] text-[#58a6ff] hover:underline flex items-center gap-1">전체 보기 ›</button>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-0.5 text-[#2ea043] text-lg shrink-0">🔄</div>
                <div className="flex-1 border-b border-[#30363d] pb-4">
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-[14px] font-bold text-[#f0f6fc] break-keep">저장소 동기화 완료</span>
                    <span className="text-[12px] text-[#8b949e] shrink-0">1시간 전</span>
                  </div>
                  <p className="text-[13px] text-[#8b949e] mt-1 break-keep">git-ddo/backend 저장소가 동기화되었습니다.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-0.5 text-[#58a6ff] text-lg shrink-0">✏️</div>
                <div className="flex-1 border-b border-[#30363d] pb-4">
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-[14px] font-bold text-[#f0f6fc] break-keep">포트폴리오 업데이트</span>
                    <span className="text-[12px] text-[#8b949e] shrink-0">3시간 전</span>
                  </div>
                  <p className="text-[13px] text-[#8b949e] mt-1 break-keep">"2026년 하반기 네카라쿠배 백엔드 지원용" 포트폴리오를 수정했어요.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-0.5 text-[#8957e5] text-lg shrink-0">📊</div>
                <div className="flex-1">
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-[14px] font-bold text-[#f0f6fc] break-keep">AI 분석 완료</span>
                    <span className="text-[12px] text-[#8b949e] shrink-0">어제 16:42</span>
                  </div>
                  <p className="text-[13px] text-[#8b949e] mt-1 break-keep">"토스뱅크 서버 개발자 직무 포트폴리오" 분석이 완료되었습니다.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-[12px] p-6 lg:p-7 shadow-sm">
            <h3 className="text-[16px] font-bold text-[#f0f6fc] mb-6">추천 다음 단계</h3>
            <div className="space-y-4">
              <div onClick={() => handleToggleStep(1)} className={`flex items-start gap-4 p-4 lg:p-5 rounded-[8px] border transition-colors cursor-pointer group ${checkedSteps.includes(1) ? 'bg-[#238636]/10 border-[#238636]/50' : 'bg-[#0d1117] border-[#30363d] hover:border-[#8b949e]'}`}>
                <input type="checkbox" checked={checkedSteps.includes(1)} readOnly className="mt-1 w-4 h-4 accent-[#238636] cursor-pointer shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className={`text-[14px] font-bold transition-colors flex justify-between gap-2 ${checkedSteps.includes(1) ? 'text-[#2ea043]' : 'text-[#f0f6fc] group-hover:text-[#58a6ff]'}`}>
                    <span className={`break-keep truncate ${checkedSteps.includes(1) ? 'line-through opacity-70' : ''}`}>기여 상세 내용 추가</span>
                    <span className="text-[#8b949e] font-normal shrink-0">›</span>
                  </div>
                  <p className={`text-[13px] mt-1 break-keep ${checkedSteps.includes(1) ? 'text-[#8b949e]/60' : 'text-[#8b949e]'}`}>각 저장소에서 담당한 역할과 구체적인 기여를 작성해 보세요.</p>
                </div>
              </div>

              <div onClick={() => handleToggleStep(2)} className={`flex items-start gap-4 p-4 lg:p-5 rounded-[8px] border transition-colors cursor-pointer group ${checkedSteps.includes(2) ? 'bg-[#238636]/10 border-[#238636]/50' : 'bg-[#0d1117] border-[#30363d] hover:border-[#8b949e]'}`}>
                <input type="checkbox" checked={checkedSteps.includes(2)} readOnly className="mt-1 w-4 h-4 accent-[#238636] cursor-pointer shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className={`text-[14px] font-bold transition-colors flex justify-between gap-2 ${checkedSteps.includes(2) ? 'text-[#2ea043]' : 'text-[#f0f6fc] group-hover:text-[#58a6ff]'}`}>
                    <span className={`break-keep truncate ${checkedSteps.includes(2) ? 'line-through opacity-70' : ''}`}>README 실행 가이드 보완</span>
                    <span className="text-[#8b949e] font-normal shrink-0">›</span>
                  </div>
                  <p className={`text-[13px] mt-1 break-keep ${checkedSteps.includes(2) ? 'text-[#8b949e]/60' : 'text-[#8b949e]'}`}>프로젝트 실행 방법과 주요 기능을 README에 정리해 보세요.</p>
                </div>
              </div>

              <div onClick={() => { handleToggleStep(3); if(!checkedSteps.includes(3)) navigate('/step1'); }} className={`flex items-start gap-4 p-4 lg:p-5 rounded-[8px] border transition-colors cursor-pointer group ${checkedSteps.includes(3) ? 'bg-[#238636]/10 border-[#238636]/50' : 'bg-[#0d1117] border-[#30363d] hover:border-[#8b949e]'}`}>
                <input type="checkbox" checked={checkedSteps.includes(3)} readOnly className="mt-1 w-4 h-4 accent-[#238636] cursor-pointer shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className={`text-[14px] font-bold transition-colors flex justify-between gap-2 ${checkedSteps.includes(3) ? 'text-[#2ea043]' : 'text-[#f0f6fc] group-hover:text-[#58a6ff]'}`}>
                    <span className={`break-keep truncate ${checkedSteps.includes(3) ? 'line-through opacity-70' : ''}`}>AI 코칭 시작하기</span>
                    <span className="text-[#8b949e] font-normal shrink-0">›</span>
                  </div>
                  <p className={`text-[13px] mt-1 break-keep ${checkedSteps.includes(3) ? 'text-[#8b949e]/60' : 'text-[#8b949e]'}`}>AI 코칭을 통해 포트폴리오의 완성도를 높여보세요.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}