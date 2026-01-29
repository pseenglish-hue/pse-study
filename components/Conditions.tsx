import React from 'react';

const Conditions: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-14" id="conditions">
      <h2 className="text-3xl font-extrabold mb-6 text-[#1f2d2a]">참여 조건 (꼭 확인해주세요)</h2>

      <div className="space-y-4">
        {[
          "① 오프라인 오전 스터디(10:30 ~ 12:30) 전용",
          "② 신청 후 환불 불가 / 중도 포기 불가",
          "③ 각 반 정원 6명, 선착순 마감",
          "④ 단어시험 누적 복습 · 사다리 암기 매일 필수"
        ].map((text, idx) => (
          <div key={idx} className="bg-[#eef6f2] rounded-[1.25rem] p-5 font-medium text-[#1f2d2a]">
            {text}
          </div>
        ))}
        <div className="bg-[#eef6f2] rounded-[1.25rem] p-5 font-bold text-red-600">
          ⑤ 결석 · 지각 · 조퇴 불가 (일정표 필수 확인)
        </div>
      </div>
    </section>
  );
};

export default Conditions;