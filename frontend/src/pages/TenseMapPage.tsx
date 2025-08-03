import React, { useState } from 'react';
import { ArrowLeft, Info, Maximize2, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import TenseMapSVG from '../components/SVGs/TenseMapSVG.js';

const TenseMapPage: React.FC = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const resetView = () => {
    // Logic to reset the map view can be implemented here
    console.log('Resetting view...');
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="flex items-center space-x-2 text-[#6B7280] hover:text-[#4F46E5] transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Home</span>
              </Link>
              <div className="h-6 w-px bg-[#E5E7EB]"></div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                Interactive Tense Map
              </h1>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowInfo(!showInfo)}
                className={`p-2 rounded-md transition-colors ${
                  showInfo 
                    ? 'bg-[#4F46E5] text-white' 
                    : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                }`}
                title="Toggle Information"
              >
                <Info className="h-5 w-5" />
              </button>
              <button
                onClick={resetView}
                className="p-2 rounded-md bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] transition-colors"
                title="Reset View"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-md bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] transition-colors"
                title="Toggle Fullscreen"
              >
                <Maximize2 className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          {showInfo && (
            <div className="mt-4 p-4 bg-[#EEF2FF] rounded-lg border border-[#C7D2FE]">
              <p className="text-[#4338CA] text-sm">
                Click on different sections of the tense map to explore specific tenses. 
                Each area represents a different tense category with interactive examples and exercises.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-white' : 'py-8'}`}>
        <div className={`${isFullscreen ? 'h-full' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}`}>
          <div className={`${isFullscreen ? 'h-full flex flex-col' : ''}`}>
            {isFullscreen && (
              <div className="flex justify-between items-center p-4 border-b border-[#E5E7EB]">
                <h2 className="text-lg font-semibold text-[#111827]">Interactive Tense Map - Fullscreen</h2>
                <button
                  onClick={toggleFullscreen}
                  className="p-2 rounded-md bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] transition-colors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </div>
            )}
            
            {/* Map Container */}
            <div className={`bg-white rounded-lg shadow-lg border border-[#E5E7EB] ${
              isFullscreen ? 'flex-1 overflow-hidden' : 'min-h-[600px]'
            }`}>
              <div className={`p-6 ${isFullscreen ? 'h-full' : ''}`}>
                <div className={`${isFullscreen ? 'h-full flex items-center justify-center' : 'text-center'}`}>
                  <TenseMapSVG />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Hints */}
      {!isFullscreen && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6 text-center">
              <div className="w-12 h-12 bg-[#EEF2FF] rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-[#4F46E5] font-semibold">1</span>
              </div>
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Explore Tenses</h3>
              <p className="text-[#6B7280] text-sm">
                Click on different sections of the map to learn about specific English tenses.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6 text-center">
              <div className="w-12 h-12 bg-[#FFF7ED] rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-[#F59E0B] font-semibold">2</span>
              </div>
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Interactive Learning</h3>
              <p className="text-[#6B7280] text-sm">
                Each tense section provides examples, rules, and practice exercises.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6 text-center">
              <div className="w-12 h-12 bg-[#F0FDF4] rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-[#10B981] font-semibold">3</span>
              </div>
              <h3 className="text-lg font-semibold text-[#111827] mb-2">Track Progress</h3>
              <p className="text-[#6B7280] text-sm">
                Monitor your understanding and mastery of each tense category.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TenseMapPage;