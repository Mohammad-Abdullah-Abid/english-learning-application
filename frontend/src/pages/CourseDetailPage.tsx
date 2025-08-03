import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Play, CheckCircle, Clock, Users } from 'lucide-react';

interface CourseContent {
  title: string;
  description: string;
  examples: string[];
  rules: string[];
  exercises: Array<{
    question: string;
    options: string[];
    correct: number;
  }>;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
}

const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const [activeTab, setActiveTab] = useState<'overview' | 'lessons' | 'exercises'>('overview');
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  // Mock course data - in real app this would come from API
  const courseData: Record<string, CourseContent> = {
    'SIMPLE-PRESENT': {
      title: 'Simple Present Tense',
      description: 'Master the foundation of English grammar with the simple present tense. Learn when and how to use it correctly in everyday communication.',
      examples: [
        'I work in an office.',
        'She speaks three languages.',
        'They live in New York.',
        'The sun rises in the east.',
        'Water boils at 100°C.'
      ],
      rules: [
        'Use simple present for facts and general truths',
        'Add -s or -es to verbs with he/she/it',
        'Use "do/does" for questions and negatives',
        'Express habits and routines',
        'State permanent situations'
      ],
      exercises: [
        {
          question: 'She _____ to work every day.',
          options: ['go', 'goes', 'going', 'went'],
          correct: 1
        },
        {
          question: 'They _____ coffee in the morning.',
          options: ['drinks', 'drink', 'drinking', 'drank'],
          correct: 1
        }
      ],
      difficulty: 'Beginner',
      estimatedTime: '30 minutes'
    },
    'WOULD-PAST': {
      title: 'Would + Past Actions',
      description: 'Learn to express past habits, polite requests, and hypothetical situations using "would" with past references.',
      examples: [
        'When I was young, I would visit my grandmother every summer.',
        'He would always help his neighbors.',
        'Would you like some tea?',
        'I would have called you if I had known.',
        'They would practice piano for hours.'
      ],
      rules: [
        'Use "would" for past habits (similar to "used to")',
        'Express polite requests and offers',
        'Form conditional statements',
        'Show repeated actions in the past',
        'Indicate willingness or preference'
      ],
      exercises: [
        {
          question: 'When I was a child, I _____ play in the garden.',
          options: ['will', 'would', 'should', 'could'],
          correct: 1
        },
        {
          question: '_____ you mind closing the window?',
          options: ['Will', 'Would', 'Should', 'Could'],
          correct: 1
        }
      ],
      difficulty: 'Intermediate',
      estimatedTime: '45 minutes'
    }
  };

  const course = courseData[courseId || ''] || {
    title: 'Course Not Found',
    description: 'The requested course could not be found.',
    examples: [],
    rules: [],
    exercises: [],
    difficulty: 'Beginner' as const,
    estimatedTime: '0 minutes'
  };

  const handleExerciseComplete = (index: number) => {
    if (!completedExercises.includes(index)) {
      setCompletedExercises([...completedExercises, index]);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-[#F0FDF4] text-[#10B981] border-[#10B981]';
      case 'Intermediate': return 'bg-[#FFF7ED] text-[#F59E0B] border-[#F59E0B]';
      case 'Advanced': return 'bg-[#FEF2F2] text-[#EF4444] border-[#EF4444]';
      default: return 'bg-[#F3F4F6] text-[#6B7280] border-[#6B7280]';
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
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
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                {course.title}
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(course.difficulty)}`}>
                {course.difficulty}
              </div>
              <div className="flex items-center space-x-2 text-[#6B7280]">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{course.estimatedTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6 mb-8">
          <p className="text-[#6B7280] text-lg leading-relaxed">{course.description}</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] overflow-hidden">
          <div className="border-b border-[#E5E7EB]">
            <nav className="flex">
              {['overview', 'lessons', 'exercises'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-6 py-4 text-sm font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? 'text-[#4F46E5] border-b-2 border-[#4F46E5] bg-[#EEF2FF]'
                      : 'text-[#6B7280] hover:text-[#4F46E5] hover:bg-[#F9FAFB]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Grammar Rules */}
                <div>
                  <h3 className="text-xl font-semibold text-[#111827] mb-4 flex items-center">
                    <BookOpen className="h-5 w-5 mr-2 text-[#4F46E5]" />
                    Grammar Rules
                  </h3>
                  <div className="grid gap-3">
                    {course.rules.map((rule, index) => (
                      <div key={index} className="flex items-start space-x-3 p-4 bg-[#F9FAFB] rounded-lg">
                        <div className="flex-shrink-0 w-6 h-6 bg-[#4F46E5] text-white rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <p className="text-[#374151]">{rule}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Examples */}
                <div>
                  <h3 className="text-xl font-semibold text-[#111827] mb-4">Examples</h3>
                  <div className="grid gap-3">
                    {course.examples.map((example, index) => (
                      <div key={index} className="p-4 bg-[#EEF2FF] rounded-lg border border-[#C7D2FE]">
                        <p className="text-[#374151] font-mono">{example}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'lessons' && (
              <div className="space-y-6">
                <div className="text-center py-12">
                  <Play className="h-16 w-16 text-[#6B7280] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-[#111827] mb-2">Interactive Lessons</h3>
                  <p className="text-[#6B7280] mb-6">
                    Comprehensive video lessons and interactive content coming soon.
                  </p>
                  <Link
                    to="/dashboard"
                    className="px-6 py-3 bg-[#4F46E5] text-white rounded-md hover:bg-[#3730A3] transition-colors"
                  >
                    Explore Dashboard
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'exercises' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-[#111827]">Practice Exercises</h3>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-[#10B981]" />
                    <span className="text-sm text-[#6B7280]">
                      {completedExercises.length} / {course.exercises.length} completed
                    </span>
                  </div>
                </div>

                {course.exercises.map((exercise, index) => (
                  <div key={index} className="p-6 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="text-lg font-medium text-[#111827]">Exercise {index + 1}</h4>
                      {completedExercises.includes(index) && (
                        <CheckCircle className="h-6 w-6 text-[#10B981]" />
                      )}
                    </div>
                    
                    <p className="text-[#374151] mb-4">{exercise.question}</p>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {exercise.options.map((option, optionIndex) => (
                        <button
                          key={optionIndex}
                          onClick={() => {
                            if (optionIndex === exercise.correct) {
                              handleExerciseComplete(index);
                            }
                          }}
                          className={`p-3 text-left rounded-md border transition-colors ${
                            completedExercises.includes(index) && optionIndex === exercise.correct
                              ? 'bg-[#F0FDF4] border-[#10B981] text-[#10B981]'
                              : 'bg-white border-[#E5E7EB] hover:border-[#4F46E5] hover:bg-[#EEF2FF]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
