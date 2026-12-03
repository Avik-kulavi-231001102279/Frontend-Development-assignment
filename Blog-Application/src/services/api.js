import { initialBlogs } from '../data/initialBlogs';

const STORAGE_KEY = 'blogsphere_blogs';

function readStoredBlogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialBlogs));
      return [...initialBlogs];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to read blogs from browser storage:', error);
    return [...initialBlogs];
  }
}

function writeStoredBlogs(blogs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
}

// Pure frontend blog service backed by browser localStorage
export const blogService = {
  async getAllBlogs() {
    return readStoredBlogs();
  },

  async getBlogById(id) {
    const blogs = readStoredBlogs();
    const found = blogs.find((b) => String(b.id) === String(id));
    if (!found) {
      const error = new Error(`Blog #${id} not found`);
      error.response = { status: 404, data: { message: 'Blog post not found.' } };
      throw error;
    }
    return found;
  },

  async createBlog(blogData) {
    const blogs = readStoredBlogs();
    const newBlog = {
      ...blogData,
      id: Date.now().toString()
    };
    const updated = [newBlog, ...blogs];
    writeStoredBlogs(updated);
    return newBlog;
  },

  async updateBlog(id, blogData) {
    const blogs = readStoredBlogs();
    const index = blogs.findIndex((b) => String(b.id) === String(id));
    if (index === -1) {
      const error = new Error(`Blog #${id} not found`);
      error.response = { status: 404, data: { message: 'Blog post not found.' } };
      throw error;
    }
    const updatedBlog = {
      ...blogs[index],
      ...blogData,
      id: blogs[index].id
    };
    const nextBlogs = [...blogs];
    nextBlogs[index] = updatedBlog;
    writeStoredBlogs(nextBlogs);
    return updatedBlog;
  },

  async deleteBlog(id) {
    const blogs = readStoredBlogs();
    const filtered = blogs.filter((b) => String(b.id) !== String(id));
    writeStoredBlogs(filtered);
    return { id };
  }
};

export default blogService;
