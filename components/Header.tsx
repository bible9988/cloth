
import React from 'react';

const Header: React.FC = () => (
  <header className="text-center p-6 border-b border-gray-700 w-full">
    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-600">
      AI 의상 합성기
    </h1>
    <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">
      캐릭터에 생명을 불어넣으세요. 이미지를 업로드하고, 의상을 묘사하면 AI가 캐릭터에게 옷을 입혀줍니다.
    </p>
  </header>
);

export default Header;