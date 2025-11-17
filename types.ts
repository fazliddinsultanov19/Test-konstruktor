
export interface Option {
    id: string;
    text: string;
}

export interface Question {
    id: string;
    text: string;
    options: Option[];
    correctOptionId: string | null;
}

export interface Test {
    id: string;
    title: string;
    questions: Question[];
    authorId: string;
    createdAt: Date;
}

// For Gemini Service
export interface GeneratedOption {
    text: string;
    isCorrect: boolean;
}

export interface GeneratedQuestion {
    questionText: string;
    options: GeneratedOption[];
}

// New types for multi-page app
// FIX: Moved Page type here from App.tsx
export type Page = 'dashboard' | 'results' | 'leaderboard' | 'profile';

export interface User {
    id: string;
    fullName: string;
    phone: string;
    login: string;
}

export interface TestResult {
    id: string;
    studentName: string;
    score: number; // percentage
    correctAnswers: number;
    totalQuestions: number;
    submittedAt: Date;
}

export interface LeaderboardEntry {
    rank: number;
    teacherName: string;
    testsCreated: number;
    averageScore: number;
}