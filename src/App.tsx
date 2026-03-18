import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import MoltLMSHome from './pages/MoltedHome';
import MoltLMSExecTour from './pages/MoltedExecTour';
import MoltLMSInvestors from './pages/MoltedInvestors';
import MoltLMSLumen from './pages/MoltedLumen';
import MoltLMSBeaconAi from './pages/MoltedBeaconAi';
import MoltLMSForge from './pages/MoltedForge';
import MoltLMSPathwayAi from './pages/MoltedPathwayAi';
import MoltLMSProofAi from './pages/MoltedProofAi';
import MoltLMSRetainAi from './pages/MoltedRetainAi';
import MoltLMSOutcomesAi from './pages/MoltedOutcomesAi';
import MoltLMSCampusOS from './pages/MoltedCampusOS';
import MoltLMSImagoOS from './pages/MoltedImagoOS';
import MoltLMSMasteryAi from './pages/MoltedMasteryAi';
import MoltLMSAbout from './pages/MoltedAbout';
import MoltLMSFoundingPartners from './pages/MoltedFoundingPartners';
import PathwayDemo from './pages/PathwayDemo';
import LumenDemo from './pages/LumenDemo';
import LiveAgentDemo from './pages/LiveAgentDemo';
import DiscussionDemo from './pages/DiscussionDemo';
import CourseArchitect from './pages/CourseArchitect';
import AgenticGrader from './pages/AgenticGrader';
import AutoRespond from './pages/AutoRespond';
import EarlyWarning from './pages/EarlyWarning';
import ForgeVoiceDemo from './pages/ForgeVoiceDemo';
import GCULeadershipDeck from './pages/GCULeadershipDeck';
import BeaconDemo from './pages/demos/BeaconDemo';
import RetainAIDemo from './pages/demos/RetainAIDemo';
import OutcomesAIDemo from './pages/demos/OutcomesAIDemo';
import ProofAIDemo from './pages/demos/ProofAIDemo';
import SyllabusSyncDemo from './pages/demos/SyllabusSyncDemo';
import ClinicalAIDemo from './pages/demos/ClinicalAIDemo';
import AdaptiveExamDemo from './pages/demos/AdaptiveExamDemo';
import MondayStack from './pages/MondayStack';
import CrossProductLoop from './pages/CrossProductLoop';
import VoiceABDemo from './pages/VoiceABDemo';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MoltLMSHome />} />
          <Route path="/lumen" element={<MoltLMSLumen />} />
          <Route path="/lumen/demo" element={<LumenDemo />} />
          <Route path="/beacon" element={<MoltLMSBeaconAi />} />
          <Route path="/beacon/demo" element={<BeaconDemo />} />
          <Route path="/forge" element={<MoltLMSForge />} />
          <Route path="/pathway-ai" element={<MoltLMSPathwayAi />} />
          <Route path="/pathway-ai/demo" element={<PathwayDemo />} />
          <Route path="/proof-ai" element={<MoltLMSProofAi />} />
          <Route path="/proof-ai/demo" element={<ProofAIDemo />} />
          <Route path="/retain-ai" element={<MoltLMSRetainAi />} />
          <Route path="/retain-ai/demo" element={<RetainAIDemo />} />
          <Route path="/outcomes-ai" element={<MoltLMSOutcomesAi />} />
          <Route path="/outcomes-ai/demo" element={<OutcomesAIDemo />} />
          <Route path="/outpost" element={<MoltLMSCampusOS />} />
          <Route path="/imago-os" element={<MoltLMSImagoOS />} />
          <Route path="/mastery-ai" element={<MoltLMSMasteryAi />} />
          <Route path="/about" element={<MoltLMSAbout />} />
          <Route path="/founding-partners" element={<MoltLMSFoundingPartners />} />
          <Route path="/investors" element={<MoltLMSInvestors />} />
          <Route path="/forge/discussion" element={<DiscussionDemo />} />
          <Route path="/forge/course-architect" element={<CourseArchitect />} />
          <Route path="/forge/agentic-grader" element={<AgenticGrader />} />
          <Route path="/forge/auto-respond" element={<AutoRespond />} />
          <Route path="/forge/early-warning" element={<EarlyWarning />} />
          <Route path="/forge/live-demo" element={<LiveAgentDemo />} />
          <Route path="/forge/voice-demo" element={<ForgeVoiceDemo />} />
          <Route path="/forge/monday-stack" element={<MondayStack />} />
          <Route path="/forge/voice-ab" element={<VoiceABDemo />} />
          <Route path="/syllabussync/demo" element={<SyllabusSyncDemo />} />
          <Route path="/clinical-ai/demo" element={<ClinicalAIDemo />} />
          <Route path="/adaptive-exam/demo" element={<AdaptiveExamDemo />} />
          <Route path="/cross-product-loop" element={<CrossProductLoop />} />
          <Route path="/exec-tour" element={<MoltLMSExecTour />} />
          <Route path="/gcu-deck" element={<GCULeadershipDeck />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
