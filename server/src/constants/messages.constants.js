const MESSAGES = {
  AUTH: {
    REGISTER_SUCCESS: "Account created successfully.",
    LOGIN_SUCCESS: "Logged in successfully.",
    LOGOUT_SUCCESS: "Logged out successfully.",

    INVALID_INFO: "Invalid email or password.",
    TOKEN_REQUIRED: "Authentication token is required.",
    INVALID_TOKEN: "Invalid or expired token.",
    UNAUTHORIZED: "Unauthorized.",
    FORBIDDEN: "You don't have permission to perform this action."
  },

  USER: {
    NOT_FOUND: "User not found.",
    UPDATED: "Profile updated successfully.",
    DELETED: "User deleted successfully.",
    PASSWORD_CHANGED: "Password changed successfully.",
    ACCOUNT_DELETED: "Account deleted successfully.",
    BANNED: "User banned successfully.",
    UNBANNED: "User unbanned successfully.",
    AVATAR_RESET: "Avatar reset to default successfully.",
    ALREADY_EXISTS: "Try with another email."
  },

  CATEGORY: {
    CREATED: "Category created successfully.",
    UPDATED: "Category updated successfully.",
    DELETED: "Category deleted successfully.",
    NOT_FOUND: "Category not found.",
    ALREADY_EXISTS: "Category already exists."
  },

  PRODUCT: {
    CREATED: "Product created successfully.",
    UPDATED: "Product updated successfully.",
    DELETED: "Product deleted successfully.",
    NOT_FOUND: "Product not found."
  }
};

module.exports = MESSAGES;