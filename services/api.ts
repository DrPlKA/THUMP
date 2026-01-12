
import { CECourse } from '../types';
import { CE_DATABASE } from './ce_database';

export async function fetchCECourses(query: string = ''): Promise<CECourse[]> {
  try {
    // In a real app, this would be a fetch call. 
    // Here we simulate network delay and filter our newly created comprehensive database.
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (!query) return CE_DATABASE.slice(0, 10);
    
    const lowerQuery = query.toLowerCase();
    return CE_DATABASE.filter(course => 
      course.title.toLowerCase().includes(lowerQuery) ||
      course.crn.includes(lowerQuery) ||
      course.college.toLowerCase().includes(lowerQuery) ||
      course.professor.toLowerCase().includes(lowerQuery) ||
      course.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
}
