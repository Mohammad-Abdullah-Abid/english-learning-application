const express = require('express');
const { auth, requireAdmin, requireStudent } = require('../middleware/auth');
const { supabase } = require('../config/supabase');

const router = express.Router();

// Get all courses (public) - with optional filtering
router.get('/', async (req, res) => {
  try {
    const { visible_only = true, tag, search } = req.query;
    
    let query = supabase.from('courses').select('*');
    
    // Filter by visibility
    if (visible_only === 'true') {
      query = query.eq('is_visible', true);
    }
    
    // Filter by tag
    if (tag) {
      query = query.eq('tag', tag);
    }
    
    // Search functionality
    if (search) {
      query = query.or(`title.ilike.%${search}%, explanation.ilike.%${search}%`);
    }
    
    // Order by created_at descending
    query = query.order('created_at', { ascending: false });
    
    const { data: courses, error } = await query;
    
    if (error) {
      console.error('Error fetching courses:', error);
      return res.status(500).json({ error: 'Failed to fetch courses' });
    }
    
    res.json({
      success: true,
      courses: courses || [],
      count: courses?.length || 0
    });
  } catch (error) {
    console.error('Error in get courses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get course by ID or title (public)
router.get('/:identifier', async (req, res) => {
  try {
    const { identifier } = req.params;
    
    // Check if identifier is a UUID (course ID) or title
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(identifier);
    
    let query = supabase.from('courses').select('*');
    
    if (isUUID) {
      query = query.eq('id', identifier);
    } else {
      // Search by title (case-insensitive)
      query = query.ilike('title', identifier.replace(/-/g, ' '));
    }
    
    const { data: courses, error } = await query;
    
    if (error) {
      console.error('Error fetching course:', error);
      return res.status(500).json({ error: 'Failed to fetch course' });
    }
    
    if (!courses || courses.length === 0) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    const course = courses[0];
    
    // If course is not visible and user is not admin, return 404
    if (!course.is_visible) {
      // Check if user is admin
      const token = req.header('Authorization')?.replace('Bearer ', '');
      if (token) {
        try {
          const jwt = require('jsonwebtoken');
          const decoded = jwt.verify(token, process.env.JWT_SECRET);
          const { data: user } = await supabase
            .from('users')
            .select('role')
            .eq('id', decoded.userId)
            .single();
          
          if (!user || user.role !== 'Admin') {
            return res.status(404).json({ error: 'Course not found' });
          }
        } catch {
          return res.status(404).json({ error: 'Course not found' });
        }
      } else {
        return res.status(404).json({ error: 'Course not found' });
      }
    }
    
    res.json({
      success: true,
      course
    });
  } catch (error) {
    console.error('Error in get course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create course (admin only)
router.post('/', auth, requireAdmin, async (req, res) => {
  try {
    const { title, explanation, image_url, course_item, tag, is_visible = true } = req.body;
    
    // Validation
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    
    if (!explanation) {
      return res.status(400).json({ error: 'Explanation is required' });
    }
    
    // Check if course with same title already exists
    const { data: existingCourse } = await supabase
      .from('courses')
      .select('id')
      .eq('title', title)
      .single();
    
    if (existingCourse) {
      return res.status(400).json({ error: 'Course with this title already exists' });
    }
    
    const { data: course, error } = await supabase
      .from('courses')
      .insert([{
        title,
        explanation,
        image_url,
        course_item,
        tag,
        is_visible
      }])
      .select()
      .single();
    
    if (error) {
      console.error('Error creating course:', error);
      return res.status(500).json({ error: 'Failed to create course' });
    }
    
    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      course
    });
  } catch (error) {
    console.error('Error in create course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update course (admin only)
router.put('/:id', auth, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, explanation, image_url, course_item, tag, is_visible } = req.body;
    
    // Check if course exists
    const { data: existingCourse, error: fetchError } = await supabase
      .from('courses')
      .select('*')
      .eq('id', id)
      .single();
    
    if (fetchError || !existingCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    // If title is being updated, check for duplicates
    if (title && title !== existingCourse.title) {
      const { data: duplicateCourse } = await supabase
        .from('courses')
        .select('id')
        .eq('title', title)
        .neq('id', id)
        .single();
      
      if (duplicateCourse) {
        return res.status(400).json({ error: 'Course with this title already exists' });
      }
    }
    
    // Prepare update object (only include fields that are provided)
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (explanation !== undefined) updateData.explanation = explanation;
    if (image_url !== undefined) updateData.image_url = image_url;
    if (course_item !== undefined) updateData.course_item = course_item;
    if (tag !== undefined) updateData.tag = tag;
    if (is_visible !== undefined) updateData.is_visible = is_visible;
    
    const { data: course, error } = await supabase
      .from('courses')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error('Error updating course:', error);
      return res.status(500).json({ error: 'Failed to update course' });
    }
    
    res.json({
      success: true,
      message: 'Course updated successfully',
      course
    });
  } catch (error) {
    console.error('Error in update course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Hide/Show course (admin only)
router.patch('/:id/visibility', auth, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { is_visible } = req.body;
    
    if (typeof is_visible !== 'boolean') {
      return res.status(400).json({ error: 'is_visible must be a boolean value' });
    }
    
    // Check if course exists
    const { data: existingCourse, error: fetchError } = await supabase
      .from('courses')
      .select('*')
      .eq('id', id)
      .single();
    
    if (fetchError || !existingCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    const { data: course, error } = await supabase
      .from('courses')
      .update({ is_visible })
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error('Error updating course visibility:', error);
      return res.status(500).json({ error: 'Failed to update course visibility' });
    }
    
    res.json({
      success: true,
      message: `Course ${is_visible ? 'shown' : 'hidden'} successfully`,
      course
    });
  } catch (error) {
    console.error('Error in update course visibility:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete course (admin only)
router.delete('/:id', auth, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if course exists
    const { data: existingCourse, error: fetchError } = await supabase
      .from('courses')
      .select('*')
      .eq('id', id)
      .single();
    
    if (fetchError || !existingCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    const { error } = await supabase
      .from('courses')
      .delete()
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting course:', error);
      return res.status(500).json({ error: 'Failed to delete course' });
    }
    
    res.json({
      success: true,
      message: 'Course deleted successfully'
    });
  } catch (error) {
    console.error('Error in delete course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router; 