import React from 'react';

const Poster: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 pb-24">
      <div className="card p-6">
        <img 
          src="https://i.imgur.com/waH4EN7.png" 
          alt="2월 프리미엄 스터디 포스터" 
          className="rounded-2xl w-full h-auto"
        />
      </div>
    </section>
  );
};

export default Poster;