import React, { useState, useCallback, useRef } from 'react';
import { UploadIcon } from './Icons';
import LoadingSpinner from './LoadingSpinner';

interface UploadScreenProps {
  onGenerate: (imageFile: File, dishName: string) => void;
  isLoading: boolean;
  error: string | null;
}

const UploadScreen: React.FC<UploadScreenProps> = ({ onGenerate, isLoading, error }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dishName, setDishName] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0];
      if (['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        setImageFile(file);
        setPreviewUrl(URL.createObjectURL(file));
      } else {
        alert('Please upload a valid image file (JPEG, PNG, WEBP).');
      }
    }
  }, []);

  const handleDrag = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragOver(true);
    } else if (e.type === 'dragleave') {
      setDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    handleFileChange(e.dataTransfer.files);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (imageFile) {
      onGenerate(imageFile, dishName);
    }
  };

  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg transition-all animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Find a Recipe with a Photo</h2>
        <p className="mt-2 text-gray-600">Spotted a delicious dish? Upload its picture to get the recipe instantly.</p>
      </div>
      
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="image-upload" className="font-semibold text-gray-700">1. Upload an Image</label>
          <label 
            htmlFor="image-upload-input"
            className={`relative block w-full h-64 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${dragOver ? 'border-amber-500 bg-amber-50' : 'border-gray-300 bg-gray-50 hover:border-gray-400'}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input 
              ref={fileInputRef}
              id="image-upload-input" 
              type="file" 
              accept="image/jpeg,image/png,image/webp" 
              className="sr-only" 
              onChange={(e) => handleFileChange(e.target.files)}
              disabled={isLoading}
            />
            {previewUrl ? (
              <img src={previewUrl} alt="Preview" className="w-full h-full object-cover rounded-xl" />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <UploadIcon className="w-12 h-12 mb-2" />
                <span className="font-medium">Drag & drop or click to upload</span>
                <span className="text-sm">JPEG, PNG, or WEBP</span>
              </div>
            )}
          </label>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="dishName" className="font-semibold text-gray-700">2. What's the dish called? (Optional)</label>
          <input
            id="dishName"
            type="text"
            value={dishName}
            onChange={(e) => setDishName(e.target.value)}
            placeholder="e.g., Spaghetti Carbonara"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-shadow"
            disabled={isLoading}
          />
        </div>
        
        <button
          type="submit"
          disabled={!imageFile || isLoading}
          className="w-full bg-amber-500 text-white font-bold py-4 px-4 rounded-lg hover:bg-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-500 focus:ring-opacity-50 transition-all duration-300 ease-in-out disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-md hover:shadow-lg disabled:shadow-none"
        >
          {isLoading ? (
            <>
              <LoadingSpinner />
              <span>Generating Recipe...</span>
            </>
          ) : (
            <span>Generate Recipe</span>
          )}
        </button>
      </form>
    </div>
  );
};

export default UploadScreen;
