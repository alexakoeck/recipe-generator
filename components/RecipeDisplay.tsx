import React, { useState, useRef, useEffect } from 'react';
import type { Recipe } from '../types';
import { DownloadIcon, RetryIcon, BackIcon, ShoppingCartIcon, RecipeBookIcon } from './Icons';
import LoadingSpinner from './LoadingSpinner';

// Tell TypeScript that these libraries are loaded globally from index.html
declare var jspdf: any;
declare var html2canvas: any;


interface RecipeDisplayProps {
  recipe: Recipe;
  originalImage?: File;
  onTryAgain: () => void;
  onReset: () => void;
  isRegenerating: boolean;
}

type ActiveTab = 'recipe' | 'shoppingList';

const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe, originalImage, onTryAgain, onReset, isRegenerating }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('recipe');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const pdfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (originalImage) {
      const url = URL.createObjectURL(originalImage);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [originalImage]);

  const handleDownloadPdf = () => {
    if (pdfRef.current) {
      // Temporarily set tab to recipe for PDF generation
      const currentTab = activeTab;
      setActiveTab('recipe');
      
      setTimeout(() => {
        const { jsPDF } = jspdf;
        const input = pdfRef.current;
        if (!input) return;

        html2canvas(input, { scale: 2 }).then((canvas: any) => {
          const imgData = canvas.toDataURL('image/png');
          const pdf = new jsPDF('p', 'mm', 'a4');
          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = pdf.internal.pageSize.getHeight();
          const canvasWidth = canvas.width;
          const canvasHeight = canvas.height;
          const ratio = canvasWidth / canvasHeight;
          const imgWidth = pdfWidth - 20; // with margin
          const imgHeight = imgWidth / ratio;
          
          let heightLeft = imgHeight;
          let position = 10; // top margin
          
          pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
          heightLeft -= pdfHeight;

          while (heightLeft >= 0) {
            position = heightLeft - imgHeight + 10;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
            heightLeft -= pdfHeight;
          }
          pdf.save(`${recipe.title.replace(/\s/g, '_')}.pdf`);
          setActiveTab(currentTab);
        });
      }, 100);
    }
  };

  const TabButton = ({ tab, children }: { tab: ActiveTab; children: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
        activeTab === tab ? 'bg-amber-500 text-white shadow' : 'text-gray-600 hover:bg-amber-100'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-white rounded-2xl shadow-xl w-full mx-auto animate-fade-in-up overflow-hidden">
      <div className="p-4 sm:p-6 bg-gray-50 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <button onClick={onReset} className="flex items-center gap-2 text-sm text-amber-600 hover:underline font-semibold mb-2">
            <BackIcon className="w-4 h-4" />
            New Recipe
          </button>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{recipe.title}</h2>
          <p className="mt-1 text-gray-600 text-sm sm:text-base">{recipe.description}</p>
        </div>
        <div className="flex gap-2 self-end sm:self-center flex-shrink-0">
          <button onClick={onTryAgain} disabled={isRegenerating} className="p-2 bg-white border border-gray-300 rounded-full text-gray-600 hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-wait">
            {isRegenerating ? <LoadingSpinner className="w-5 h-5 text-amber-500" /> : <RetryIcon className="w-5 h-5" />}
          </button>
          <button onClick={handleDownloadPdf} className="p-2 bg-white border border-gray-300 rounded-full text-gray-600 hover:bg-gray-100 transition">
            <DownloadIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/3 p-6 border-b md:border-b-0 md:border-r border-gray-200">
            {imageUrl && <img src={imageUrl} alt={recipe.title} className="w-full rounded-lg shadow-md aspect-square object-cover" />}
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Prep</p>
                    <p className="font-semibold text-gray-800">{recipe.prepTime}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Cook</p>
                    <p className="font-semibold text-gray-800">{recipe.cookTime}</p>
                </div>
                 <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Serves</p>
                    <p className="font-semibold text-gray-800">{recipe.servings}</p>
                </div>
            </div>
        </div>

        <div className="md:w-2/3 p-6">
          <div className="flex gap-2 mb-4 p-1 bg-gray-100 rounded-full">
            <TabButton tab="recipe"><RecipeBookIcon className="w-5 h-5" /> Recipe</TabButton>
            <TabButton tab="shoppingList"><ShoppingCartIcon className="w-5 h-5" /> Shopping List</TabButton>
          </div>
          
          <div ref={pdfRef} className="bg-white">
            {/* We render both but hide one for PDF generation, but for UI we conditionally render */}
            <div className={`${activeTab === 'recipe' ? 'block' : 'hidden'}`}>
                <h3 className="text-xl font-bold mb-3 text-gray-800 border-b pb-2">Ingredients</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 marker:text-amber-500">
                    {recipe.ingredients.map((item, index) => <li key={index}>{item}</li>)}
                </ul>

                <h3 className="text-xl font-bold mt-6 mb-3 text-gray-800 border-b pb-2">Instructions</h3>
                <ol className="space-y-4 text-gray-700">
                    {recipe.instructions.map((step, index) => (
                        <li key={index} className="flex gap-3">
                            <span className="flex-shrink-0 bg-amber-500 text-white font-bold w-6 h-6 text-sm flex items-center justify-center rounded-full">{index + 1}</span>
                            <span>{step}</span>
                        </li>
                    ))}
                </ol>
            </div>
            
            <div className={`${activeTab === 'shoppingList' ? 'block' : 'hidden'}`}>
                 <h3 className="text-xl font-bold mb-3 text-gray-800 border-b pb-2">Shopping List</h3>
                 <div className="space-y-4">
                 {/* FIX: Replaced Object.entries with Object.keys to be more type-safe when iterating over an object with an index signature. This resolves a cascading type error that was causing issues throughout the component. */}
                 {Object.keys(recipe.shoppingList).map((category) => {
                    const items = recipe.shoppingList[category];
                    if (items && items.length > 0) {
                      return (
                        <div key={category}>
                          <h4 className="font-bold text-gray-700">{category}</h4>
                          <ul className="mt-2 space-y-2">
                            {items.map((item, index) => (
                              <li key={index}>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                  <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-amber-500 focus:ring-amber-500" />
                                  <span className="text-gray-700 group-has-[:checked]:line-through group-has-[:checked]:text-gray-400 transition-colors">{item}</span>
                                </label>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    }
                    return null;
                  })}
                 </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDisplay;