
import React, { useState } from 'react';
import LoginPage from './LoginPage';
import Sidebar from './components/Sidebar';
import DashboardPage from './DashboardPage';
import ResultsPage from './ResultsPage';
import LeaderboardPage from './LeaderboardPage';
import ProfilePage from './ProfilePage';
import { type User, type Page, type TestResult, type LeaderboardEntry } from './types';

const initialMockResults: TestResult[] = [
    { id: 'res1', studentName: 'Ali Valiyev', score: 85, correctAnswers: 17, totalQuestions: 20, submittedAt: new Date('2023-10-27T10:00:00Z') },
    { id: 'res2', studentName: 'Fotima Zufarova', score: 95, correctAnswers: 19, totalQuestions: 20, submittedAt: new Date('2023-10-27T10:02:00Z') },
    { id: 'res3', studentName: 'Hasanboy Do\'smatov', score: 70, correctAnswers: 14, totalQuestions: 20, submittedAt: new Date('2023-10-27T10:05:00Z') },
    { id: 'res4', studentName: 'Zarina Nizomiddinova', score: 100, correctAnswers: 20, totalQuestions: 20, submittedAt: new Date('2023-10-27T09:59:00Z') },
    { id: 'res5', studentName: 'Sanjar Normatov', score: 80, correctAnswers: 16, totalQuestions: 20, submittedAt: new Date('2023-10-27T10:01:00Z') },
];

const initialMockLeaderboard: LeaderboardEntry[] = [
    { rank: 1, teacherName: 'Anvar Narzullayev', testsCreated: 58, averageScore: 92 },
    { rank: 2, teacherName: 'Dilfuza Qodirova', testsCreated: 45, averageScore: 88 },
    { rank: 3, teacherName: 'Sherzod Mamatov', testsCreated: 32, averageScore: 91 },
    { rank: 4, teacherName: 'Nigora Karimova', testsCreated: 28, averageScore: 85 },
    { rank: 5, teacherName: 'Botir Zokirov', testsCreated: 25, averageScore: 89 },
];


const App: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [page, setPage] = useState<Page>('dashboard');
    const [results, setResults] = useState<TestResult[]>(initialMockResults);
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(initialMockLeaderboard);

    const handleLogin = (userData: User) => {
        // Find if user is in leaderboard, if not, create a dummy entry
        const userOnBoard = initialMockLeaderboard.find(e => e.teacherName === userData.fullName);
        if(!userOnBoard) {
            initialMockLeaderboard.push({ rank: 6, teacherName: userData.fullName, testsCreated: 0, averageScore: 0 });
        }
        setUser(userData);
        setLeaderboard(initialMockLeaderboard);
    };

    const handleLogout = () => {
        setUser(null);
        setPage('dashboard');
    };
    
    const handleSetPage = (newPage: Page) => {
        setPage(newPage);
    }

    const handleTestCompletion = (newResult: TestResult) => {
        setResults(prevResults => [newResult, ...prevResults]);

        if (user) {
            setLeaderboard(prevLeaderboard => {
                const newLeaderboard = prevLeaderboard.map(entry => {
                    if (entry.teacherName === user.fullName) {
                        const totalTests = entry.testsCreated + 1;
                        const newAverage = Math.round(((entry.averageScore * entry.testsCreated) + newResult.score) / totalTests);
                        return {
                            ...entry,
                            testsCreated: totalTests,
                            averageScore: newAverage,
                        };
                    }
                    return entry;
                });
                return newLeaderboard;
            });
        }
    };

    if (!user) {
        return <LoginPage onLogin={handleLogin} />;
    }

    const renderPage = () => {
        switch (page) {
            case 'dashboard':
                return <DashboardPage onTestComplete={handleTestCompletion} setPage={handleSetPage} />;
            case 'results':
                return <ResultsPage results={results} />;
            case 'leaderboard':
                return <LeaderboardPage leaderboardData={leaderboard} />;
            case 'profile':
                return <ProfilePage user={user} onUpdateUser={setUser} />;
            default:
                return <DashboardPage onTestComplete={handleTestCompletion} setPage={handleSetPage} />;
        }
    };

    return (
        <div className="bg-slate-100 min-h-screen text-slate-800 flex selection:bg-indigo-100">
            <Sidebar 
                currentPage={page} 
                setPage={handleSetPage} 
                onLogout={handleLogout} 
                user={user}
             />
            <div className="flex-1 flex flex-col h-screen">
                <main className="flex-1 overflow-y-auto">
                    <div className="max-w-4xl mx-auto p-4 md:p-8">
                        {renderPage()}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
