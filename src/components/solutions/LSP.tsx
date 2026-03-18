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
        console.warn("Button is disabled!");
      }}
    >
      Disabled
    </button>
  );
}

export default function LSPFixed() {
  const handleClick = () => alert("Button clicked!");

  return (
    <div>
      <h2>Liskov Substitution Principle Fixed</h2>
      <div style={{ display: "flex", gap: 16 }}>
        <Button onClick={handleClick} />
        <DisabledButton onClick={handleClick} />
      </div>
    </div>
  );
}