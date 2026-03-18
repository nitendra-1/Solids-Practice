function Button({ onClick }: { onClick: () => void }) {
  return (
    <button
      style={{
        border: "1px solid black",
        padding: "16px",
        backgroundColor: "black",
        color: "white",
      }}
      onClick={onClick}
    >
      Click
    </button>
  );
}

function DisabledButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      style={{
        border: "1px solid black",
        padding: "16px",
        backgroundColor: "black",
        color: "white",
      }}
      onClick={() => {
        throw new Error("Disabled!");
      }}
    >
      Disabled
    </button>
  );
}

export default function LSPIssue() {
  const handleClick = () => alert("Button clicked!");

  return (
    <div>
      <h2>Liskov Substitution Principle Issue</h2>
      <div style={{ display: "flex", gap: 16 }}>
        <Button onClick={handleClick} />
        <DisabledButton onClick={handleClick} />
      </div>
    </div>
  );
}
