import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MyPage() {
  const navigate = useNavigate();
  
  // localStorage에서 이력 데이터를 불러와 리액트 State로 관리
  const [history, setHistory] = useState(() => {
    return JSON.parse(localStorage.getItem('my_reports') || '[]');
  });

  // 현재 체크(선택)된 아이템들의 ID를 담는 기억 장치
  const [selectedIds, setSelectedIds] = useState([]);

  // 개별 체크박스 선택/해제 함수
  const handleSelectItem = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((itemId) => itemId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // 전체 선택/해제 함수 (헤더 체크박스)
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = history.map((item) => item.id);
      setSelectedIds(allIds);
    } else {
      setSelectedIds([]);
    }
  };

  // 선택한 항목만 삭제하는 기능
  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    
    if (window.confirm(`선택한 ${selectedIds.length}개의 이력을 정말 삭제하시겠습니까?`)) {
      const updatedHistory = history.filter((item) => !selectedIds.includes(item.id));
      setHistory(updatedHistory); // 화면 즉시 갱신
      localStorage.setItem('my_reports', JSON.stringify(updatedHistory)); // 브라우저 저장소 갱신
      setSelectedIds([]); // 삭제 완료 후 체크박스 초기화
    }
  };

  // 모든 항목이 체크되었는지 확인
  const isAllSelected = history.length > 0 && selectedIds.length === history.length;

  return (
    <div className="w-full space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">마이페이지</h2>
          <p className="text-[13px] text-[#8b949e] mt-1">
            과거 AI 포트폴리오 진단 이력({history.length}건)을 목록 조회 및 관리합니다.
          </p>
        </div>
        
        {/* ★ 우측 상단 액션 버튼 영역: 이력 전체 초기화 버튼을 제거하고 선택 삭제 버튼만 남김 */}
        {selectedIds.length > 0 && (
          <button 
            onClick={handleDeleteSelected} 
            className="text-xs bg-[#f85149]/15 text-[#f85149] border border-[#f85149]/40 hover:bg-[#f85149]/30 px-3 py-1.5 rounded-[6px] font-bold transition-all flex items-center gap-1.5 shadow-sm animate-pulse"
          >
            <span>🗑️ 선택 삭제 ({selectedIds.length})</span>
          </button>
        )}
      </div>

      <div className="bg-[#161b22] border border-[#30363d] rounded-[6px] overflow-x-auto shadow-sm">
        <div className="min-w-[900px]">
          {/* 표 헤더 */}
          <div className="grid grid-cols-[48px_1fr_1fr_1fr_1.5fr_80px] p-4 bg-[#1f242c] border-b border-[#30363d] text-[13px] font-bold text-[#8b949e] items-center">
            <div className="flex justify-center">
              <input 
                type="checkbox" 
                checked={isAllSelected}
                onChange={handleSelectAll}
                className="w-4 h-4 accent-[#238636] rounded cursor-pointer"
                title="전체 선택/해제"
              />
            </div>
            <div>분석 완료 일시</div>
            <div>희망 직무 분야</div>
            <div>리포트 분석 목적</div>
            <div>대상 저장소 목록</div>
            <div className="text-right">액션</div>
          </div>

          {/* 표 본문 리스트 */}
          {history.length > 0 ? (
            history.map((item) => {
              const isChecked = selectedIds.includes(item.id);
              return (
                <div 
                  key={item.id} 
                  className={`grid grid-cols-[48px_1fr_1fr_1fr_1.5fr_80px] p-4 items-center border-t border-[#30363d] text-[13.5px] transition-colors ${
                    isChecked ? 'bg-[#238636]/15 font-medium' : 'hover:bg-[#1c2128]'
                  }`}
                >
                  <div className="flex justify-center">
                    <input 
                      type="checkbox" 
                      checked={isChecked}
                      onChange={() => handleSelectItem(item.id)}
                      className="w-4 h-4 accent-[#238636] rounded cursor-pointer"
                    />
                  </div>
                  <div className="text-[#f0f6fc] font-mono text-xs">{item.date}</div>
                  <div>
                    <span className="px-2 py-0.5 text-xs font-bold bg-[#238636]/20 text-[#2ea043] rounded border border-[#238636]/30">
                      {item.job}
                    </span>
                  </div>
                  <div className="text-blue-400 font-medium">{item.purpose}</div>
                  <div className="text-[#f0f6fc] font-bold truncate pr-4">📘 {item.repo}</div>
                  <div className="text-right">
                    <button 
                      onClick={() => navigate('/report')} 
                      className="text-[#58a6ff] font-bold hover:underline text-xs bg-[#0d1117] px-3 py-1.5 rounded border border-[#30363d] hover:border-[#58a6ff]/50 transition-all"
                    >
                      보기 ➔
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center text-[#8b949e] text-sm italic">
              아직 진행된 분석 이력이 없습니다. 새로운 분석을 시작해 보세요!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}