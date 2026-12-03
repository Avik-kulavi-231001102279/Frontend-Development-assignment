import { useState, useEffect, useCallback } from 'react';
import { blogService } from '../services/api';

export function useBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await blogService.getAllBlogs();
      setBlogs(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load blogs');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const removeBlog = useCallback(async (id) => {
    await blogService.deleteBlog(id);
    setBlogs(prev => prev.filter(b => String(b.id) !== String(id)));
    return true;
  }, []);

  return {
    blogs,
    setBlogs,
    loading,
    error,
    fetchBlogs,
    removeBlog
  };
}
