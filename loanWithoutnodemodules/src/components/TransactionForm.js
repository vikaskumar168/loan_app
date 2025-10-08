import React, { useState } from "react";
import { processTransaction } from "../services/Api";

export default function TransactionForm({ token, onSuccess }) {
  const [amount, setAmount] = useState("");
  const [isDeposit, setIsDeposit] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await processTransaction({ amount, is_deposit: isDeposit }, token);
    alert(res.message || res.error);
    if (res.message && onSuccess) onSuccess(); // Refresh balance
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Transaction</h2>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={isDeposit}
            onChange={() => setIsDeposit(!isDeposit)}
          />
          Deposit
        </label>
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}
