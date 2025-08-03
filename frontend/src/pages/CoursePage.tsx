import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, BookOpen, Clock, Tag, Loader2, Eye, EyeOff } from 'lucide-react';
import { coursesAPI, Course, CourseFilters } from '../services/coursesAPI';
import { useAuth } from '../contexts/AuthContext';

const CoursePage: React.FC = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<CourseFilters>({
    visible_only: true,
    search: '',
    tag: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // If user is admin, show all courses by default
      const searchFilters = user?.role === 'Admin' 
        ? { ...filters, visible_only: false }
        : filters;
      
      const response = await coursesAPI.getAllCourses(searchFilters);
      setCourses(response.courses);
    } catch (err) {
      console.error('Error fetching courses:', err);
      setError(err instanceof Error ? err.message : 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [filters, user]);

  const handleSearch = (searchTerm: string) => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
  };

  const handleTagFilter = (tag: string) => {
    setFilters(prev => ({ ...prev, tag: tag === prev.tag ? '' : tag }));
  };

  const handleVisibilityToggle = async (courseId: string, currentVisibility: boolean) => {
    if (user?.role !== 'Admin') return;
    
    try {
      await coursesAPI.updateCourseVisibility(courseId, !currentVisibility);
      fetchCourses(); // Refresh the list
    } catch (err) {
      console.error('Error updating course visibility:', err);
    }
  };

  const getDifficultyColor = (tag?: string) => {
    if (!tag) return 'bg-[#F3F4F6] text-[#6B7280] border-[#6B7280]';
    
    const tagLower = tag.toLowerCase();
    if (tagLower.includes('advanced')) return 'bg-[#FEF2F2] text-[#EF4444] border-[#EF4444]';
    if (tagLower.includes('intermediate')) return 'bg-[#FFF7ED] text-[#F59E0B] border-[#F59E0B]';
    if (tagLower.includes('beginner')) return 'bg-[#F0FDF4] text-[#10B981] border-[#10B981]';
    return 'bg-[#EEF2FF] text-[#4F46E5] border-[#4F46E5]';
  };

  const getUniqueTags = () => {
    const tags = courses.map(course => course.tag).filter(Boolean) as string[];
    return Array.from(new Set(tags));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#4F46E5] mx-auto mb-4" />
          <p className="text-[#6B7280]">Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-[#111827] mb-4">
              Language Courses
            </h1>
            <p className="text-xl text-[#6B7280] max-w-3xl mx-auto">
              Explore our comprehensive collection of English grammar and language courses. 
              Master tenses, improve communication skills, and enhance your linguistic proficiency.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-2xl mx-auto">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
              <input
                type="text"
                placeholder="Search courses..."
                value={filters.search}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#E5E7EB] rounded-lg focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-colors"
              />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 text-[#6B7280] hover:text-[#4F46E5] transition-colors"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>

            {showFilters && (
              <div className="mt-4 p-4 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, tag: '' }))}
                    className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                      !filters.tag 
                        ? 'bg-[#4F46E5] text-white border-[#4F46E5]' 
                        : 'bg-white text-[#6B7280] border-[#E5E7EB] hover:border-[#4F46E5]'
                    }`}
                  >
                    All
                  </button>
                  {getUniqueTags().map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleTagFilter(tag!)}
                      className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
                        filters.tag === tag 
                          ? 'bg-[#4F46E5] text-white border-[#4F46E5]' 
                          : 'bg-white text-[#6B7280] border-[#E5E7EB] hover:border-[#4F46E5]'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-4 mb-6">
            <p className="text-[#EF4444]">{error}</p>
          </div>
        )}

        {courses.length === 0 && !loading ? (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-[#6B7280] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#111827] mb-2">No courses found</h3>
            <p className="text-[#6B7280]">
              {filters.search || filters.tag 
                ? 'Try adjusting your search or filter criteria.' 
                : 'No courses are available at the moment.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div 
                key={course.id} 
                className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] overflow-hidden hover:shadow-md transition-shadow"
              >
                {course.image_url && (
                  <div className="h-48 bg-[#F3F4F6] overflow-hidden">
                    <img 
                      src={course.image_url} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[#111827] mb-2">
                        {course.title}
                      </h3>
                      {course.tag && (
                        <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(course.tag)}`}>
                          {course.tag}
                        </div>
                      )}
                    </div>
                    
                    {user?.role === 'Admin' && (
                      <button
                        onClick={() => handleVisibilityToggle(course.id, course.is_visible)}
                        className={`p-2 rounded-md transition-colors ${
                          course.is_visible 
                            ? 'text-[#10B981] hover:bg-[#F0FDF4]' 
                            : 'text-[#EF4444] hover:bg-[#FEF2F2]'
                        }`}
                        title={course.is_visible ? 'Hide course' : 'Show course'}
                      >
                        {course.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </button>
                    )}
                  </div>
                  
                  <p className="text-[#6B7280] text-sm mb-4 line-clamp-3">
                    {course.explanation}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-[#6B7280] text-sm">
                      <Clock className="h-4 w-4" />
                      <span>30 min</span>
                    </div>
                    
                    <Link
                      to={`/course/${course.id}`}
                      className="px-4 py-2 bg-[#4F46E5] text-white rounded-md hover:bg-[#3730A3] transition-colors text-sm font-medium"
                    >
                      Start Course
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursePage; 