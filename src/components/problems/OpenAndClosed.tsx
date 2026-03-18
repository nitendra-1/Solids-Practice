import Button from "../atoms/Button/Button";

export default function OpenAndClosedIssue() {
  return (
    <div className="p-4">
      <h2>Open Closed Principle Issue</h2>
      <p>Content goes here.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <Button onClickPrimary={() => alert("Primary button clicked!")} onClickSecondary={() => alert("Secondary button clicked!")} />
      </div>
    </div>
  );
}
