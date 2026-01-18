import axios, { AxiosError } from 'axios';
import { BlogPost } from '@/data/blogPosts';
import { sanitizeHTML, sanitizeId } from '@/lib/security';

// Use environment variable with fallback
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
  withCredentials: false, // Prevent CSRF if not needed
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout - please check your connection');
    }
    if (!navigator.onLine) {
      throw new Error('No internet connection');
    }
    throw error;
  }
);

export interface CreateBlogData {
  title: string;
  description: string;
  content: string;
  category: string[];
  coverImage: string;
}

// Get all blogs - with response sanitization
export const getAllBlogs = async (): Promise<BlogPost[]> => {
  const response = await api.get<BlogPost[]>('/blogs');
  
  // Sanitize all blog data
  return response.data.map((blog) => ({
    ...blog,
    title: sanitizeHTML(blog.title),
    description: sanitizeHTML(blog.description),
    content: sanitizeHTML(blog.content),
  }));
};

// Get blog by ID - with ID sanitization
export const getBlogById = async (id: string): Promise<BlogPost> => {
  const sanitizedId = sanitizeId(id);
  if (!sanitizedId) {
    throw new Error('Invalid blog ID');
  }
  const response = await api.get<BlogPost>(`/blogs/${sanitizedId}`);
  
  // Sanitize response data
  const blog = response.data;
  return {
    ...blog,
    title: sanitizeHTML(blog.title),
    description: sanitizeHTML(blog.description),
    content: sanitizeHTML(blog.content),
  };
};

// Create a new blog
export const createBlog = async (blogData: CreateBlogData): Promise<BlogPost> => {
  const newBlog = {
    ...blogData,
    id: Date.now().toString(),
    date: new Date().toISOString(),
  };
  
  const response = await api.post<BlogPost>('/blogs', newBlog);
  return response.data;
};

export default api;
