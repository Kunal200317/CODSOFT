import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Loader2, CheckCircle2, XCircle, Trophy } from 'lucide-react';
import Navbar from '../components/Navbar';
import axiosInstance from '../api/axiosInstance';

const TakeQuiz = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    const [currentStep, setCurrentStep] = useState(0); // 0-indexed
    const [userAnswers, setUserAnswers] = useState({}); // { questionIndex: answerIndex }
    const [isFinished, setIsFinished] = useState(false);

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                const { data } = await axiosInstance.get(`/quiz/${id}`);
                setQuiz(data.quiz);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load quiz');
            } finally {
                setLoading(false);
            }
        };
        fetchQuiz();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-white">
                <Navbar />
                <div className="flex flex-col items-center justify-center py-32">
                    <Loader2 className="w-10 h-10 animate-spin text-[#7b61ff] mb-4" />
                    <p className="text-gray-500 font-medium">Loading your quiz...</p>
                </div>
            </div>
        );
    }

    if (error || !quiz) {
        return (
            <div className="min-h-screen bg-white">
                <Navbar />
                <div className="max-w-2xl mx-auto px-4 py-20 text-center">
                    <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 mb-6">
                        {error || 'Quiz not found'}
                    </div>
                    <button 
                        onClick={() => navigate('/quizzes')}
                        className="bg-[#7b61ff] text-white px-8 py-3 rounded-xl font-medium"
                    >
                        Browse Other Quizzes
                    </button>
                </div>
            </div>
        );
    }

    const currentQuestion = quiz.questions[currentStep];
    const progress = ((currentStep + 1) / quiz.questions.length) * 100;
    const isLastQuestion = currentStep === quiz.questions.length - 1;

    const handleSelectOption = (optionIndex) => {
        setUserAnswers({ ...userAnswers, [currentStep]: optionIndex });
    };

    const handleNext = () => {
        if (isLastQuestion) {
            setIsFinished(true);
        } else {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const calculateScore = () => {
        let score = 0;
        quiz.questions.forEach((q, idx) => {
            if (userAnswers[idx] === q.correctOption) {
                score++;
            }
        });
        return score;
    };

    // Result View
    if (isFinished) {
        const score = calculateScore();
        const total = quiz.questions.length;
        const percentage = Math.round((score / total) * 100);

        return (
            <div className="min-h-screen bg-[#fafafa]">
                <Navbar />
                <div className="max-w-3xl mx-auto px-4 py-12">
                    
                    {/* Hero Result Card - matching screenshot */}
                    <div className="bg-[#7b61ff] rounded-[32px] p-12 text-center text-white shadow-[0_20px_50px_rgb(123,97,255,0.3)] mb-12 relative overflow-hidden">
                        {/* Decorative circle */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                        
                        <p className="text-[14px] font-bold uppercase tracking-[0.2em] mb-4 opacity-80">Your Score</p>
                        <h2 className="text-[100px] font-black leading-none mb-4 tracking-tighter">
                            {percentage}%
                        </h2>
                        <p className="text-[20px] font-bold mb-8">
                            {score} out of {total} correct
                        </p>
                        
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-2 rounded-full border border-white/30 transition-all hover:bg-white/30">
                            <span className="text-[15px] font-bold">
                                {percentage === 100 ? "🎉 Excellent!" : percentage >= 70 ? "💪 Great Job!" : "✨ Keep Improving!"}
                            </span>
                        </div>
                    </div>

                    {/* Answer Review Section */}
                    <div className="mb-10">
                        <h3 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Answer Review</h3>
                        
                        <div className="space-y-6">
                            {quiz.questions.map((q, qIdx) => {
                                const userAns = userAnswers[qIdx];
                                const isCorrect = userAns === q.correctOption;

                                return (
                                    <div 
                                        key={qIdx} 
                                        className={`bg-white rounded-[28px] p-8 border-2 shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-all ${
                                            isCorrect ? 'border-green-100' : 'border-red-50'
                                        }`}
                                    >
                                        <div className="flex items-start gap-4 mb-6">
                                            <div className="mt-1">
                                                {isCorrect ? (
                                                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                                                    </div>
                                                ) : (
                                                    <div className="w-6 h-6 bg-red-50 rounded-full flex items-center justify-center">
                                                        <XCircle className="w-4 h-4 text-red-500" />
                                                    </div>
                                                )
                                            }
                                            </div>
                                            <h4 className="text-lg md:text-xl font-bold text-gray-800 leading-snug">
                                                {q.questionText}
                                            </h4>
                                        </div>

                                        <div className="space-y-3">
                                            {q.options.map((opt, oIdx) => {
                                                const isCorrectOption = oIdx === q.correctOption;
                                                const isSelectedByUser = userAns === oIdx;
                                                const label = ['A', 'B', 'C', 'D'][oIdx];

                                                let bgClass = 'bg-white border-transparent';
                                                let textClass = 'text-gray-600';
                                                let labelBg = 'bg-gray-50 text-gray-400';

                                                if (isCorrectOption) {
                                                    bgClass = 'bg-green-50/50 border-green-100';
                                                    textClass = 'text-green-800 font-bold';
                                                    labelBg = 'bg-green-100 text-green-700';
                                                } else if (isSelectedByUser && !isCorrect) {
                                                    bgClass = 'bg-red-50/50 border-red-50';
                                                    textClass = 'text-red-800 font-bold';
                                                    labelBg = 'bg-red-100 text-red-700';
                                                }

                                                return (
                                                    <div 
                                                        key={oIdx}
                                                        className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${bgClass}`}
                                                    >
                                                        <div className={`w-8 h-8 flex items-center justify-center rounded-xl font-bold text-[13px] border border-transparent ${labelBg}`}>
                                                            {label}
                                                        </div>
                                                        <span className={`flex-1 text-[15px] ${textClass}`}>
                                                            {opt.text}
                                                        </span>
                                                        {isCorrectOption && (
                                                            <div className="flex items-center gap-1.5 text-green-600 font-bold text-[13px] bg-green-100/50 px-3 py-1 rounded-lg">
                                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                                                Correct
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Final Bottom Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 pt-8 border-t border-gray-100">
                        <button 
                            onClick={() => {
                                setCurrentStep(0);
                                setUserAnswers({});
                                setIsFinished(false);
                                window.scrollTo(0,0);
                            }}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-8 py-4 rounded-2xl font-bold transition-all shadow-sm group"
                        >
                            <svg className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Retake Quiz
                        </button>
                        <button 
                            onClick={() => navigate('/')}
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-8 py-4 rounded-2xl font-bold transition-all shadow-sm"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Back to Home
                        </button>
                    </div>

                </div>
            </div>
        );
    }

    // Play View
    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            
            <div className="max-w-3xl mx-auto px-4 py-12 md:py-16">
                
                {/* Header: Title & Progress Bar */}
                <div className="mb-12">
                    <div className="flex justify-between items-end mb-4">
                        <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
                            {quiz.title}
                        </h1>
                        <span className="text-gray-400 font-bold text-sm">
                            {currentStep + 1} / {quiz.questions.length}
                        </span>
                    </div>
                    {/* Simplified Progress Bar like screenshot */}
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-linear-to-r from-[#7b61ff] to-[#9c84ff] transition-all duration-500 rounded-full"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>

                {/* Question Card */}
                <div className="bg-white rounded-[32px] p-8 md:p-12 border border-blue-50 shadow-[0_8px_40px_rgb(0,0,0,0.03)] mb-10">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-tight">
                        {currentQuestion.questionText}
                    </h2>

                    <div className="space-y-4">
                        {currentQuestion.options.map((option, index) => {
                            const isSelected = userAnswers[currentStep] === index;
                            const labels = ['A', 'B', 'C', 'D'];

                            return (
                                <button
                                    key={index}
                                    onClick={() => handleSelectOption(index)}
                                    className={`w-full text-left flex items-center gap-5 p-5 md:p-6 rounded-[24px] border-2 transition-all duration-200 group ${
                                        isSelected 
                                        ? 'border-[#7b61ff] bg-[#7b61ff]/5 shadow-sm' 
                                        : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                                    }`}
                                >
                                    <div className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-2xl font-bold text-sm md:text-base border transition-all ${
                                        isSelected 
                                        ? 'bg-[#7b61ff] border-[#7b61ff] text-white' 
                                        : 'bg-white border-gray-200 text-gray-400 group-hover:border-gray-400 group-hover:text-gray-600'
                                    }`}>
                                        {labels[index]}
                                    </div>
                                    <span className={`flex-1 text-[16px] md:text-lg font-semibold tracking-tight ${
                                        isSelected ? 'text-gray-900' : 'text-gray-600'
                                    }`}>
                                        {option.text}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-between items-center gap-4">
                    <button
                        onClick={handlePrevious}
                        disabled={currentStep === 0}
                        className="flex items-center gap-2 px-6 md:px-8 py-3.5 rounded-2xl font-bold text-gray-500 hover:text-gray-800 disabled:opacity-0 transition-all border border-transparent hover:border-gray-100"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Previous
                    </button>

                    <button
                        onClick={handleNext}
                        disabled={userAnswers[currentStep] === undefined}
                        className="flex items-center gap-2 px-10 md:px-12 py-3.5 rounded-2xl font-black text-white bg-[#7b61ff] hover:bg-[#6a50e5] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                    >
                        {isLastQuestion ? 'Finish Quiz' : 'Next'}
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default TakeQuiz;
