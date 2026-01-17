
export const validateEmail = (email) => {
  const regex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return regex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

export const validateArticle = (articleData) => {
  const errors = {};
  
  if (!validateRequired(articleData.title)) {
    errors.title = 'Title is required';
  }
  
  if (!articleData.category) {
    errors.category = 'Category is required';
  }
  
  if (!articleData.contentBlocks || articleData.contentBlocks.length === 0) {
    errors.contentBlocks = 'At least one content block is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
