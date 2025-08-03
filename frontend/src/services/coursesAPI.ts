const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

interface Course {
  id: string;
  title: string;
  explanation: string;
  image_url?: string;
  course_item?: string;
  is_visible: boolean;
  tag?: string;
  created_at: string;
}

interface CourseResponse {
  success: boolean;
  course: Course;
}

interface CoursesResponse {
  success: boolean;
  courses: Course[];
  count: number;
}

interface CreateCourseData {
  title: string;
  explanation: string;
  image_url?: string;
  course_item?: string;
  tag?: string;
  is_visible?: boolean;
}

interface UpdateCourseData extends Partial<CreateCourseData> {}

interface CourseFilters {
  visible_only?: boolean;
  tag?: string;
  search?: string;
}

class CoursesAPI {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }
    return response.json();
  }

  async getAllCourses(filters: CourseFilters = {}): Promise<CoursesResponse> {
    const queryParams = new URLSearchParams();
    
    if (filters.visible_only !== undefined) {
      queryParams.append('visible_only', filters.visible_only.toString());
    }
    if (filters.tag) {
      queryParams.append('tag', filters.tag);
    }
    if (filters.search) {
      queryParams.append('search', filters.search);
    }

    const url = `${API_BASE_URL}/courses${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse<CoursesResponse>(response);
  }

  async getCourseById(id: string): Promise<CourseResponse> {
    const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
      method: 'GET',
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse<CourseResponse>(response);
  }

  async getCourseByTitle(title: string): Promise<CourseResponse> {
    // Convert title to URL-friendly format (spaces to hyphens, lowercase)
    const urlTitle = title.toLowerCase().replace(/\s+/g, '-');
    
    const response = await fetch(`${API_BASE_URL}/courses/${urlTitle}`, {
      method: 'GET',
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse<CourseResponse>(response);
  }

  async createCourse(courseData: CreateCourseData): Promise<CourseResponse> {
    const response = await fetch(`${API_BASE_URL}/courses`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(courseData),
    });

    return this.handleResponse<CourseResponse>(response);
  }

  async updateCourse(id: string, courseData: UpdateCourseData): Promise<CourseResponse> {
    const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(courseData),
    });

    return this.handleResponse<CourseResponse>(response);
  }

  async updateCourseVisibility(id: string, isVisible: boolean): Promise<CourseResponse> {
    const response = await fetch(`${API_BASE_URL}/courses/${id}/visibility`, {
      method: 'PATCH',
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ is_visible: isVisible }),
    });

    return this.handleResponse<CourseResponse>(response);
  }

  async deleteCourse(id: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${API_BASE_URL}/courses/${id}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(),
    });

    return this.handleResponse<{ success: boolean; message: string }>(response);
  }

  // Helper method to hide a course (sets is_visible to false)
  async hideCourse(id: string): Promise<CourseResponse> {
    return this.updateCourseVisibility(id, false);
  }

  // Helper method to show a course (sets is_visible to true)
  async showCourse(id: string): Promise<CourseResponse> {
    return this.updateCourseVisibility(id, true);
  }
}

// Export singleton instance
export const coursesAPI = new CoursesAPI();

// Export types for use in components
export type { Course, CourseResponse, CoursesResponse, CreateCourseData, UpdateCourseData, CourseFilters };
