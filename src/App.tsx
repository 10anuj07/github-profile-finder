import { useState } from "react";
import { githubService } from "./api/githubService";
import { GitHubUser, GitHubRepo } from "./types";
import useLocalStorage from "./hooks/useLocalStorage";

import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import RepoList from "./components/RepoList";
import SearchHistory from "./components/SearchHistory";

const App = () => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [history, setHistory] = useLocalStorage<string[]>("searchHistory", []);

  const handleSearch = async (username: string) => {
    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);

    try {
      // Run both API calls in parallel — faster than sequential awaits
      const [userData, reposData] = await Promise.all([
        githubService.getUser(username),
        githubService.getRepos(username),
      ]);

      setUser(userData);
      setRepos(reposData);

      // Add to history, avoid duplicates, keep last 5
      setHistory(
        [username, ...history.filter((h) => h !== username)].slice(0, 5),
      );
    } catch (err) {
      setError(
        `User "${username}" not found. Please check the username and try again.`,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "32px" }}>
        🔍 GitHub Profile Finder
      </h1>

      <SearchBar onSearch={handleSearch} />

      <SearchHistory
        history={history}
        onSelect={handleSearch}
        onClear={() => setHistory([])}
      />

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}

      {error && (
        <p
          style={{
            textAlign: "center",
            color: "red",
            padding: "16px",
            background: "#ffeef0",
            borderRadius: "8px",
          }}
        >
          {error}
        </p>
      )}

      {user && !loading && (
        <>
          <ProfileCard user={user} />
          <RepoList repos={repos} />
        </>
      )}
    </div>
  );
};

export default App;
