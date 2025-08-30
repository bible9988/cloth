
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import Spinner from './components/Spinner';
import { synthesizeClothing } from './services/geminiService';
import { UploadIcon } from './components/Icon';

const App: React.FC = () => {
  const [characterImageFile, setCharacterImageFile] = useState<File | null>(null);
  const [characterImagePreview, setCharacterImagePreview] = useState<string | null>(null);
  const [clothingImageFile, setClothingImageFile] = useState<File | null>(null);
  const [clothingImagePreview, setClothingImagePreview] = useState<string | null>(null);
  
  const [clothingPrompt, setClothingPrompt] = useState<string>("세련된 빨간 가죽 자켓");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (
    file: File, 
    setFile: React.Dispatch<React.SetStateAction<File | null>>, 
    setPreview: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    setFile(file);
    setGeneratedImage(null);
    setError(null);
    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);
  };

  const handleCharacterImageChange = useCallback((file: File) => {
    handleImageChange(file, setCharacterImageFile, setCharacterImagePreview);
  }, []);

  const handleClothingImageChange = useCallback((file: File) => {
    handleImageChange(file, setClothingImageFile, setClothingImagePreview);
  }, []);
  
  const handleSynthesize = async () => {
    if (!characterImageFile || !clothingImageFile) {
      setError("캐릭터와 의상 이미지를 모두 업로드해주세요.");
      return;
    }
    if (!clothingPrompt.trim()) {
      setError("합성에 대한 설명을 입력해주세요.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await synthesizeClothing(characterImageFile, clothingImageFile, clothingPrompt);
      if (result.imageUrl) {
        setGeneratedImage(result.imageUrl);
      } else {
        setError("AI가 이미지를 생성하지 못했습니다. 안전상의 이유로 요청이 거부될 수 있습니다. 다른 프롬프트나 이미지를 시도해보세요.");
      }
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("알 수 없는 오류가 발생했습니다.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonDisabled = isLoading || !characterImageFile || !clothingImageFile;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-grow w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
          {/* Controls Column */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            
            <div className="w-full p-6 bg-gray-800/50 rounded-lg shadow-xl border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 text-center text-gray-200">1. 파일 업로드</h2>
              <div className="flex flex-col gap-4">
                <ImageUploader 
                  title="캐릭터"
                  previewUrl={characterImagePreview} 
                  onImageChange={handleCharacterImageChange} 
                />
                <ImageUploader 
                  title="의상 아이템"
                  previewUrl={clothingImagePreview} 
                  onImageChange={handleClothingImageChange} 
                />
              </div>
            </div>
            
            <div className="w-full p-6 bg-gray-800/50 rounded-lg shadow-xl border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 text-center text-gray-200">2. 지시사항 추가</h2>
              <textarea
                value={clothingPrompt}
                onChange={(e) => setClothingPrompt(e.target.value)}
                placeholder="예: 자켓을 파란색으로 만들어주세요"
                className="w-full p-3 bg-gray-900 border border-gray-600 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 resize-none"
                rows={3}
              />
            </div>
            
            <button
              onClick={handleSynthesize}
              disabled={isButtonDisabled}
              className={`w-full py-3 px-6 text-lg font-bold rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 ${
                isButtonDisabled
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg hover:shadow-purple-500/50'
              }`}
            >
              {isLoading ? '합성 중...' : '의상 합성하기'}
            </button>
          </div>

          {/* Result Column */}
          <div className="lg:col-span-2 flex flex-col items-center justify-start p-6 bg-gray-800/50 rounded-lg shadow-xl border border-gray-700 min-h-[50vh]">
              {isLoading && (
                <div className="flex flex-col items-center justify-center h-full w-full">
                  <Spinner />
                  <p className="mt-4 text-gray-400">이미지를 합성하는 중입니다. 잠시만 기다려주세요...</p>
                </div>
              )}
              {error && !isLoading &&(
                <div className="w-full p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
                  <p><strong className="font-bold">오류:</strong> {error}</p>
                </div>
              )}
              {!isLoading && !generatedImage && !error && (
                <div className="flex flex-col items-center justify-center text-center text-gray-500 h-full w-full">
                  <UploadIcon className="h-24 w-24 text-gray-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-400">결과가 여기에 표시됩니다</h3>
                  <p className="mt-2 max-w-sm">캐릭터와 의상 아이템을 업로드하고 '의상 합성하기'를 클릭하여 결과를 확인하세요.</p>
                </div>
              )}
              <ResultDisplay originalImage={characterImagePreview} generatedImage={generatedImage} />
          </div>

        </div>
      </main>
      <footer className="w-full text-center p-4 text-sm text-gray-500 border-t border-gray-800 mt-8">
        Powered by Google Gemini API
      </footer>
    </div>
  );
};

export default App;