import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-24 text-center">
      <h1 className="hero-title">
        <span className="hero-sub">프린서플 어학원</span>
        <span className="hero-main">프리미엄 스터디 모집</span>
      </h1>

      <p className="text-xl leading-relaxed mb-10 text-[#1f2d2a]">
        영어 공부를 <b>집중해서, 제대로</b> 끝내고 싶은<br />
        프리미엄 어학원 학생들을 위한<br />
        <b>관리형 프리미엄 스터디</b>
      </p>

      <div className="badge-wrap mb-12">
        <span className="badge pill pop delay-1">각 반 6명</span>
        <span className="badge pill pop delay-2">오프라인 오전</span>
        <span className="badge pill pop delay-3">밀착 관리</span>
      </div>

      <div className="card hero-review max-w-3xl mx-auto p-8">
        <p className="review-text text-[#1f2d2a]">
          🧑‍🏫 “<span className="em">매일 사다리 체크</span>가 부담이 되기는 했는데,<br />
          그 <span className="em">부담이 있어야 공부가 된다</span>는 걸 느꼈어요.<br />
          <span className="em">수업 내용</span>을 훨씬 더 잘 이해하고<br />
          <span className="em">말로 바로 써먹을 수 있게</span> 정리되는 느낌이었습니다.”
        </p>
        <p className="mt-4 text-sm text-[#1f2d2a] opacity-70">Delta 수강생 박O현</p>
      </div>
    </section>
  );
};

export default Hero;