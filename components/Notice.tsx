import React from 'react';

const Notice: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-28">
      <h2 className="section-title text-3xl font-extrabold mb-10 text-[#1f2d2a]">유의 사항</h2>

      <ul className="card p-8 list-disc pl-10 space-y-3 text-[#1f2d2a]">
        <li>
          본 스터디는 오프라인 오전 스터디(10:30 ~ 12:30) 전용입니다.<br />
          <span className="text-sm opacity-80">&gt; Morning 후스터디, Afternoon 전스터디만 참여하실 수 있습니다.</span>
        </li>
        <li>신청 후 환불이 불가하며, 중도 포기 또한 허용되지 않습니다.</li>
        <li>각 반마다 정원 6명으로 제한되며, 선착순 마감됩니다.</li>
        <li>단어시험 누적 복습 / 사다리 암기 체크 등 매일 참여가 필수입니다.</li>
        <li><b>프리미엄 스터디 신청 시, 결석 · 지각 · 조퇴가 불가능합니다.</b></li>
      </ul>
    </section>
  );
};

export default Notice;