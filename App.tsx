import React, { useState, useCallback } from 'react';
import UploadScreen from './components/UploadScreen';
import RecipeDisplay from './components/RecipeDisplay';
import { generateRecipeFromImage } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import type { Recipe } from './types';
import { Header, Footer } from './components/Header';

type View = 'upload' | 'result';

const App: React.FC = () => {
  const [view, setView] = useState<View>('upload');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [recipeData, setRecipeData] = useState<Recipe | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastSubmission, setLastSubmission] = useState<{ imageFile: File; dishName: string } | null>(null);

  const handleGenerateRecipe = useCallback(async (imageFile: File, dishName: string) => {
    setIsLoading(true);
    setError(null);
    setLastSubmission({ imageFile, dishName });

    try {
      const base64Image = await fileToBase64(imageFile);
      const mimeType = imageFile.type;

      const result = await generateRecipeFromImage(base64Image, mimeType, dishName);
      setRecipeData(result);
      setView('result');
    } catch (err) {
      console.error(err);
      setError('Sorry, we couldn\'t generate a recipe from that image. Please try another one.');
      setView('upload');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleTryAgain = useCallback(() => {
    if (lastSubmission) {
      handleGenerateRecipe(lastSubmission.imageFile, lastSubmission.dishName);
    }
  }, [lastSubmission, handleGenerateRecipe]);

  const handleReset = () => {
    setView('upload');
    setRecipeData(null);
    setError(null);
    setLastSubmission(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-amber-50/50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          {view === 'upload' && (
            <UploadScreen onGenerate={handleGenerateRecipe} isLoading={isLoading} error={error} />
          )}
          {view === 'result' && recipeData && (
            <RecipeDisplay 
              recipe={recipeData} 
              originalImage={lastSubmission?.imageFile}
              onTryAgain={handleTryAgain} 
              onReset={handleReset}
              isRegenerating={isLoading}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
