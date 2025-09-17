import axios from "axios";

export interface Post {
  id?: number;            
  title: string;
  image: string;
  content: string;
  date: string;           
  status: "published" | "blocked";
}

const API_URL = "http://localhost:3000/posts";

export const getPosts = () => axios.get<Post[]>(API_URL);

export const getPostById = (id: number) => axios.get<Post>(`${API_URL}/${id}`);

export const createPost = (post: Post) => axios.post<Post>(API_URL, post);

export const updatePost = (id: number, post: Post) =>
  axios.put<Post>(`${API_URL}/${id}`, post);

export const deletePost = (id: number) => axios.delete(`${API_URL}/${id}`);

export const toggleStatus = (id: number, status: "published" | "blocked") =>
  axios.patch<Post>(`${API_URL}/${id}`, { status });
