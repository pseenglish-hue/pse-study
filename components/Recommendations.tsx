import React from 'react';

const Recommendations: React.FC = () => {
  const items = [
    <>✔ <span className="em">혼자 하면 흐지부지</span> 되는 사람</>,
    <>✔ <span className="em">강한 관리와 규칙</span>이 필요한 사람</>,
    <>✔ 영어를 <span className="em">“제대로”</span> 해보고 싶은 사람</>,
    <>✔ <span className="em">짧은 시간에 몰입</span>해서 공부하고 싶은 사람</>
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-28">
      <div className="text-center mb-12">
        <h2 className="section-title text-3xl font-extrabold text-[#1f2d2a]">
          이런 분께 추천해요
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {items.map((content, idx) => (
          <div key={idx} className="card recommend-item hover-up p-6 font-medium text-[#1f2d2a]">
            {content}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Recommendations;