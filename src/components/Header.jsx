import { useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  if (['/', '/login', '/loading'].includes(location.pathname)) {
    return null;
  }

  const userInfo = JSON.parse(localStorage.getItem('user_info') || '{"name": "사용자", "githubLogin": "github_id"}');

  const handleLogout = () => {
    if (window.confirm('로그아웃 하시겠습니까? (세션 인증 정보가 파기됩니다)')) {
      localStorage.removeItem('is_logged_in');
      localStorage.removeItem('user_info');
      navigate('/');
    }
  };

  return (
    <header className="w-full h-[64px] bg-[#161b22] border-b border-[#30363d] flex items-center justify-between px-8 fixed top-0 left-0 z-50 shadow-md">
      <div className="flex items-center gap-8">
        {/* ★ 프로젝트 이름 Gitddo로 변경 */}
        <div 
          className="text-[18px] font-bold text-[#f0f6fc] cursor-pointer hover:opacity-80 transition-opacity" 
          onClick={() => navigate('/dashboard')}
        >
          🤖 Gitddo
        </div>
        <nav className="flex gap-2 h-[64px]">
          <button 
            className={`px-4 h-full text-[14px] font-semibold border-b-2 transition-all ${location.pathname === '/dashboard' ? 'border-[#238636] text-[#f0f6fc]' : 'border-transparent text-[#8b949e] hover:text-[#f0f6fc]'}`}
            onClick={() => navigate('/dashboard')}
          >
            대시보드
          </button>
          <button 
            className={`px-4 h-full text-[14px] font-semibold border-b-2 transition-all ${location.pathname === '/mypage' ? 'border-[#238636] text-[#f0f6fc]' : 'border-transparent text-[#8b949e] hover:text-[#f0f6fc]'}`}
            onClick={() => navigate('/mypage')}
          >
            마이페이지
          </button>
        </nav>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#238636] border border-[#30363d] flex items-center justify-center text-xs font-bold text-white shadow-inner">
            {userInfo.name ? userInfo.name.charAt(0) : 'U'}
          </div>
          <span className="text-[13.5px] font-semibold text-[#f0f6fc] hidden md:inline">
            {userInfo.name} (@{userInfo.githubLogin})
          </span>
        </div>
        
        <div className="h-4 w-[1px] bg-[#30363d]"></div>

        <button 
          onClick={handleLogout}
          className="text-[12.5px] font-medium text-[#8b949e] hover:text-[#f85149] px-2.5 py-1 rounded border border-transparent hover:border-[#f85149]/30 hover:bg-[#f85149]/10 transition-all flex items-center gap-1"
          title="로그아웃"
        >
          <span>로그아웃</span>
        </button>
      </div>
    </header>
  );
}