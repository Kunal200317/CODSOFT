import React from 'react';
import { Link } from 'react-router-dom';

const QuizCard = ({ id, title, description, questionCount }) => {
  return (
    <div className="bg-white rounded-[24px] p-7 border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all flex flex-col h-full">
      <div className="mb-10">
        <span className="inline-block bg-[#7b61ff] text-white text-[14px] font-semibold px-4 py-1.5 rounded-full mb-5">
          {questionCount} {questionCount === 1 ? 'question' : 'questions'}
        </span>
        <h3 className="text-[32px] font-bold text-gray-900 mb-2 tracking-tight leading-none">
          {title}
        </h3>
        <p className="text-gray-500 text-[17px] leading-relaxed">
          {description}
        </p>
      </div>
      <div className="mt-auto">
        <Link 
          to={`/take/${id}`} 
          className="block w-full text-center bg-[#7b61ff] hover:bg-[#6a50e5] text-white px-4 py-4 rounded-2xl font-medium text-[16px] transition-all"
        >
          Start Quiz
        </Link>
      </div>
    </div>
  );
};

export default QuizCard;
