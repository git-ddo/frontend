import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="fixed top-0 left-0 w-full min-h-screen bg-[#0d1117] z-[100] flex flex-col justify-between text-[#f0f6fc]">
      <header className="w-full h-[64px] bg-[#161b22] border-b border-[#30363d] flex items-center justify-between px-8">
        <div className="text-[18px] font-bold">🤖 Gitddo</div>
        {/* 수정된 부분: 로그인 화면으로 이동 */}
        <button 
          className="text-[14px] text-[#8b949e] hover:text-[#f0f6fc] font-semibold" 
          onClick={() => navigate('/login')}
        >
          로그인
        </button>
      </header>
      
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-[42px] md:text-[52px] font-extrabold tracking-tight mb-5">내 GitHub가 이력서가 된다면?</h1>
        <p className="text-[18px] md:text-[22px] font-medium text-[#8b949e] max-w-[800px] mx-auto">AI 기술 면접관이 제안하는 1:1 맞춤 포트폴리오 코칭 리포트</p>
        {/* 수정된 부분: 로그인 화면으로 이동 */}
        <button 
          className="mt-12 bg-[#238636] hover:bg-[#2ea043] text-white font-bold text-[16px] px-8 py-4 rounded-[6px]"
          onClick={() => navigate('/login')}
        >
          서비스 시작하기
        </button>
      </div>

      <div className="w-full max-w-[980px] mx-auto bg-[#161b22] border border-[#30363d] rounded-[6px] py-6 px-8 flex justify-between items-center mb-12 shadow-2xl">
        <div className="flex items-center gap-4 w-1/3 justify-center"><span className="text-3xl bg-[#0d1117] p-2.5 rounded border border-[#30363d]">📦</span><div><h4 className="font-bold text-[14px]">Step 1. Repo 선택</h4></div></div>
        <div className="text-[#30363d] font-bold text-xl">➔</div>
        <div className="flex items-center gap-4 w-1/3 justify-center"><span className="text-3xl bg-[#0d1117] p-2.5 rounded border border-[#30363d]">✏️</span><div><h4 className="font-bold text-[14px]">Step 2. 역할 입력</h4></div></div>
        <div className="text-[#30363d] font-bold text-xl">➔</div>
        <div className="flex items-center gap-4 w-1/3 justify-center"><span className="text-3xl bg-[#0d1117] p-2.5 rounded border border-[#30363d]">📑</span><div><h4 className="font-bold text-[14px]">Step 3. AI 리포트</h4></div></div>
      </div>
    </div>
  );
}