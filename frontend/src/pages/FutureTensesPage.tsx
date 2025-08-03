import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, Maximize2, Clock, TrendingUp } from 'lucide-react';
import FutureMapSVG from '../components/SVGs/FutureMapSVG.js';

const FutureTensesPage: React.FC = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const futureTenses = [
    {
      tense: 'Simple Future (Will)',
      structure: 'will + base verb',
      usage: 'Spontaneous decisions, predictions, promises',
      examples: [
        "I will help you with that.",
        "It will rain tomorrow.",
        "She will be 30 next year."
      ],
      color: 'bg-[#EEF2FF] text-[#4F46E5] border-[#4F46E5]',
      courseId: 'simple-future'
    },
    {
      tense: 'Future Continuous',
      structure: 'will + be + -ing',
      usage: 'Actions in progress at a specific future time',
      examples: [
        "I will be working at 9 PM.",
        "They will be traveling next week.",
        "She will be studying when you call."
      ],
      color: 'bg-[#FFF7ED] text-[#F59E0B] border-[#F59E0B]',
      courseId: 'future-continuous'
    },
    {
      tense: 'Future Perfect',
      structure: 'will + have + past participle',
      usage: 'Actions completed before a future time',
      examples: [
        "I will have finished by 6 PM.",
        "They will have arrived by then.",
        "She will have graduated next year."
      ],
      color: 'bg-[#F0FDF4] text-[#10B981] border-[#10B981]',
      courseId: 'future-perfect'
    },
    {
      tense: 'Going To Future',
      structure: 'be + going to + base verb',
      usage: 'Planned actions, predictions with evidence',
      examples: [
        "I am going to visit Paris.",
        "It's going to rain (dark clouds).",
        "We are going to start a new project."
      ],
      color: 'bg-[#FEF2F2] text-[#EF4444] border-[#EF4444]',
      courseId: 'going-to-future'
    },
    {
      tense: 'Present Continuous (Future)',
      structure: 'be + -ing (for future)',
      usage: 'Arranged future plans',
      examples: [
        "I am meeting him tomorrow.",
        "We are flying to London next week.",
        "She is starting her new job Monday."
      ],
      color: 'bg-[#F3E8FF] text-[#8B5CF6] border-[#8B5CF6]',
      courseId: 'present-continuous-future'
    },
    {
      tense: 'Future in the Past',
      structure: 'would + base verb',
      usage: 'Future from a past perspective',
      examples: [
        "He said he would call later.",
        "I knew she would succeed.",
        "They promised they would help."
      ],
      color: 'bg-[#ECFDF5] text-[#059669] border-[#059669]',
      courseId: 'future-in-past'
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
                <TrendingUp className="h-8 w-8 mr-3 text-[#4F46E5]" />
                Future Tenses Map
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
                Future tenses help express actions, events, and states that will happen after the present moment. 
                Each tense has specific uses and contexts. Click on the map or tense cards to explore detailed lessons.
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
                <h2 className="text-lg font-semibold text-[#111827]">Future Tenses Map - Fullscreen</h2>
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
                  <FutureMapSVG />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Future Tenses Grid */}
      {!isFullscreen && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#111827] mb-4">All Future Tenses</h2>
            <p className="text-[#6B7280]">
              Master all forms of future expression in English. Each tense serves specific communicative purposes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {futureTenses.map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium border ${item.color}`}>
                    Future
                  </div>
                  <Clock className="h-5 w-5 text-[#6B7280]" />
                </div>
                
                <h3 className="text-lg font-semibold text-[#111827] mb-2">{item.tense}</h3>
                <p className="text-sm text-[#6B7280] mb-3 font-mono bg-[#F9FAFB] p-2 rounded">
                  {item.structure}
                </p>
                <p className="text-[#6B7280] mb-4">{item.usage}</p>
                
                <div className="space-y-2 mb-4">
                  <h4 className="text-sm font-medium text-[#111827]">Examples:</h4>
                  {item.examples.slice(0, 2).map((example, exIndex) => (
                    <p key={exIndex} className="text-sm text-[#374151] italic">
                      "'{example}'"
                    </p>
                  ))}
                </div>
                
                <Link
                  to={`/course/${item.courseId}`}
                  className="inline-flex items-center text-[#4F46E5] hover:text-[#3730A3] font-medium transition-colors"
                >
                  Learn More
                  <ArrowLeft className="h-4 w-4 ml-1 rotate-180" />
                </Link>
              </div>
            ))}
          </div>

          {/* Timeline Comparison */}
          <div className="mt-12 bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6">
            <h3 className="text-xl font-semibold text-[#111827] mb-6">Future Tenses Timeline</h3>
            
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[#E5E7EB]"></div>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#4F46E5] rounded-full flex items-center justify-center text-white text-sm font-medium">
                    Now
                  </div>
                  <div className="ml-4">
                    <h4 className="font-medium text-[#111827]">Present Moment</h4>
                    <p className="text-sm text-[#6B7280]">All future actions start from here</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#F59E0B] rounded-full flex items-center justify-center text-white text-sm font-medium">
                    Soon
                  </div>
                  <div className="ml-4">
                    <h4 className="font-medium text-[#111827]">Near Future</h4>
                    <p className="text-sm text-[#6B7280]">Going to, Present Continuous (arranged plans)</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#10B981] rounded-full flex items-center justify-center text-white text-sm font-medium">
                    Later
                  </div>
                  <div className="ml-4">
                    <h4 className="font-medium text-[#111827]">Distant Future</h4>
                    <p className="text-sm text-[#6B7280]">Will + base verb (predictions, promises)</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#EF4444] rounded-full flex items-center justify-center text-white text-sm font-medium">
                    Done
                  </div>
                  <div className="ml-4">
                    <h4 className="font-medium text-[#111827]">Future Perfect</h4>
                    <p className="text-sm text-[#6B7280]">Actions completed before a future time point</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FutureTensesPage;
