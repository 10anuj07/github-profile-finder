import { GitHubUser } from "../types";

interface ProfileCardProps {
  user: GitHubUser;
}

const ProfileCard = ({ user }: ProfileCardProps) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "24px",
        border: "1px solid #e1e4e8",
        borderRadius: "12px",
        marginBottom: "24px",
      }}
    >
      <img
        src={user.avatar_url}
        alt={user.login}
        style={{ width: "120px", height: "120px", borderRadius: "50px" }}
      />
      <div>
        <h2 style={{ margin: "0 0 4px" }}>{user.name || user.login}</h2>
        <p style={{ color: "#666", margin: "0 0 12px" }}>@{user.login}</p>
        {user.bio && <p style={{ margin: "0 0 12px" }}>{user.bio}</p>}

        <div style={{ display: "flex", gap: "16px", marginBottom: "8px" }}>
          <span>
            <strong>{user.followers}</strong> followers
          </span>
          <span>
            <strong>{user.following}</strong> following
          </span>
          <span>
            <strong>{user.public_repos}</strong> repos
          </span>
        </div>

        {user.location && (
          <p style={{ margin: "4px 0", fontSize: "14px" }}>
            📍 {user.location}
          </p>
        )}
        {user.company && (
          <p style={{ margin: "4px 0", fontSize: "14px" }}>🏢 {user.company}</p>
        )}

        <a href={user.html_url} target="_blank" rel="noopener noreferer">
          View on Github
        </a>
      </div>
    </div>
  );
};

export default ProfileCard;
