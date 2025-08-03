import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, Maximize2, Clock, BookOpen } from 'lucide-react';
import ModEdMapSVG from '../components/SVGs/ModEdMapSVG.js';

const ModEdMapPage: React.FC = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const modalEdCategories = [
    {
      title: 'Past Ability',
      modals: ['Could', 'Was/Were able to'],
      description: 'Express past ability and capability',
      examples: [
        'I could swim when I was young.',
        'She was able to solve the problem.',
        'They could speak French fluently.'
      ],
      color: 'bg-[#EEF2FF] text-[#4F46E5] border-[#4F46E5]'
    },
    {
      title: 'Past Permission',
      modals: ['Could', 'Was/Were allowed to'],
      description: 'Express past permission and authorization',
      examples: [
        'Students could leave early on Fridays.',
        'We were allowed to use calculators.',
        'He could park in the staff area.'
      ],
      color: 'bg-[#FFF7ED] text-[#F59E0B] border-[#F59E0B]'
    },
    {
      title: 'Past Possibility',
      modals: ['Could have', 'Might have', 'May have'],
      description: 'Express past possibility and speculation',
      examples: [
        'It could have been different.',
        'She might have forgotten.',
        'They may have already left.'
      ],
      color: 'bg-[#F0FDF4] text-[#10B981] border-[#10B981]'
    },
    {
      title: 'Past Obligation',
      modals: ['Had to', 'Should have', 'Ought to have'],
      description: 'Express past obligation and advice',
      examples: [
        'I had to work late yesterday.',
        'You should have called earlier.',
        'We ought to have prepared better.'
      ],
      color: 'bg-[#FEF2F2] text-[#EF4444] border-[#EF4444]'
    },
    {
      title: 'Past Deduction',
      modals: ['Must have', 'Can\'t have', 'Couldn\'t have'],
      description: 'Express logical deduction about the past',
      examples: [
        'He must have been tired.',
        'She can\'t have known about it.',
        'They couldn\'t have finished so quickly.'
      ],
      color: 'bg-[#F3E8FF] text-[#8B5CF6] border-[#8B5CF6]'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                to="/tense-map" 
                className="flex items-center space-x-2 text-[#6B7280] hover:text-[#4F46E5] transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Tense Map</span>
              </Link>
              <div className="h-6 w-px bg-[#E5E7EB]"></div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827] flex items-center">
                <Clock className="h-8 w-8 mr-3 text-[#4F46E5]" />
                Past Modal Verbs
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
                Past modal verbs express attitudes about past actions and events. They help convey ability, 
                permission, possibility, obligation, and deduction in past contexts.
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
                <h2 className="text-lg font-semibold text-[#111827]">Past Modal Verbs Map - Fullscreen</h2>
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
              isFullscreen ? 'flex-1 overflow-hidden' : 'min-h-[600px] mb-8'
            }`}>
              <div className={`p-6 ${isFullscreen ? 'h-full' : ''}`}>
                <div className={`${isFullscreen ? 'h-full flex items-center justify-center' : 'text-center'}`}>
                  <ModEdMapSVG />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Past Modal Categories */}
      {!isFullscreen && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#111827] mb-4">Past Modal Categories</h2>
            <p className="text-[#6B7280]">
              Explore different categories of past modal verbs and their specific usage patterns.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {modalEdCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[#111827]">{category.title}</h3>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium border ${category.color}`}>
                    Past
                  </div>
                </div>
                
                <p className="text-[#6B7280] mb-4">{category.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {category.modals.map((modal, modalIndex) => (
                    <span
                      key={modalIndex}
                      className="px-3 py-1 bg-[#F3F4F6] text-[#374151] rounded-full text-sm font-medium"
                    >
                      {modal}
                    </span>
                  ))}
                </div>
                
                <div className="space-y-2 mb-4">
                  <h4 className="text-sm font-medium text-[#111827]">Examples:</h4>
                  {category.examples.slice(0, 2).map((example, exIndex) => (
                    <p key={exIndex} className="text-sm text-[#374151] italic">
                      "'{example}'"
                    </p>
                  ))}
                </div>
                
                <Link
                  to={`/course/${category.title.toLowerCase().replace(/ /g, '-')}-past`}
                  className="inline-flex items-center text-[#4F46E5] hover:text-[#3730A3] font-medium transition-colors"
                >
                  Study Category
                  <ArrowLeft className="h-4 w-4 ml-1 rotate-180" />
                </Link>
              </div>
            ))}
          </div>

          {/* Grammar Rules */}
          <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6">
            <h3 className="text-xl font-semibold text-[#111827] mb-6 flex items-center">
              <BookOpen className="h-6 w-6 mr-2 text-[#4F46E5]" />
              Key Grammar Rules
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-[#111827] mb-3">Formation Patterns:</h4>
                <ul className="space-y-2 text-sm text-[#6B7280]">
                  <li>• Modal + have + past participle</li>
                  <li>• Could/Would + base verb (past context)</li>
                  <li>• Had to + base verb (past obligation)</li>
                  <li>• Was/Were able to + base verb</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium text-[#111827] mb-3">Common Uses:</h4>
                <ul className="space-y-2 text-sm text-[#6B7280]">
                  <li>• Expressing regret or criticism</li>
                  <li>• Making deductions about the past</li>
                  <li>• Talking about past ability</li>
                  <li>• Describing unrealized possibilities</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModEdMapPage;
