import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  
  const [userInfo, setUserInfo] = useState({ name: '사용자 이름', githubLogin: 'github_user_id' });

  // 로컬 스토리지에서 유저 정보 불러오기
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user_info') || '{"name": "사용자 이름", "githubLogin": "github_user_id"}');
    setUserInfo(storedUser);
  }, []);

  // ★ 새로운 정책에 맞춘 가상의 포트폴리오 목록 데이터 (작성 중, 분석 중, 평가 완료 상태 반영)
  const mockPortfolios = [
    { 
      id: 1, 
      title: '2026년 하반기 네카라쿠배 백엔드 지원용', 
      repoCount: 3, 
      status: 'DONE', 
      lastModified: '2026-08-09' 
    },
    { 
      id: 2, 
      title: '토스뱅크 서버 개발자 직무 포트폴리오', 
      repoCount: 2, 
      status: 'ANALYZING', 
      lastModified: '오늘' 
    },
    { 
      id: 3, 
      title: '제목 없는 포트폴리오', 
      repoCount: 0, // 저장소가 0개인 초안 허용
      status: 'DRAFT', 
      lastModified: '오늘' 
    }
  ];

  // 상태별 배지 렌더링 함수
  const renderStatusBadge = (status) => {
    switch(status) {
      case 'DONE':
        return <span className="text-[11px] font-bold text-[#2ea043] bg-[#238636]/15 border border-[#238636]/30 px-2 py-0.5 rounded">평가 완료</span>;
      case 'ANALYZING':
        return <span className="text-[11px] font-bold text-[#58a6ff] bg-[#388bfd]/15 border border-[#388bfd]/30 px-2 py-0.5 rounded flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#58a6ff] animate-ping"></span>분석 중</span>;
      case 'DRAFT':
        return <span className="text-[11px] font-bold text-[#d29922] bg-[#bb8009]/15 border border-[#bb8009]/30 px-2 py-0.5 rounded">작성 중 (초안)</span>;
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-[1100px] mx-auto pt-8 px-6 flex flex-col md:flex-row gap-8 items-start">
      
      {/* =======================================
          좌측 영역: 사용자 프로필 명함 카드
      ======================================= */}
      <div className="w-full md:w-[280px] shrink-0 bg-[#161b22] border border-[#30363d] rounded-[8px] p-8 flex flex-col items-center shadow-sm">
        <div className="w-24 h-24 rounded-full bg-[#30363d] flex items-center justify-center text-[36px] font-bold text-white mb-5 shadow-inner">
          {userInfo.name ? userInfo.name.charAt(0) : 'U'}
        </div>
        <h2 className="text-[20px] font-bold text-[#f0f6fc] tracking-tight">{userInfo.name}</h2>
        <p className="text-[14px] text-[#8b949e] mt-1 mb-6">@{userInfo.githubLogin}</p>
        
        <div className="w-full border-t border-[#30363d] pt-5 space-y-3 text-[13px] text-[#8b949e]">
          <div className="flex items-center gap-3">
            <span className="text-lg">🏢</span> OO University
          </div>
          <div className="flex items-center gap-3">
            <span className="text-lg">⚡</span> Full-stack Developer
          </div>
        </div>
      </div>

      {/* =======================================
          우측 영역: 포트폴리오 목록 및 생성
      ======================================= */}
      <div className="flex-1 w-full space-y-6">
        <h2 className="text-[22px] font-bold text-[#f0f6fc] tracking-tight mb-4">
          내 포트폴리오
        </h2>

        {/* 1. 새 포트폴리오 만들기 버튼 (저장소 0개 초안 생성) */}
        <div 
          onClick={() => navigate('/step1')}
          className="w-full border-2 border-dashed border-[#30363d] rounded-[8px] py-8 flex flex-col items-center justify-center gap-3 bg-[#0d1117] hover:bg-[#161b22] hover:border-[#8b949e] transition-all cursor-pointer group shadow-sm"
        >
          <span className="text-[#8b949e] text-xl group-hover:scale-110 transition-transform duration-200">
            +
          </span>
          <button className="bg-[#238636] text-white font-bold text-[14px] px-5 py-2.5 rounded-[6px] shadow-sm pointer-events-none">
            새 포트폴리오 만들기
          </button>
          <p className="text-[12px] text-[#8b949e] mt-1">
            저장소가 0개인 빈 초안부터 시작할 수 있습니다.
          </p>
        </div>

        {/* 2. 포트폴리오 리스트 */}
        <div className="pt-4">
          <div className="flex justify-between items-end mb-4 border-b border-[#30363d] pb-2">
            <h3 className="text-[14px] font-bold text-[#f0f6fc]">최근 작업한 포트폴리오</h3>
            <span className="text-[12px] text-[#8b949e] font-mono">총 {mockPortfolios.length}개</span>
          </div>

          <div className="space-y-3">
            {mockPortfolios.map((pf) => (
              <div 
                key={pf.id}
                className="bg-[#161b22] border border-[#30363d] rounded-[8px] p-5 hover:border-[#8b949e] transition-colors cursor-pointer shadow-sm group flex justify-between items-center"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    {renderStatusBadge(pf.status)}
                    <h4 className="text-[16px] font-bold text-[#f0f6fc] group-hover:text-[#58a6ff] transition-colors">
                      {pf.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-3 text-[12.5px] text-[#8b949e]">
                    <span className="flex items-center gap-1.5">
                      <span className="text-[#58a6ff]">📦</span> 
                      {pf.repoCount === 0 ? '저장소 추가 안 됨' : `저장소 ${pf.repoCount}개`}
                    </span>
                    <span>•</span>
                    <span>최근 수정일: {pf.lastModified}</span>
                  </div>
                </div>
                
                <div className="shrink-0 pl-4">
                  <span className="text-[13px] font-bold text-[#58a6ff] opacity-0 group-hover:opacity-100 transition-opacity">
                    {pf.status === 'DONE' ? '결과 보기 ➔' : '이어서 편집 ➔'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}