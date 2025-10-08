const API_BASE = "http://localhost:5000";

export async function loginUser(credentials) {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    return res.json();
  }
  

export async function getMyAccount(token) {
  const res = await fetch(`${API_BASE}/my_account`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function createAccount(data) {
  const res = await fetch(`${API_BASE}/add_account`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function processTransaction(data, token) {
  const res = await fetch(`${API_BASE}/transaction`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
}
