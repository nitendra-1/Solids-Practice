import { useEffect, useState } from "react";

async function fetchUsers(): Promise<{ id: number; name: string }[]> {
  await new Promise((r) => setTimeout(r, 500));
  return [
    { id: 1, name: "Avinash" },
    { id: 2, name: "Sagar" },
  ];
}

function validateName(name: string): string | null {
  if (name.trim().length < 3) return "Name must be at least 3 characters";
  return null;
}

export default function BadSRPExampleFixed() {
  const [users, setUsers] = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const [name, setName] = useState<string>("");
  const [nameError, setNameError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchUsers()
      .then((data) => setUsers(data))
      .catch(() => console.log("Failed to load users"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setNameError(validateName(name));
  }, [name]);

  return (
    <div style={{ padding: 16 }}>
      <h2>SRP Fixed</h2>

      <h3>Users</h3>
      {loading && <p>Loading…</p>}
      {!loading && (
        <ul>
          {users.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
      )}

      <hr style={{ margin: "16px 0" }} />

      <h3>Create User</h3>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
        style={{ padding: 8, border: "1px solid black", borderRadius: 6 }}
      />
      {nameError && <p style={{ color: "red" }}>{nameError}</p>}
    </div>
  );
}
