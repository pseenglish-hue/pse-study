import React, { useState, useEffect, useCallback } from 'react';

const Reviews: React.FC = () => {
  const reviews = [
    {
      text: (
        <>
          🧑‍🎓 “<span className="em">사다리 복습</span>을 절대 대충 넘길 수 없어서<br />
          <span className="em">예습·복습을 자연스럽게</span> 하게 됐고,<br />
          <span className="em">말할 때 훨씬 안정감</span>이 생겼어요.”
        </>
      ),
      sub: "Delta 수강생 김O현"
    },
    {
      text: (
        <>
          👩‍💼 “<span className="em">단어를 계속 확인받고</span><br />
          <span className="em">누적해서 복습하는 구조</span>라<br />
          시험 전에 몰아서 하는 공부와는 완전히 달랐어요.<br />
          <span className="em">공부한 게 몸에 남는 느낌</span>이었습니다.”
        </>
      ),
      sub: "Gamma 수강생 이O지"
    },
    {
      text: (
        <>
          👨‍💻 “<span className="em">매일 체크해주는 사람</span>이 있으니까<br />
          <span className="em">집중도 자체가 완전히</span> 달라졌어요.<br />
          <span className="em">공부 밀도</span>가 확실히 높아졌습니다.”
        </>
      ),
      sub: "Beta 수강생 신O수"
    },
    {
      text: (
        <>
          🧑‍🏫 “<span className="em">응용 질문</span>이 부담됐지만<br />
          그 덕분에 <span className="em">수업 내용을 바로 말로</span><br />
          <span className="em">써먹을 수 있게</span> 됐어요.”
        </>
      ),
      sub: "Delta 수강생 박O현"
    },
    {
      text: (
        <>
          🧑‍🎓 “<span className="em">누적 복습 방식</span> 덕분에<br />
          <span className="em">시험 준비가 훨씬 수월</span>했고<br />
          <span className="em">관리받는 공부</span>가 이런 거구나 느꼈어요.”
        </>
      ),
      sub: "Gamma 수강생 최O은"
    },
    {
      text: (
        <>
          👩‍💻 “시간은 빡빡했지만<br />
          한 달이 끝났을 때<br />
          <span className="em">‘나 진짜 열심히 했다’</span>는<br />
          <span className="em">확신이 남았어요.</span>”
        </>
      ),
      sub: "Beta 수강생 정O아"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const prevReview = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, [reviews.length]);

  useEffect(() => {
    const interval = setInterval(nextReview, 6500);
    return () => clearInterval(interval);
  }, [nextReview]);

  return (
    <section className="max-w-6xl mx-auto px-4 py-28">
      <div className="text-center mb-14">
        <h2 className="section-title text-3xl font-extrabold text-[#1f2d2a]">
          실제 참여 후기
        </h2>
      </div>

      <div className="relative overflow-hidden group">
        <div 
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {reviews.map((item, idx) => (
            <div key={idx} className="min-w-full px-4">
              <div className="card p-8 review hover-up cursor-default">
                <div className="text-xl text-[#1f2d2a] font-medium leading-relaxed">
                  {item.text}
                </div>
                <p className="mt-4 text-sm text-[#1f2d2a] opacity-70">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button 
          onClick={prevReview}
          className="review-nav absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full flex items-center justify-center z-10 text-[#1f2d2a]"
          aria-label="Previous review"
        >
          ◀
        </button>
        <button 
          onClick={nextReview}
          className="review-nav absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full flex items-center justify-center z-10 text-[#1f2d2a]"
          aria-label="Next review"
        >
          ▶
        </button>
      </div>
    </section>
  );
};

export default Reviews;