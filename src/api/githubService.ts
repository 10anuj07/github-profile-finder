import { GitHubRepo, GitHubUser } from "../types";
import axiosInstance from "./axiosInstance";

export const githubService = {
  getUser: async (username: string): Promise<GitHubUser> => {
    const response = await axiosInstance.get<GitHubUser>(`/users/${username}`);
    return response.data;
  },
  
  getRepos: async (username: string): Promise<GitHubRepo[]> => {
    const response = await axiosInstance.get<GitHubRepo[]>(
      `/users/${username}/repos?sort=updated&per_page=6`,
    );
    return response.data;
  },
};
