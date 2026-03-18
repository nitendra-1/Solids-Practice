type ButtonProps = {
  onClickPrimary?: () => void;
  onClickSecondary?: () => void;
};

export default function Button({  onClickPrimary, onClickSecondary }: ButtonProps) {
  return (
    <>
      <button
        style={{
          border: "1px solid black",
          padding: "16px",
          backgroundColor: "black",
          color: "white",
        }}
        onClick={onClickPrimary}
      >
        Primary Button
      </button>
      <button
        style={{
          border: "1px solid black",
          padding: "16px",
          backgroundColor: "white",
          color: "black",
        }}
        onClick={onClickSecondary}
      >
        Secondary Button
      </button>
    </>
  );
}
