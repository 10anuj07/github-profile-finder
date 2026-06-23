interface SearchHistoryProps {
  history: string[];
  onSelect: (username: string) => void;
  onClear: () => void;
}

const SearchHistory = ({ history, onSelect, onClear }: SearchHistoryProps) => {
  if (history.length === 0) return null;

  return (
    <div style={{ marginBottom: "24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <span style={{ fontSize: "14px", color: "#666" }}>
          Recent searches:
        </span>
        <button
          onClick={onClear}
          style={{
            fontSize: "12px",
            background: "none",
            border: "none",
            color: "#0366d6",
            cursor: "pointer",
          }}
        >
          Clear
        </button>
      </div>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {history.map((username) => (
          <button
            key={username}
            onClick={() => onSelect(username)}
            style={{
              padding: "6px 12px",
              borderRadius: "16px",
              border: "1px solid #ccc",
              background: "#f6f8fa",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            {username}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;
