import React from 'react';

const Warning: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 pb-24">
      <div className="warning rounded-2xl p-8 text-center font-extrabold text-lg">
        ⚠️ 프리미엄 스터디는<br />
        <u className="decoration-red-800 underline-offset-4">결석 · 지각 · 조퇴가 불가능</u>합니다.<br />
        일정 확인 후 신중하게 신청해주세요.
      </div>
    </section>
  );
};

export default Warning;