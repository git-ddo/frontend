import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import GeneralLogin from './pages/GeneralLogin'; // ★ 새로 만든 로그인 파일 불러오기
import Dashboard from './pages/Dashboard';
import Step1_RepoSelect from './pages/Step1_RepoSelect';
import Step2_AnalyzeConfig from './pages/Step2_AnalyzeConfig';
import Step3_RoleInput from './pages/Step3_RoleInput';
import AnalyzeLoading from './pages/AnalyzeLoading';
import AIReportResult from './pages/AIReportResult';
import MyPage from './pages/MyPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="text-[#f0f6fc] min-h-screen bg-[#0d1117] antialiased flex flex-col">
        <Header />
        
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 pb-24 pt-[96px] flex">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<GeneralLogin />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/step1" element={<Step1_RepoSelect />} />
            <Route path="/step2" element={<Step2_AnalyzeConfig />} />
            <Route path="/step3" element={<Step3_RoleInput />} />
            <Route path="/loading" element={<AnalyzeLoading />} />
            <Route path="/report" element={<AIReportResult />} />
            <Route path="/mypage" element={<MyPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}