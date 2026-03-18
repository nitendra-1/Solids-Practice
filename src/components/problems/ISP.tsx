type CardProps = {
  title: string;
  description: string;
};

function Card({ title, description }: CardProps) {
  return (
    <div style={{ border: "1px solid black", padding: 12, borderRadius: 8 }}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function ISPIssue() {
  return (
    <Card
      title="Product Name"
      description="This card is forced to accept props it may not need."
    />
  );
}