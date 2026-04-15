import React from 'react';
import Navbar from '../components/Navbar';
import { ArrowRight, Brain, ListChecks, Trophy, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="font-sans flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-linear-to-br from-[#f0f4ff] via-white to-[#f0ebff] py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm shadow-sm mb-10">
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
            <span className="text-gray-500 text-sm font-medium">The smarter way to learn</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-[80px] font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
            Create & Take Quizzes
            <br />
            <span className="text-[#7b61ff]">Effortlessly</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-[20px] text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Build engaging quizzes, share them with anyone, and get instant results 
            — all in one beautiful platform.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link 
              to="/create"
              className="flex items-center justify-center gap-2 w-full sm:w-auto bg-[#7b61ff] hover:bg-[#6a50e5] text-white px-8 py-3.5 rounded-xl font-medium text-[17px] transition-all shadow-md hover:shadow-lg"
            >
              Create a Quiz 
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/take"
              className="w-full sm:w-auto bg-white text-gray-800 border border-gray-200 hover:bg-gray-50 px-8 py-3.5 rounded-xl font-medium text-[17px] transition-all shadow-sm"
            >
              Take a Quiz
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-[40px] font-bold text-gray-900 tracking-tight">
              Everything you need to <span className="text-[#7b61ff]">ace your quizzes</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Feature 1 */}
            <div className="bg-white rounded-[24px] p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-[14px] bg-[#f0ebff] flex items-center justify-center mb-6">
                <Brain className="w-6 h-6 text-[#7b61ff]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Create Quizzes</h3>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                Build custom quizzes with multiple choice questions in minutes.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-[24px] p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-[14px] bg-[#f0ebff] flex items-center justify-center mb-6">
                <ListChecks className="w-6 h-6 text-[#7b61ff]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Take Quizzes</h3>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                Browse and attempt quizzes with a smooth, interactive experience.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-[24px] p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-[14px] bg-[#f0ebff] flex items-center justify-center mb-6">
                <Trophy className="w-6 h-6 text-[#7b61ff]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Instant Results</h3>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                Get detailed score breakdowns with correct/incorrect highlights.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-[24px] p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-[14px] bg-[#f0ebff] flex items-center justify-center mb-6">
                <Lightbulb className="w-6 h-6 text-[#7b61ff]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Learn & Improve</h3>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                Review answers and retake quizzes to boost your knowledge.
              </p>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#f9fafb] border-t border-gray-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-[#7b61ff]" />
            <span className="text-[17px] font-bold text-gray-900 tracking-tight">
              QuizCraft
            </span>
          </div>
          <p className="text-gray-500 text-sm font-medium">
            © 2026 QuizCraft. Built with ❤️
          </p>
        </div>
      </footer>

    </div>
  );
};

export default Home;
