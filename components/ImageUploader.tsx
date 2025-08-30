
import React, { useRef } from 'react';
import { UploadIcon } from './Icon';

interface ImageUploaderProps {
  previewUrl: string | null;
  onImageChange: (file: File) => void;
  title: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ previewUrl, onImageChange, title }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageChange(event.target.files[0]);
    }
  };

  const handleContainerClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <h3 className="text-md font-semibold mb-2 text-gray-300 text-center">{title}</h3>
      <div
        className="w-full bg-gray-800 rounded-lg border-2 border-dashed border-gray-600 hover:border-purple-500 transition-colors duration-300 p-4 cursor-pointer text-center"
        onClick={handleContainerClick}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/png, image/jpeg, image/webp"
          className="hidden"
          aria-label={`${title} 업로드`}
        />
        {previewUrl ? (
          <img src={previewUrl} alt={`${title} 미리보기`} className="mx-auto max-h-40 rounded-md object-contain" />
        ) : (
          <div className="flex flex-col items-center justify-center py-6">
            <UploadIcon className="h-10 w-10 text-gray-500 mb-2" />
            <p className="text-gray-400 text-sm">
              <span className="font-semibold text-purple-400">클릭하여 업로드</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG, 또는 WEBP</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;