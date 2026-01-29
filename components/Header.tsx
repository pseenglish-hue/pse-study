import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-[#eef6f2]">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="https://i.imgur.com/W6sfkrl.png" alt="프린서플 어학원 로고" className="h-8 w-auto" />
          <span className="bg-[#2f6f5e]/10 text-[#2f6f5e] px-3 py-1 rounded-full text-sm font-bold">
            2월 2일(월) 오전 11시 오픈
          </span>
        </div>
        <a 
          href="#apply" 
          className="text-sm font-semibold underline decoration-[#2f6f5e]/30 hover:decoration-[#2f6f5e] transition-colors text-[#1f2d2a]"
        >
          신청하기
        </a>
      </div>
    </header>
  );
};

export default Header;