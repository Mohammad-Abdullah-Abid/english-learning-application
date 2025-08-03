import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, Maximize2, GitBranch, HelpCircle } from 'lucide-react';
import CondMapSVG from '../components/SVGs/CondMapSVG.js';

const ConditionalTensesPage: React.FC = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const conditionalTypes = [
    {
      type: 'Zero Conditional',
      structure: 'If + present simple, present simple',
      usage: 'General truths, scientific facts',
      example: 'If you heat water to 100°C, it boils.',
      explanation: 'Used for facts that are always true',
      color: 'bg-[#EEF2FF] text-[#4F46E5] border-[#4F46E5]',
      courseId: 'zero-conditional'
    },
    {
      type: 'First Conditional',
      structure: 'If + present simple, will + base verb',
      usage: 'Real future possibilities',
      example: 'If it rains tomorrow, I will stay home.',
      explanation: 'Used for likely future situations',
      color: 'bg-[#FFF7ED] text-[#F59E0B] border-[#F59E0B]',
      courseId: 'first-conditional'
    },
    {
      type: 'Second Conditional',
      structure: 'If + past simple, would + base verb',
      usage: 'Unreal present situations',
      example: 'If I had more money, I would travel the world.',
      explanation: 'Used for hypothetical present situations',
      color: 'bg-[#F0FDF4] text-[#10B981] border-[#10B981]',
      courseId: 'second-conditional'
    },
    {
      type: 'Third Conditional',
      structure: 'If + past perfect, would have + past participle',
      usage: 'Unreal past situations',
      example: 'If I had studied harder, I would have passed the exam.',
      explanation: 'Used for hypothetical past situations',
      color: 'bg-[#FEF2F2] text-[#EF4444] border-[#EF4444]',
      courseId: 'third-conditional'
    },
    {
      type: 'Mixed Conditionals',
      structure: 'Various combinations',
      usage: 'Mixed time references',
      example: 'If I had studied medicine, I would be a doctor now.',
      explanation: 'Combines different time periods',
      color: 'bg-[#F3E8FF] text-[#8B5CF6] border-[#8B5CF6]',
      courseId: 'mixed-conditionals'
    }
  ];

  const usageExamples = [
    {
      situation: 'Making predictions',
      conditional: 'First',
      example: 'If the weather is nice, we will go to the beach.'
    },
    {
      situation: 'Giving advice',
      conditional: 'Second',
      example: 'If I were you, I would apologize.'
    },
    {
      situation: 'Expressing regret',
      conditional: 'Third',
      example: 'If I had known, I would have helped.'
    },
    {
      situation: 'Scientific facts',
      conditional: 'Zero',
      example: 'If you drop something, it falls.'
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
                <GitBranch className="h-8 w-8 mr-3 text-[#4F46E5]" />
                Conditional Sentences Map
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
                Conditional sentences express hypothetical situations and their consequences. 
                They consist of an "if" clause (condition) and a main clause (result). Master these patterns to express complex ideas clearly.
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
                <h2 className="text-lg font-semibold text-[#111827]">Conditional Map - Fullscreen</h2>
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
                  <CondMapSVG />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conditional Types Grid */}
      {!isFullscreen && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#111827] mb-4">Types of Conditionals</h2>
            <p className="text-[#6B7280]">
              Each conditional type serves a specific purpose in expressing different degrees of possibility and time relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {conditionalTypes.map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium border ${item.color}`}>
                    {item.type}
                  </div>
                  <HelpCircle className="h-5 w-5 text-[#6B7280]" />
                </div>
                
                <h3 className="text-lg font-semibold text-[#111827] mb-2">{item.type}</h3>
                <p className="text-sm text-[#6B7280] mb-3 font-mono bg-[#F9FAFB] p-2 rounded">
                  {item.structure}
                </p>
                <p className="text-[#6B7280] mb-3">{item.usage}</p>
                
                <div className="bg-[#EEF2FF] p-3 rounded-lg mb-3">
                  <p className="text-[#4338CA] text-sm font-medium mb-1">Example:</p>
                  <p className="text-[#374151] italic">"{item.example}"</p>
                </div>
                
                <p className="text-sm text-[#6B7280] mb-4">{item.explanation}</p>
                
                <Link
                  to={`/course/${item.courseId}`}
                  className="inline-flex items-center text-[#4F46E5] hover:text-[#3730A3] font-medium transition-colors"
                >
                  Study This Type
                  <ArrowLeft className="h-4 w-4 ml-1 rotate-180" />
                </Link>
              </div>
            ))}
          </div>

          {/* Usage Scenarios */}
          <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6 mb-8">
            <h3 className="text-xl font-semibold text-[#111827] mb-6">Common Usage Scenarios</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {usageExamples.map((usage, index) => (
                <div key={index} className="p-4 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-[#111827]">{usage.situation}</h4>
                    <span className="text-xs bg-[#4F46E5] text-white px-2 py-1 rounded-full">
                      {usage.conditional}
                    </span>
                  </div>
                  <p className="text-[#374151] italic text-sm">"{usage.example}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Reference Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6">
            <h3 className="text-xl font-semibold text-[#111827] mb-6">Quick Reference Chart</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB]">
                    <th className="text-left py-3 px-4 font-medium text-[#111827]">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-[#111827]">If Clause</th>
                    <th className="text-left py-3 px-4 font-medium text-[#111827]">Main Clause</th>
                    <th className="text-left py-3 px-4 font-medium text-[#111827]">Use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#F3F4F6]">
                    <td className="py-3 px-4 font-medium text-[#4F46E5]">Zero</td>
                    <td className="py-3 px-4 text-[#6B7280]">present simple</td>
                    <td className="py-3 px-4 text-[#6B7280]">present simple</td>
                    <td className="py-3 px-4 text-[#6B7280]">General truths</td>
                  </tr>
                  <tr className="border-b border-[#F3F4F6]">
                    <td className="py-3 px-4 font-medium text-[#F59E0B]">First</td>
                    <td className="py-3 px-4 text-[#6B7280]">present simple</td>
                    <td className="py-3 px-4 text-[#6B7280]">will + base verb</td>
                    <td className="py-3 px-4 text-[#6B7280]">Real future possibility</td>
                  </tr>
                  <tr className="border-b border-[#F3F4F6]">
                    <td className="py-3 px-4 font-medium text-[#10B981]">Second</td>
                    <td className="py-3 px-4 text-[#6B7280]">past simple</td>
                    <td className="py-3 px-4 text-[#6B7280]">would + base verb</td>
                    <td className="py-3 px-4 text-[#6B7280]">Unreal present</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-[#EF4444]">Third</td>
                    <td className="py-3 px-4 text-[#6B7280]">past perfect</td>
                    <td className="py-3 px-4 text-[#6B7280]">would have + past participle</td>
                    <td className="py-3 px-4 text-[#6B7280]">Unreal past</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConditionalTensesPage;
