import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Step2_AnalysisSetup() {
  const navigate = useNavigate();
  
  const [selectedRole, setSelectedRole] = useState('BACKEND');
  const [selectedPurpose, setSelectedPurpose] = useState('TECH_INTERVIEW');

  // 백엔드 evaluationAreas Enum 매핑
  const jobRoles = [
    { id: 'BACKEND', label: '백엔드' },
    { id: 'FRONTEND', label: '프론트엔드 (웹)' },
    { id: 'IOS', label: 'iOS', area: 'FRONTEND' },
    { id: 'ANDROID', label: 'Android', area: 'FRONTEND' },
    { id: 'AI_ML', label: 'AI / ML' },
    { id: 'CLOUD_INFRA', label: '클라우드 / 인프라', area: 'DEVOPS' },
    { id: 'DEVOPS', label: 'DevOps' },
    { id: 'EMBEDDED', label: '임베디드', area: 'OTHER' },
    { id: 'DATA', label: '데이터', area: 'OTHER' }
  ];

  // 백엔드 evaluationPurpose Enum 매핑
  const purposes = [
    { id: 'PORTFOLIO_REVIEW', label: 'GitHub 상태 진단' },
    { id: 'CAREER_REVIEW', label: '포트폴리오 정리' },
    { id: 'TECH_INTERVIEW', label: '기술 면접 실전 대비' }
  ];

  const handleNextStep = () => {
    // 선택된 직무를 백엔드 Enum 규격으로 변환
    const selectedTarget = jobRoles.find(r => r.id === selectedRole);
    const primaryArea = selectedTarget?.area || selectedRole;

    // 백엔드 제약: BACKEND 분야가 배열에 없으면 400 에러 발생하므로 기본 포함
    const evaluationAreas = primaryArea === 'BACKEND' 
      ? ['BACKEND'] 
      : [primaryArea, 'BACKEND'];

    localStorage.setItem('temp_setup_data', JSON.stringify({
      targetLevel: 'JUNIOR',
      evaluationAreas: evaluationAreas,
      evaluationPurpose: selectedPurpose
    }));

    navigate('/step3');
  };

  return (
    <div className="w-full space-y-8">
      <div className="flex items-center justify-center gap-12 border-b border-[#30363d] pb-4">
        <span onClick={() => navigate('/step1')} className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-white transition-colors">1. Repo 선택</span>
        <span className="text-[14px] font-bold text-[#2ea043] border-b-2 border-[#238636] pb-3">2. 분석 설정</span>
        <span onClick={() => navigate('/step3')} className="text-[14px] font-medium text-[#8b949e] pb-3 cursor-pointer hover:text-white transition-colors">3. 역할 입력</span>
      </div>

      <div>
        <h3 className="text-xl font-bold text-[#f0f6fc]">어떤 기준과 목적에 맞추어 리포트를 생성할까요?</h3>
      </div>

      <div className="space-y-8">
        <div className="space-y-3">
          <label className="block text-[14px] font-bold text-[#8b949e]">1. 희망 직무 분야 선택</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {jobRoles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`p-4 rounded-[6px] border text-[14px] font-medium transition-all duration-200 ${
                  selectedRole === role.id
                    ? 'bg-[#238636]/10 border-[#2ea043] text-[#f0f6fc] shadow-[0_0_0_1px_#2ea043]'
                    : 'bg-[#161b22] border-[#30363d] text-[#8b949e] hover:border-[#8b949e] hover:text-[#f0f6fc]'
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-[14px] font-bold text-[#8b949e]">2. 리포트 생성 목적 선택</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {purposes.map((purpose) => (
              <button
                key={purpose.id}
                onClick={() => setSelectedPurpose(purpose.id)}
                className={`p-4 rounded-[6px] border text-[14px] font-medium transition-all duration-200 ${
                  selectedPurpose === purpose.id
                    ? 'bg-[#238636]/10 border-[#2ea043] text-[#f0f6fc] shadow-[0_0_0_1px_#2ea043]'
                    : 'bg-[#161b22] border-[#30363d] text-[#8b949e] hover:border-[#8b949e] hover:text-[#f0f6fc]'
                }`}
              >
                {purpose.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-6 border-t border-[#30363d]">
        <button 
          onClick={() => navigate('/step1')}
          className="text-[#8b949e] hover:text-[#f0f6fc] bg-[#21262d] border border-[#30363d] font-bold text-[14px] px-6 py-2.5 rounded-[6px] transition-colors"
        >
          이전 단계
        </button>
        <button 
          onClick={handleNextStep}
          className="bg-[#238636] hover:bg-[#2ea043] text-white font-bold text-[14px] px-6 py-2.5 rounded-[6px] transition-colors flex items-center gap-2"
        >
          다음 단계로 ➔
        </button>
      </div>
    </div>
  );
}