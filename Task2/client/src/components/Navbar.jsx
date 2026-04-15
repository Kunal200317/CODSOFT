import React, { useState, useEffect } from 'react';
import { Brain, LogOut, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Route change hone par auth state sync hoga aur menu close ho jayega
  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('token'));
    setIsMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setIsMenuOpen(false);
    navigate('/login');
  };

  const getLinkClass = (path, isMobile = false) => {
    const isActive = location.pathname === path;
    const baseClasses = isMobile
      ? "w-full text-left px-5 py-3 rounded-xl font-medium text-[16px] transition-all duration-200 flex items-center gap-3"
      : "px-5 py-2.5 rounded-xl font-medium text-[15px] transition-all duration-200";

    if (isActive) {
      return `${baseClasses} bg-[#7b61ff] text-white shadow-[0_4px_12px_rgba(123,97,255,0.25)]`;
    }
    return `${baseClasses} text-gray-600 hover:text-[#7b61ff] hover:bg-purple-50`;
  };

  const NavLinks = ({ isMobile = false }) => (
    <>
      <Link to="/" className={getLinkClass('/', isMobile)}>
        Home
      </Link>
      <Link to="/quizzes" className={getLinkClass('/quizzes', isMobile)}>
        Quizzes
      </Link>
      <Link to="/create" className={getLinkClass('/create', isMobile)}>
        Create
      </Link>
      {isLoggedIn && (
        <Link to="/my-quizzes" className={getLinkClass('/my-quizzes', isMobile)}>
          My Quizzes
        </Link>
      )}
    </>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">

        {/* Logo - Left Side */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 bg-[#7b61ff] rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(123,97,255,0.2)] group-hover:scale-105 transition-transform duration-200">
            <Brain className="w-5.5 h-5.5 text-white" />
          </div>
          <span className="text-[22px] font-bold text-[#7b61ff] tracking-tight">
            QuizCraft
          </span>
        </Link>

        {/* Desktop Navigation & Auth */}
        <div className="flex items-center gap-4 lg:gap-8">

          {/* Main Links - Desktop */}
          <div className="hidden md:flex items-center gap-1">
            <NavLinks />
          </div>

          <div className="flex items-center gap-3">
            {/* Auth Buttons - Desktop */}
            <div className="hidden sm:flex items-center gap-3">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-700 bg-white border border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 px-5 py-2.5 rounded-xl font-medium text-[15px] transition-all shadow-sm"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 px-5 py-2.5 rounded-xl font-medium text-[15px] transition-all shadow-sm"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-[#7b61ff] hover:bg-[#6a50e5] text-white px-5 py-2.5 rounded-xl font-medium text-[15px] transition-all shadow-sm"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2.5 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-gray-100 ${isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="px-4 pt-2 pb-6 flex flex-col gap-2">
          <NavLinks isMobile={true} />

          {/* Auth Section for Mobile Screen */}
          <div className="mt-4 pt-4 border-t border-gray-100 sm:hidden">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 text-red-600 bg-red-50 px-5 py-3 rounded-xl font-medium text-[16px] transition-all"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            ) : (
              <div className="flex flex-col gap-3">
                <Link
                  to="/login"
                  className="w-full text-center text-gray-700 bg-gray-50 px-5 py-3 rounded-xl font-medium text-[16px] transition-all"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="w-full text-center bg-[#7b61ff] text-white px-5 py-3 rounded-xl font-medium text-[16px] transition-all shadow-md"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
