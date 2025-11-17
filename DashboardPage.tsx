
import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { type Question, type Option, type Page, type TestResult } from './types';
import { generateQuestions } from './services/geminiService';
import Header from './components/Header';
import QuestionCard from './components/QuestionCard';
import ShareModal from './components/ShareModal';
import TestCompletionModal from './components/TestCompletionModal';
import { PlusIcon, SparklesIcon, UploadIcon, FlagIcon } from './components/Icons';

interface DashboardPageProps {
    onTestComplete: (result: TestResult) => void;
    setPage: (page: Page) => void;
}

const mockStudentNames = ['Ali Valiyev', 'Fotima Zufarova', 'Hasanboy Do\'smatov', 'Zarina Nizomiddinova', 'Sanjar Normatov', 'Madina Karimova', 'Javohir Sindorov'];

const DashboardPage: React.FC<DashboardPageProps> = ({ onTestComplete, setPage }) => {
    const [testTitle, setTestTitle] = useState<string>('Yangi Test');
    const [questions, setQuestions] = useState<Question[]>([]);
    const [isSharingModalOpen, setIsSharingModalOpen] = useState<boolean>(false);
    const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
    const [aiTopic, setAiTopic] = useState<string>('');
    const [aiNumQuestions, setAiNumQuestions] = useState<number>(5);
    const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [completionResult, setCompletionResult] = useState<TestResult | null>(null);

    const addQuestion = useCallback(() => {
        const newQuestion: Question = {
            id: uuidv4(),
            text: '',
            options: [
                { id: uuidv4(), text: '' },
                { id: uuidv4(), text: '' },
            ],
            correctOptionId: null,
        };
        setQuestions(prev => [...prev, newQuestion]);
    }, []);

    const updateQuestionText = useCallback((id: string, text: string) => {
        setQuestions(prev => prev.map(q => q.id === id ? { ...q, text } : q));
    }, []);

    const deleteQuestion = useCallback((id: string) => {
        setQuestions(prev => prev.filter(q => q.id !== id));
    }, []);

    const addOption = useCallback((questionId: string) => {
        const newOption: Option = { id: uuidv4(), text: '' };
        setQuestions(prev => prev.map(q => q.id === questionId ? { ...q, options: [...q.options, newOption] } : q));
    }, []);

    const updateOptionText = useCallback((questionId: string, optionId: string, text: string) => {
        setQuestions(prev => prev.map(q => q.id === questionId ? { ...q, options: q.options.map(o => o.id === optionId ? { ...o, text } : o) } : q));
    }, []);

    const deleteOption = useCallback((questionId: string, optionId: string) => {
        setQuestions(prev => prev.map(q => q.id === questionId ? { ...q, options: q.options.filter(o => o.id !== optionId) } : q));
    }, []);

    const setCorrectOption = useCallback((questionId: string, optionId: string) => {
        setQuestions(prev => prev.map(q => q.id === questionId ? { ...q, correctOptionId: optionId } : q));
    }, []);

    const handleGenerateWithAI = async () => {
        if (!aiTopic.trim()) {
            setError('Iltimos, mavzu kiriting.');
            return;
        }
        setIsLoadingAi(true);
        setError(null);
        try {
            const newQuestions = await generateQuestions(aiTopic, aiNumQuestions);
            const questionsWithIds: Question[] = newQuestions.map(q => {
                const optionsWithIds = q.options.map(o => ({
                    id: uuidv4(),
                    text: o.text,
                    isCorrect: o.isCorrect,
                }));
                const correctOption = optionsWithIds.find(o => o.isCorrect);
                return {
                    id: uuidv4(),
                    text: q.questionText,
                    options: optionsWithIds.map(({ id, text }) => ({ id, text })),
                    correctOptionId: correctOption?.id ?? null,
                };
            });
            setQuestions(prev => [...prev, ...questionsWithIds]);
            setIsAiModalOpen(false);
            setAiTopic('');
        } catch (err) {
            setError('Savol yaratishda xatolik yuz berdi. Iltimos, keyinroq urinib ko‘ring.');
            console.error(err);
        } finally {
            setIsLoadingAi(false);
        }
    };

    const handleSimulateCompletion = () => {
        if (questions.length === 0) return;

        // Simulate a result
        const totalQuestions = questions.length;
        const correctAnswers = Math.floor(Math.random() * (totalQuestions + 1));
        const score = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
        const studentName = mockStudentNames[Math.floor(Math.random() * mockStudentNames.length)];
        
        const newResult: TestResult = {
            id: uuidv4(),
            studentName: studentName,
            score: score,
            correctAnswers: correctAnswers,
            totalQuestions: totalQuestions,
            submittedAt: new Date(),
        };

        onTestComplete(newResult);
        setCompletionResult(newResult);
    };
    
    return (
        <>
            <Header title="Test Konstruktori" subtitle="Yangi test yarating yoki mavjudini tahrirlang.">
                <div className="flex items-center space-x-2">
                    <button
                        onClick={handleSimulateCompletion}
                        disabled={questions.length === 0}
                        className="flex items-center gap-2 bg-green-500 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-green-600 transition-all duration-200 disabled:bg-green-300 disabled:cursor-not-allowed whitespace-nowrap active:scale-[0.98]"
                    >
                        <FlagIcon />
                        <span>Testni Yakunlash</span>
                    </button>
                    <button
                        onClick={() => setIsSharingModalOpen(true)}
                        disabled={questions.length === 0}
                        className="flex items-center gap-2 bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-200 disabled:bg-indigo-300 disabled:cursor-not-allowed whitespace-nowrap active:scale-[0.98]"
                    >
                        <UploadIcon />
                        <span>Chop etish</span>
                    </button>
                </div>
            </Header>

            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 mb-8">
                 <input
                    type="text"
                    value={testTitle}
                    onChange={(e) => setTestTitle(e.target.value)}
                    className="text-2xl font-bold bg-transparent focus:outline-none w-full"
                    placeholder="Test Sarlavhasi"
                />
            </div>

            <div className="space-y-6">
                {questions.map((q, index) => (
                    <QuestionCard
                        key={q.id}
                        question={q}
                        index={index}
                        updateQuestionText={updateQuestionText}
                        deleteQuestion={deleteQuestion}
                        addOption={addOption}
                        updateOptionText={updateOptionText}
                        deleteOption={deleteOption}
                        setCorrectOption={setCorrectOption}
                    />
                ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                    onClick={addQuestion}
                    className="w-full flex items-center justify-center gap-2 bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg border-2 border-indigo-200 hover:bg-indigo-50 transition-all shadow-sm active:scale-[0.98]"
                >
                    <PlusIcon />
                    <span>Savol qo'shish</span>
                </button>
                <button
                    onClick={() => setIsAiModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 bg-amber-400 text-slate-900 font-semibold px-6 py-3 rounded-lg hover:bg-amber-500 transition-all shadow-sm active:scale-[0.98]"
                >
                    <SparklesIcon />
                    <span>AI yordamida yaratish</span>
                </button>
            </div>

            {isSharingModalOpen && (
                 <ShareModal
                    testTitle={testTitle}
                    questionCount={questions.length}
                    onClose={() => setIsSharingModalOpen(false)}
                />
            )}

            {completionResult && (
                <TestCompletionModal
                    result={completionResult}
                    onClose={() => setCompletionResult(null)}
                    onViewResults={() => {
                        setCompletionResult(null);
                        setPage('results');
                    }}
                />
            )}

            {isAiModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md transform transition-all">
                        <h2 className="text-2xl font-bold mb-2 text-slate-800">AI yordamida savol yarating</h2>
                        <p className="text-slate-500 mb-6">Mavzuni kiriting va AI siz uchun o'zbek tilida savollar tayyorlaydi.</p>
                        
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="ai-topic" className="block text-sm font-medium text-slate-700 mb-1">Mavzu</label>
                                <input
                                    id="ai-topic"
                                    type="text"
                                    value={aiTopic}
                                    onChange={(e) => setAiTopic(e.target.value)}
                                    placeholder="Masalan: Amir Temur davlati"
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                            <div>
                                <label htmlFor="ai-num-questions" className="block text-sm font-medium text-slate-700 mb-1">Savollar soni</label>
                                <input
                                    id="ai-num-questions"
                                    type="number"
                                    value={aiNumQuestions}
                                    onChange={(e) => setAiNumQuestions(parseInt(e.target.value, 10))}
                                    min="1"
                                    max="10"
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        {error && <p className="text-red-500 text-sm mt-4">{error}</p>}

                        <div className="mt-8 flex gap-4">
                            <button
                                onClick={() => setIsAiModalOpen(false)}
                                className="w-full py-2 px-4 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold transition-transform duration-150 active:scale-[0.98]"
                            >
                                Bekor qilish
                            </button>
                            <button
                                onClick={handleGenerateWithAI}
                                disabled={isLoadingAi}
                                className="w-full py-2 px-4 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 font-semibold flex items-center justify-center disabled:bg-indigo-300 transition-transform duration-150 active:scale-[0.98]"
                            >
                                {isLoadingAi ? (
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                ) : (
                                    'Yaratish'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default DashboardPage;
