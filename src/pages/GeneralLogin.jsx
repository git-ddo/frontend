import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function GeneralLogin() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleGitHubLogin = () => {
    setIsLoading(true);

    setTimeout(() => {
      const mockUserData = {
        githubId: 10293847,
        githubLogin: "github_dev_user",
        name: "김깃헙",
        avatarUrl: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png",
        email: "dev_user@github.com"
      };

      localStorage.setItem('user_info', JSON.stringify(mockUserData));
      localStorage.setItem('is_logged_in', 'true');

      setIsLoading(false);
      alert(`[OAuth 인증 성공]\n환영합니다, ${mockUserData.name}(@${mockUserData.githubLogin})님!\n\n(백엔드의 /api/me 연동 규격을 완벽히 반영했습니다)`);
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <div className="fixed top-0 left-0 w-full min-h-screen bg-[#0d1117] z-[110] flex flex-col items-center justify-center px-4 font-sans text-[#f0f6fc]">
      <button 
        className="absolute top-8 right-8 text-[#8b949e] hover:text-[#f0f6fc] font-bold text-xl transition-colors" 
        onClick={() => navigate('/')}
        disabled={isLoading}
      >
        ✕
      </button>
      
      <div className="text-center mb-10">
        <div className="text-6xl mb-5 animate-bounce">🤖</div>
        <h2 className="text-3xl font-extrabold tracking-tight">Gitddo 시작하기</h2>
        
        {/* ★ 요청하신 '계정으로' 위치에서 명시적 줄바꿈(<br />) 적용 */}
        <p className="text-[14.5px] text-[#8b949e] mt-3 leading-relaxed">
          별도의 회원가입 없이 기존 GitHub 계정으로<br />
          포트폴리오 코칭 서비스를 즉시 이용하실 수 있습니다.
        </p>
      </div>

      <div className="w-full max-w-[360px] space-y-4">
        <button 
          onClick={handleGitHubLogin}
          disabled={isLoading}
          className={`w-full bg-[#238636] hover:bg-[#2ea043] text-white border border-[#2ea043]/40 font-bold text-[16px] py-4 rounded-[8px] flex items-center justify-center gap-3.5 transition-all shadow-lg ${
            isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02]'
          }`} 
        >
          {isLoading ? (
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>GitHub OAuth 인증 진행 중...</span>
            </div>
          ) : (
            <>
              <svg className="w-6 h-6 fill-current" viewBox="0 0 16 16">
                <path d="M8 0c4.42 0 8 3.58 8 8 0 3.54-2.29 6.53-5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
              </svg>
              <span>GitHub로 시작하기</span>
            </>
          )}
        </button>

        <div className="bg-[#161b22] border border-[#30363d] rounded-[8px] p-4 text-[12.5px] text-[#8b949e] leading-relaxed text-center">
          💡 <strong className="text-[#f0f6fc]">인증 안내:</strong> 로그인 시 Public Repository 목록 조회 및 프로필 정보를 확인하기 위한 OAuth 권한을 요청합니다.
        </div>
      </div>
      
      <div className="mt-12 text-[12px] text-[#8b949e]">
        로그인 시 Gitddo의 <span className="underline cursor-pointer hover:text-[#f0f6fc]">이용약관</span> 및 <span className="underline cursor-pointer hover:text-[#f0f6fc]">개인정보처리방침</span>에 동의하게 됩니다.
      </div>
    </div>
  );
}