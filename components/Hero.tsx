import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="text-center py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl tracking-tight mb-4">
        Turn complex visuals into <span className="text-blue-600">simple wisdom</span>.
      </h1>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
        Upload a textbook diagram, a chart, or handwritten notes. Our AI tutor will break it down and explain it to you like you're 5.
      </p>
    </div>
  );
};