import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Trash2, Plus, Send, Loader2, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const CreateQuiz = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([
    { id: 1, questionText: '', options: ['', '', '', ''], correctOption: 0 }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const addQuestion = () => {
    const newId = questions.length ? Math.max(...questions.map(q => q.id)) + 1 : 1;
    setQuestions([...questions, { id: newId, questionText: '', options: ['', '', '', ''], correctOption: 0 }]);
  };

  const removeQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const updateQuestion = (id, field, value, optionIndex = null) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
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

  const handlePublish = async () => {
    setError('');

    // Frontend quick validation
    if (!title.trim()) {
      setError('Please enter a quiz title.');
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

    setLoading(true);
    try {
      await axiosInstance.post('/quiz', {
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
      setError(err.response?.data?.message || 'Failed to publish quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-sans flex flex-col min-h-screen bg-[#fafafa]">
      <Navbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto w-full">
          
          {/* Header */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-10 tracking-tight">
            Create a <span className="text-[#7b61ff]">New Quiz</span>
          </h1>

          {/* Error / Success Banner */}
          {error && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[14px]">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-600 text-[14px] flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Quiz published! Redirecting...
            </div>
          )}

          {/* Quiz Metadata Section */}
          <div className="bg-white rounded-[20px] p-6 sm:p-8 border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] mb-6">
            <div className="mb-6">
              <label className="block text-[15px] font-medium text-gray-700 mb-2">
                Quiz Title <span className="text-red-400">*</span>
              </label>
              <input 
                type="text" 
                placeholder="e.g. JavaScript Fundamentals"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setError(''); }}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none text-gray-900 placeholder-gray-400"
              />
            </div>
            <div>
              <label className="block text-[15px] font-medium text-gray-700 mb-2">
                Description (optional)
              </label>
              <textarea 
                placeholder="What is this quiz about?"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none text-gray-900 placeholder-gray-400 resize-y"
              />
            </div>
          </div>

          {/* Questions List */}
          {questions.map((q, index) => (
            <div key={q.id} className="bg-white rounded-[20px] p-6 sm:p-8 border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] mb-6 relative group">
              
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                  Question {index + 1}
                </h3>
                {questions.length > 1 && (
                  <button 
                    onClick={() => removeQuestion(q.id)}
                    className="text-red-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>

              <input 
                type="text" 
                placeholder="Enter your question"
                value={q.questionText}
                onChange={(e) => { updateQuestion(q.id, 'questionText', e.target.value); setError(''); }}
                className="w-full px-4 py-3 mb-6 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none text-gray-900 placeholder-gray-400"
              />

              <div className="space-y-3">
                {q.options.map((opt, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-5 h-5">
                      <input 
                        type="radio" 
                        name={`correct-option-${q.id}`}
                        checked={q.correctOption === optIndex}
                        onChange={() => updateQuestion(q.id, 'correctOption', optIndex)}
                        className="w-4 h-4 text-[#7b61ff] border-gray-300 focus:ring-[#7b61ff] cursor-pointer"
                      />
                    </div>
                    <input 
                      type="text" 
                      placeholder={`Option ${optIndex + 1}`}
                      value={opt}
                      onChange={(e) => { updateQuestion(q.id, 'options', e.target.value, optIndex); setError(''); }}
                      className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none text-gray-900 placeholder-gray-400"
                    />
                  </div>
                ))}
              </div>

              <p className="text-gray-400 text-[13px] mt-5">
                Select the radio button next to the correct answer
              </p>
            </div>
          ))}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
            <button 
              onClick={addQuestion}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium text-[15px] transition-all shadow-sm"
            >
              <Plus className="w-5 h-5" />
              Add Question
            </button>
            <button 
              onClick={handlePublish}
              disabled={loading || success}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#7b61ff] hover:bg-[#6a50e5] disabled:opacity-60 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-medium text-[15px] transition-all shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Publish Quiz
                </>
              )}
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CreateQuiz;
