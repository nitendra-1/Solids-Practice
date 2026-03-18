type ButtonProps = {
  variant: "primary" | "secondary";
  onClickPrimary?: () => void;
  onClickSecondary?: () => void;
};

export default function Button({
  variant,
  onClickPrimary,
  onClickSecondary,
}: ButtonProps) {
  if (variant === "primary") {
    return (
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
    );
  } else if (variant === "secondary") {
    return (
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
    );
  }
}
