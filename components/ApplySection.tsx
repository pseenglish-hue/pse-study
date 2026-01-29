import React, { useState, useEffect } from 'react';

const ApplySection: React.FC = () => {
  // Target: 2026-02-02 11:00:00 KST
  const TARGET_DATE_ISO = "2026-02-02T11:00:00+09:00";
  
  const [timerText, setTimerText] = useState("계산 중…");
  
  useEffect(() => {
    const calculateTimeLeft = () => {
      const deadline = new Date(TARGET_DATE_ISO).getTime();
      const now = Date.now();
      const diff = deadline - now;

      if (diff <= 0) {
        setTimerText("지금 신청 가능!");
        return;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      // Removed "남음" as per request
      setTimerText(`${days}일 ${hours}시간 ${minutes}분 ${seconds}초`);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="apply" className="max-w-6xl mx-auto px-4 py-32 text-center">
      <h2 className="text-3xl font-extrabold mb-4 text-[#1f2d2a]">
        신청 오픈까지 남은 시간
      </h2>
      <p id="timer" className="timer-highlight mb-12 tabular-nums">
        {timerText}
      </p>

      <a
        href="https://forms.gle/VtbyVRbJoBam9hCg6"
        target="_blank"
        rel="noopener noreferrer"
        className="holo inline-block px-16 py-6 rounded-2xl text-xl font-extrabold shadow-lg"
      >
        제대로 영어 공부 도전하기
      </a>
    </section>
  );
};

export default ApplySection;