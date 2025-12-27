// ============ AUTH TYPES ============
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface AuthResponse {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  token: string;
}

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

// ============ POST TYPES ============
export interface Post {
  id: number;
  title: string;
  category: string;
  content: string;
  publishDate: string;
  daysSincePublished: number;
  createdAt: string;
  authorId: number;
  authorName: string;
}

export interface CreatePostRequest {
  title: string;
  category: string;
  content: string;
  publishDate: string;
  authorId: number;
}

export interface UpdatePostRequest {
  title: string;
  category: string;
  content: string;
  publishDate: string;
}

// ============ COMMENT TYPES ============
export interface Comment {
  id: number;
  commentDate: string;
  content: string;
  status: string;
  userName: string | null;
  canBeDeleted: boolean;
  createdAt: string;
  postId: number;
  postTitle: string;
  authorName: string;
}

export interface CreateCommentRequest {
  commentDate: string;
  content: string;
  userName: string;
  postId: number;
}

// ============ AUTHOR TYPES ============
export interface Author {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  phone: string;
  email: string;
  createdAt: string;
  postCount: number;
}

export interface CreateAuthorRequest {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}
