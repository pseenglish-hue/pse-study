import React from 'react';

const Schedule: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-28">
      <div className="text-center mb-10">
        <h2 className="section-title text-3xl font-extrabold text-[#1f2d2a]">2월 일정표</h2>
      </div>

      <div className="card p-6 mb-12">
        <img 
          src="https://i.imgur.com/JsWdi2G.png" 
          alt="2월 일정표" 
          className="rounded-2xl w-full h-auto"
        />
      </div>

      <div className="warning rounded-2xl p-8 text-center font-extrabold text-lg">
        ⚠️ 프리미엄 스터디는<br />
        <u className="decoration-red-800 underline-offset-4">결석 · 지각 · 조퇴가 불가능</u>합니다.<br />
        일정 확인 후 신중하게 신청해주세요.
      </div>
    </section>
  );
};

export default Schedule;