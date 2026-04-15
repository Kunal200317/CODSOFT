import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import QuizCard from '../components/QuizCard';
import { Search, Loader2 } from 'lucide-react';
import axiosInstance from '../api/axiosInstance';

const Quizzes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const { data } = await axiosInstance.get('/quiz');
        setQuizzes(data.quizzes);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch quizzes');
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []);
  
  const filteredQuizzes = quizzes.filter(quiz => 
    quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    quiz.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="font-sans flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Browse <span className="text-[#7b61ff]">Quizzes</span>
          </h1>
          
          <div className="relative w-full sm:w-[320px]">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="w-[18px] h-[18px] text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search quizzes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none text-gray-900 placeholder-gray-400 text-[15px] shadow-sm"
            />
          </div>
        </div>

        {/* Status Indicators */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#7b61ff]" />
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 text-center">
            {error}
          </div>
        )}

        {/* Quizzes Grid */}
        {!loading && !error && (
          filteredQuizzes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredQuizzes.map(quiz => (
                <QuizCard 
                  key={quiz._id}
                  id={quiz._id}
                  title={quiz.title}
                  description={quiz.description}
                  questionCount={quiz.questionCount}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500">
              No quizzes found. {searchQuery ? 'Try another search.' : 'Be the first to create one!'}
            </div>
          )
        )}

      </main>
    </div>
  );
};

export default Quizzes;
