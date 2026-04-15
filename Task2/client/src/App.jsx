import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import CreateQuiz from './pages/CreateQuiz';
import Quizzes from './pages/Quizzes';
import MyQuizzes from './pages/MyQuizzes';
import TakeQuiz from './pages/TakeQuiz';
import EditQuiz from './pages/EditQuiz';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/create" element={<CreateQuiz />} />
        <Route path="/quizzes" element={<Quizzes />} />
        <Route path="/my-quizzes" element={<MyQuizzes />} />
        <Route path="/take/:id" element={<TakeQuiz />} />
        <Route path="/edit/:id" element={<EditQuiz />} />
      </Routes>
    </Router>
  );
}

export default App;
