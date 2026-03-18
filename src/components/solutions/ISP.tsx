type TitleProps = { children: React.ReactNode };
type BodyProps = { children: React.ReactNode };

const Card = ({ children }: { children: React.ReactNode }) => (
  <div style={{ border: "1px solid black", padding: 12, borderRadius: 8 }}>
    {children}
  </div>
);

Card.Title = ({ children }: TitleProps) => <h3>{children}</h3>;
Card.Body = ({ children }: BodyProps) => <p>{children}</p>;

export default function ISPFixed() {
  return (
    <Card>
      <Card.Title>Product Name</Card.Title>
      <Card.Body>Small description ansdklcsd sdclksdckls sndclksdnlck csnlksdnc…</Card.Body>
    </Card>
  );
}