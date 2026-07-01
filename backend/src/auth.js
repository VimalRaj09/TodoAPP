// Simple in-memory auth for demo (no database needed)
const validateCredentials = (username, password) => {
  if (!username || !password) {
    return { valid: false, error: 'Username and password required' };
  }

  if (username.length < 3) {
    return { valid: false, error: 'Username must be at least 3 characters' };
  }

  if (password.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters' };
  }

  return { valid: true };
};

const validateTask = (title) => {
  if (!title || title.trim().length === 0) {
    return { valid: false, error: 'Title is required' };
  }

  if (title.length > 200) {
    return { valid: false, error: 'Title must be less than 200 characters' };
  }

  return { valid: true };
};

module.exports = { validateCredentials, validateTask };
