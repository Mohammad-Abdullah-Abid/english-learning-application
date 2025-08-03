import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search, Save, X, Upload, Loader2 } from 'lucide-react';
import { coursesAPI, Course, CreateCourseData, UpdateCourseData } from '../services/coursesAPI';
import { useAuth } from '../contexts/AuthContext';

interface CourseFormData {
  title: string;
  explanation: string;
  image_url: string;
  course_item: string;
  tag: string;
  is_visible: boolean;
}

const CourseManagementPage: React.FC = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState<CourseFormData>({
    title: '',
    explanation: '',
    image_url: '',
    course_item: '',
    tag: '',
    is_visible: true
  });
  const [submitting, setSubmitting] = useState(false);

  // Function to fetch courses
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await coursesAPI.getAllCourses({ visible_only: false });
      setCourses(response.courses);
    } catch (err) {
      console.error('Error fetching courses:', err);
      setError(err instanceof Error ? err.message : 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  // Fetch courses when admin logs in
  useEffect(() => {
    if (user?.role === 'Admin') {
      fetchCourses();
    }
  }, [user]);

  // Redirect if not admin
  if (user?.role !== 'Admin') {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#EF4444] mb-4">Access Denied</h1>
          <p className="text-[#6B7280] mb-6">You need admin privileges to access this page.</p>
          <Link 
            to="/courses" 
            className="px-4 py-2 bg-[#4F46E5] text-white rounded-md hover:bg-[#3730A3] transition-colors"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }


  const resetForm = () => {
    setFormData({
      title: '',
      explanation: '',
      image_url: '',
      course_item: '',
      tag: '',
      is_visible: true
    });
    setEditingCourse(null);
    setShowCreateForm(false);
  };

  const handleEdit = (course: Course) => {
    setFormData({
      title: course.title,
      explanation: course.explanation,
      image_url: course.image_url || '',
      course_item: course.course_item || '',
      tag: course.tag || '',
      is_visible: course.is_visible
    });
    setEditingCourse(course);
    setShowCreateForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      if (editingCourse) {
        // Update existing course
        const updateData: UpdateCourseData = {
          title: formData.title,
          explanation: formData.explanation,
          image_url: formData.image_url || undefined,
          course_item: formData.course_item || undefined,
          tag: formData.tag || undefined,
          is_visible: formData.is_visible
        };
        await coursesAPI.updateCourse(editingCourse.id, updateData);
      } else {
        // Create new course
        const createData: CreateCourseData = {
          title: formData.title,
          explanation: formData.explanation,
          image_url: formData.image_url || undefined,
          course_item: formData.course_item || undefined,
          tag: formData.tag || undefined,
          is_visible: formData.is_visible
        };
        await coursesAPI.createCourse(createData);
      }
      
      resetForm();
      fetchCourses();
    } catch (err) {
      console.error('Error saving course:', err);
      setError(err instanceof Error ? err.message : 'Failed to save course');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (courseId: string) => {
    if (!window.confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      return;
    }

    try {
      await coursesAPI.deleteCourse(courseId);
      fetchCourses();
    } catch (err) {
      console.error('Error deleting course:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete course');
    }
  };

  const handleVisibilityToggle = async (courseId: string, currentVisibility: boolean) => {
    try {
      await coursesAPI.updateCourseVisibility(courseId, !currentVisibility);
      fetchCourses();
    } catch (err) {
      console.error('Error updating course visibility:', err);
      setError(err instanceof Error ? err.message : 'Failed to update course visibility');
    }
  };

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.explanation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (course.tag && course.tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-[#111827]">Course Management</h1>
              <p className="text-[#6B7280] mt-1">Create, edit, and manage course content</p>
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-[#4F46E5] text-white rounded-md hover:bg-[#3730A3] transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add Course</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-4 mb-6">
            <p className="text-[#EF4444]">{error}</p>
            <button 
              onClick={() => setError(null)}
              className="mt-2 text-sm text-[#EF4444] hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-colors"
            />
          </div>
        </div>

        {/* Course Form Modal */}
        {showCreateForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-[#111827]">
                    {editingCourse ? 'Edit Course' : 'Create New Course'}
                  </h2>
                  <button
                    onClick={resetForm}
                    className="text-[#6B7280] hover:text-[#111827] transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#111827] mb-2">
                      Course Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-colors"
                      placeholder="Enter course title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#111827] mb-2">
                      Description *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.explanation}
                      onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-colors"
                      placeholder="Enter course description"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#111827] mb-2">
                      Image URL
                    </label>
                    <input
                      type="url"
                      value={formData.image_url}
                      onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-colors"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#111827] mb-2">
                      Course Content
                    </label>
                    <textarea
                      rows={6}
                      value={formData.course_item}
                      onChange={(e) => setFormData({ ...formData, course_item: e.target.value })}
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-colors"
                      placeholder="Enter detailed course content, lessons, or curriculum"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#111827] mb-2">
                      Tag/Difficulty
                    </label>
                    <select
                      value={formData.tag}
                      onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5] transition-colors"
                    >
                      <option value="">Select a tag</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Grammar">Grammar</option>
                      <option value="Vocabulary">Vocabulary</option>
                      <option value="Speaking">Speaking</option>
                      <option value="Writing">Writing</option>
                      <option value="Tenses">Tenses</option>
                    </select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="is_visible"
                      checked={formData.is_visible}
                      onChange={(e) => setFormData({ ...formData, is_visible: e.target.checked })}
                      className="rounded border-[#E5E7EB] text-[#4F46E5] focus:ring-[#4F46E5]"
                    />
                    <label htmlFor="is_visible" className="text-sm font-medium text-[#111827]">
                      Make course visible to students
                    </label>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2 text-[#6B7280] hover:text-[#111827] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex items-center space-x-2 px-4 py-2 bg-[#4F46E5] text-white rounded-md hover:bg-[#3730A3] transition-colors disabled:opacity-50"
                    >
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Save className="h-4 w-4" />
                      )}
                      <span>{editingCourse ? 'Update' : 'Create'} Course</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Course List */}
        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-[#4F46E5] mx-auto mb-4" />
            <p className="text-[#6B7280]">Loading courses...</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#E5E7EB]">
                <thead className="bg-[#F9FAFB]">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Course
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Tag
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Visibility
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-[#E5E7EB]">
                  {filteredCourses.map((course) => (
                    <tr key={course.id} className="hover:bg-[#F9FAFB]">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          {course.image_url && (
                            <img
                              src={course.image_url}
                              alt={course.title}
                              className="h-10 w-10 rounded-lg object-cover mr-4"
                            />
                          )}
                          <div>
                            <div className="text-sm font-medium text-[#111827]">{course.title}</div>
                            <div className="text-sm text-[#6B7280] truncate max-w-xs">
                              {course.explanation}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {course.tag && (
                          <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-[#EEF2FF] text-[#4F46E5]">
                            {course.tag}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleVisibilityToggle(course.id, course.is_visible)}
                          className={`flex items-center space-x-1 px-2 py-1 rounded-md text-sm font-medium transition-colors ${
                            course.is_visible
                              ? 'text-[#10B981] bg-[#F0FDF4] hover:bg-[#DCFCE7]'
                              : 'text-[#EF4444] bg-[#FEF2F2] hover:bg-[#FEE2E2]'
                          }`}
                        >
                          {course.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                          <span>{course.is_visible ? 'Visible' : 'Hidden'}</span>
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6B7280]">
                        {new Date(course.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleEdit(course)}
                            className="text-[#4F46E5] hover:text-[#3730A3] transition-colors"
                            title="Edit course"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(course.id)}
                            className="text-[#EF4444] hover:text-[#DC2626] transition-colors"
                            title="Delete course"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center py-12">
                <h3 className="text-lg font-medium text-[#111827] mb-2">No courses found</h3>
                <p className="text-[#6B7280] mb-4">
                  {searchTerm ? 'Try adjusting your search criteria.' : 'Get started by creating your first course.'}
                </p>
                {!searchTerm && (
                  <button
                    onClick={() => setShowCreateForm(true)}
                    className="px-4 py-2 bg-[#4F46E5] text-white rounded-md hover:bg-[#3730A3] transition-colors"
                  >
                    Create Course
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseManagementPage;
