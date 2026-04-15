import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, BookOpen, Pencil, Trash2, FileQuestion, Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import axiosInstance from '../api/axiosInstance';

const MyQuizzes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchMyQuizzes = async () => {
      try {
        const { data } = await axiosInstance.get('/quiz/my');
        setQuizzes(data.quizzes);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load quizzes.');
      } finally {
        setLoading(false);
      }
    };
    fetchMyQuizzes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this quiz?')) return;

    try {
      await axiosInstance.delete(`/quiz/${id}`);
      setQuizzes(quizzes.filter(q => q._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete quiz.');
    }
  };

  const filtered = quizzes.filter((q) =>
    q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (q.description || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="font-sans flex flex-col min-h-screen bg-[#fafafa]">
      <Navbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              My <span className="text-[#7b61ff]">Quizzes</span>
            </h1>
            <p className="text-gray-500 text-[15px] mt-1">
              {user.name ? `Welcome, ${user.name}!` : 'Manage your created quizzes'}
            </p>
          </div>

          <Link
            to="/create"
            className="flex items-center gap-2 bg-[#7b61ff] hover:bg-[#6a50e5] text-white px-5 py-2.5 rounded-xl font-medium text-[15px] transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Create Quiz
          </Link>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-[320px] mb-8">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="w-[18px] h-[18px] text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search your quizzes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none text-gray-900 placeholder-gray-400 text-[15px] shadow-sm bg-white"
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 animate-spin text-[#7b61ff]" />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[14px]">
            {error}
          </div>
        )}

        {/* Content */}
        {!loading && !error && (
          filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 bg-[#7b61ff]/10 rounded-2xl flex items-center justify-center mb-5">
                <FileQuestion className="w-8 h-8 text-[#7b61ff]" />
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {searchQuery ? 'No quizzes found' : "You haven't created any quizzes yet"}
              </h2>
              <p className="text-gray-500 text-[15px] mb-6 max-w-xs">
                {searchQuery ? 'Try a different search term.' : 'Start by creating your first quiz!'}
              </p>
              {!searchQuery && (
                <Link
                  to="/create"
                  className="flex items-center gap-2 bg-[#7b61ff] hover:bg-[#6a50e5] text-white px-6 py-3 rounded-xl font-medium text-[15px] transition-all shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  Create your first quiz
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((quiz) => (
                <div
                  key={quiz._id}
                  className="bg-white rounded-[24px] p-7 border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.10)] transition-all flex flex-col h-full"
                >
                  <div className="mb-auto">
                    <span className="inline-block bg-[#7b61ff]/10 text-[#7b61ff] text-[13px] font-semibold px-3 py-1 rounded-full mb-4">
                      {quiz.questionCount} {quiz.questionCount === 1 ? 'question' : 'questions'}
                    </span>
                    <h3 className="text-[20px] font-bold text-gray-900 mb-2 tracking-tight leading-tight">
                      {quiz.title}
                    </h3>
                    <p className="text-gray-500 text-[14px] leading-relaxed">
                      {quiz.description || 'No description'}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <Link
                      to={`/take/${quiz._id}`}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#7b61ff] hover:bg-[#6a50e5] text-white px-4 py-2.5 rounded-xl font-medium text-[14px] transition-all"
                    >
                      <BookOpen className="w-4 h-4" />
                      Start
                    </Link>
                    <Link
                      to={`/edit/${quiz._id}`}
                      title="Edit quiz"
                      className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:text-[#7b61ff] hover:border-[#7b61ff] transition-all"
                    >
                      <Pencil className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(quiz._id)}
                      title="Delete quiz"
                      className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:text-red-500 hover:border-red-300 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

      </main>
    </div>
  );
};

export default MyQuizzes;
