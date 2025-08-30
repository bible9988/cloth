
import React from 'react';

interface ResultDisplayProps {
  originalImage: string | null;
  generatedImage: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, generatedImage }) => {
  if (!generatedImage) {
    return null;
  }

  return (
    <div className="mt-4 w-full">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-200">합성 결과</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-3 text-gray-400">원본</h3>
          {originalImage && <img src={originalImage} alt="원본 캐릭터" className="rounded-lg shadow-lg w-full object-contain max-h-[70vh]" />}
        </div>
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-3 text-gray-400">합성본</h3>
          <img src={generatedImage} alt="의상이 합성된 캐릭터" className="rounded-lg shadow-lg w-full object-contain max-h-[70vh]" />
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;