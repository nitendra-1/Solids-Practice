import { useEffect, useState } from "react";

export default function BadSRPExample() {
  const [users, setUsers] = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);

    // Fake fetch
    setTimeout(() => {
      setUsers([
        { id: 1, name: "Avinash" },
        { id: 2, name: "Sagar" },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const [name, setName] = useState<string>("");
  const nameError: string =
    name.trim().length < 3 ? "Name must be at least 3 characters" : "";

  return (
    <div style={{ padding: 20 }}>
      <h2>Bad SRP Example (TS)</h2>

      <h3>Users</h3>
      {!loading && (
        <ul>
          {users.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
      )}

      <hr />

      <h3>Create User</h3>
      <input
        value={name}
        onChange={(e) => setName(e?.target?.value)}
        placeholder="Enter name"
        style={{ padding: 8, border: "1px solid black", borderRadius: 6 }}
      />
      {nameError && <p style={{ color: "red" }}>{nameError}</p>}
    </div>
  );
}
