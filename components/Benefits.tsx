import React from 'react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      title: "💎 프리미엄 조 편성",
      desc: <>같은 목표를 가진 조원으로 고정 구성<br />책임감과 몰입도가 자연스럽게 유지됩니다.</>
    },
    {
      title: "📚 누적 관리 시스템",
      desc: <>단어시험과 사다리 문장을 누적으로 복습하며<br />공부한 내용이 실력으로 쌓이도록 설계되어 있습니다.</>
    },
    {
      title: "👀 매일 밀착 체크",
      desc: <>선생님이 직접 확인하고 관리하여<br />대충 넘어갈 수 없는 공부 환경을 만듭니다.</>
    }
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-28">
      <div className="text-center mb-14">
        <h2 className="section-title text-3xl font-extrabold text-[#1f2d2a]">
          프리미엄 스터디 혜택
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {benefits.map((item, idx) => (
          <div key={idx} className="card p-10 benefit hover-up cursor-default">
            <h3 className="text-2xl font-extrabold mb-4 text-[#1f2d2a]">{item.title}</h3>
            <p className="text-[#1f2d2a] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;