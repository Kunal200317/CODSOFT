import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Trash2, Plus, Send, Loader2, CheckCircle, ArrowLeft } from 'lucide-react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const EditQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Fetch existing quiz data
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const { data } = await axiosInstance.get(`/quiz/${id}`);
        const q = data.quiz;
        
        setTitle(q.title);
        setDescription(q.description || '');
        // Format questions for the form (options as strings)
        setQuestions(q.questions.map((question, idx) => ({
          id: idx + 1,
          questionText: question.questionText,
          options: question.options.map(opt => opt.text),
          correctOption: question.correctOption
        })));
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load quiz data.');
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  const addQuestion = () => {
    const newId = questions.length ? Math.max(...questions.map(q => q.id)) + 1 : 1;
    setQuestions([...questions, { id: newId, questionText: '', options: ['', '', '', ''], correctOption: 0 }]);
  };

  const removeQuestion = (qid) => {
    if (questions.length === 1) return;
    setQuestions(questions.filter(q => q.id !== qid));
  };

  const updateQuestion = (qid, field, value, optionIndex = null) => {
    setQuestions(questions.map(q => {
      if (q.id === qid) {
        if (field === 'options') {
          const newOptions = [...q.options];
          newOptions[optionIndex] = value;
          return { ...q, options: newOptions };
        }
        return { ...q, [field]: value };
      }
      return q;
    }));
  };

  const handleUpdate = async () => {
    setError('');

    // Validation
    if (!title.trim()) {
      setError('Please enter a quiz title.');
      return;
    }
    if (questions.length === 0) {
      setError('At least one question is required.');
      return;
    }
    for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        if (!q.questionText.trim()) {
          setError(`Question ${i + 1} text is empty.`);
          return;
        }
        for (let j = 0; j < q.options.length; j++) {
          if (!q.options[j].trim()) {
            setError(`Question ${i + 1} — Option ${j + 1} is empty.`);
            return;
          }
        }
    }

    setSaving(true);
    try {
      await axiosInstance.put(`/quiz/${id}`, {
        title,
        description,
        questions: questions.map(q => ({
          questionText: q.questionText,
          options: q.options,
          correctOption: q.correctOption
        }))
      });

      setSuccess(true);
      setTimeout(() => navigate('/my-quizzes'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update quiz. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fafafa]">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-24">
          <Loader2 className="w-10 h-10 animate-spin text-[#7b61ff] mb-4" />
          <p className="text-gray-500 font-medium">Loading quiz details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans flex flex-col min-h-screen bg-[#fafafa]">
      <Navbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto w-full">
          
          {/* Header Action */}
          <Link to="/my-quizzes" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#7b61ff] transition-colors mb-6 font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to my quizzes
          </Link>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-10 tracking-tight">
            Edit <span className="text-[#7b61ff]">Quiz</span>
          </h1>

          {/* Banners */}
          {error && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[14px]">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-600 text-[14px] flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Quiz updated successfully! Redirecting...
            </div>
          )}

          {/* Metadata */}
          <div className="bg-white rounded-[20px] p-6 sm:p-8 border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] mb-6">
            <div className="mb-6">
              <label className="block text-[15px] font-medium text-gray-700 mb-2">Quiz Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-[15px] font-medium text-gray-700 mb-2">Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none resize-y"
              />
            </div>
          </div>

          {/* Questions */}
          {questions.map((q, index) => (
            <div key={q.id} className="bg-white rounded-[20px] p-6 sm:p-8 border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] mb-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Question {index + 1}</h3>
                <button onClick={() => removeQuestion(q.id)} className="text-red-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <input 
                type="text" 
                value={q.questionText}
                onChange={(e) => updateQuestion(q.id, 'questionText', e.target.value)}
                className="w-full px-4 py-3 mb-6 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] outline-none"
              />

              <div className="space-y-3">
                {q.options.map((opt, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-3">
                    <input 
                      type="radio" 
                      name={`correct-${q.id}`}
                      checked={q.correctOption === optIndex}
                      onChange={() => updateQuestion(q.id, 'correctOption', optIndex)}
                      className="w-4 h-4 text-[#7b61ff] cursor-pointer"
                    />
                    <input 
                      type="text" 
                      value={opt}
                      onChange={(e) => updateQuestion(q.id, 'options', e.target.value, optIndex)}
                      className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Actions */}
          <div className="flex items-center gap-4 mt-8">
            <button onClick={addQuestion} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium transition-all">
              <Plus className="w-5 h-5" />
              Add Question
            </button>
            <button 
              onClick={handleUpdate}
              disabled={saving || success}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#7b61ff] hover:bg-[#6a50e5] disabled:opacity-60 text-white px-10 py-3 rounded-xl font-medium transition-all shadow-md"
            >
              {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              {saving ? 'Saving...' : 'Update Quiz'}
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default EditQuiz;
