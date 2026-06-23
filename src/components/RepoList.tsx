import { GitHubRepo } from "../types";

interface RepoListProps {
  repos: GitHubRepo[];
}

const languageColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

const RepoList = ({ repos }: RepoListProps) => {
  if (repos.length === 0) {
    return <p>No public repositories found.</p>;
  }

  return (
    <div>
      <h3>Recent Repositories</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "16px",
        }}
      >
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: "1px solid #e1e4e8",
              borderRadius: "8px",
              padding: "16px",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <h4 style={{ margin: "0 0 8px", color: "#0366d6" }}>{repo.name}</h4>
            <p
              style={{
                fontSize: "14px",
                color: "#666",
                margin: "0 0 12px",
                minHeight: "20px",
              }}
            >
              {repo.description || "No description"}
            </p>
            <div
              style={{
                display: "flex",
                gap: "12px",
                fontSize: "13px",
                color: "#666",
              }}
            >
              {repo.language && (
                <span>
                  <span
                    style={{
                      display: "inline-block",
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: languageColors[repo.language] || "#ccc",
                      marginRight: "4px",
                    }}
                  />
                  {repo.language}
                </span>
              )}
              <span>⭐ {repo.stargazers_count}</span>
              <span>🍴 {repo.forks_count}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default RepoList;
