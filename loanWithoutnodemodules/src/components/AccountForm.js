import React, { useState } from "react";
import { createAccount } from "../services/Api";

export default function AccountForm() {
  const [form, setForm] = useState({
    name: "",
    balance: "",
    account_type: "",
    adhaar_number: "",
    password: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await createAccount(form);
    alert(res.message || res.error);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Account</h2>
      {["name", "balance", "account_type", "adhaar_number", "password"].map((field) => (
        <input key={field} name={field} placeholder={field} value={form[field]} onChange={handleChange} />
      ))}
      <button type="submit">Create</button>
    </form>
  );
}
