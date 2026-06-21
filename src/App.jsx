import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Roadmap from './pages/Roadmap';
import Projects from './pages/Projects';
import Profile from './pages/Profile';
import Onboarding from './pages/Onboarding';
import Internships from './pages/Internships';
import ResumeBuilder from './pages/ResumeBuilder';
import AIChatbot from './pages/AIChatbot';
import SkillGap from './pages/SkillGap';
import MockInterview from './pages/MockInterview';
import ResourceHub from './pages/ResourceHub';
import Analytics from './pages/Analytics';
import AIPlanner from './pages/AIPlanner';
import LiveLearning from './pages/LiveLearning';
import NotesHub from './pages/NotesHub';
import DailyTasks from './pages/DailyTasks';
import PracticeZone from './pages/PracticeZone';
import SmartNotes from './pages/SmartNotes';
import ApplicationTracker from './pages/ApplicationTracker';
import PortfolioBuilder from './pages/PortfolioBuilder';
import CareerQuest from './pages/CareerQuest';
import AdminPortal from './pages/AdminPortal';
import PersonalizedRoadmap from './pages/PersonalizedRoadmap';
import ResumeTemplates from './pages/ResumeTemplates';

const AuthenticatedApp = () => {
    const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

    // Show loading spinner while checking app public settings or auth
    if (isLoadingPublicSettings || isLoadingAuth) {
        return (
            <div className="fixed inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
            </div>
        );
    }

    // Handle authentication errors
    if (authError) {
        if (authError.type === 'user_not_registered') {
            return <UserNotRegisteredError />;
        } else if (authError.type === 'auth_required') {
            // Redirect to login automatically
            navigateToLogin();
            return null;
        }
    }

    // Render the main app
    return (
        <Routes>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route element={<Layout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/roadmap" element={<Roadmap />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/internships" element={<Internships />} />
                <Route path="/resume" element={<ResumeBuilder />} />
                <Route path="/chatbot" element={<AIChatbot />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/ai-planner" element={<AIPlanner />} />
                <Route path="/daily-tasks" element={<DailyTasks />} />
                <Route path="/practice" element={<PracticeZone />} />
                <Route path="/notes" element={<SmartNotes />} />
                <Route path="/tracker" element={<ApplicationTracker />} />
                <Route path="/portfolio" element={<PortfolioBuilder />} />
                <Route path="/quest" element={<CareerQuest />} />
                <Route path="/live-learning" element={<LiveLearning />} />
                <Route path="/notes-hub" element={<NotesHub />} />
                <Route path="/admin" element={<AdminPortal />} />
                <Route path="/my-roadmap" element={<PersonalizedRoadmap />} />
                <Route path="/resume-templates" element={<ResumeTemplates />} />
                <Route path="/skill-gap" element={<SkillGap />} />
                <Route path="/mock-interview" element={<MockInterview />} />
                <Route path="/resources" element={<ResourceHub />} />
                <Route path="/profile" element={<Profile />} />
            </Route>
            <Route path="*" element={<PageNotFound />} />
        </Routes>
    );
};


function App() {

    return (
        <AuthProvider>
            <QueryClientProvider client={queryClientInstance}>
                <Router>
                    <AuthenticatedApp />
                </Router>
                <Toaster />
            </QueryClientProvider>
        </AuthProvider>
    )
}

export default App