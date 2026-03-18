import ButtonFixed from "../atoms/Button/ButtonFixed";

export default function OpenAndClosedFixed() {
  return (
    <div className="p-4">
      <h2>Open Closed Principle Issue</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <ButtonFixed
          variant="primary"
          onClickPrimary={() => alert("Primary button clicked!")}
        />
        <p>Content goes here.</p>
        <ButtonFixed
          variant="secondary"
          onClickSecondary={() => alert("Secondary button clicked!")}
        />
      </div>
    </div>
  );
}
