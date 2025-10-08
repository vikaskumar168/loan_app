import React, { useState } from "react";

export default function LoanForm({ token }) {
  const [loan_type, setLoanType] = useState("");
  const [tan_number, setTanNumber] = useState("");
  const [pancard_number, setPanCardNumber] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ loan_type, tan_number, pancard_number });
    const res = await fetch(`http://localhost:5000/loan?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Apply for Loan</h2>
      <input placeholder="Loan Type" value={loan_type} onChange={(e) => setLoanType(e.target.value)} />
      <input placeholder="TAN Number (if current)" value={tan_number} onChange={(e) => setTanNumber(e.target.value)} />
      <input placeholder="PAN Card Number" value={pancard_number} onChange={(e) => setPanCardNumber(e.target.value)} />
      <button type="submit">Apply</button>

      {result && (
        <div>
          <h3>Loan Result</h3>
          {result.error ? <p>{result.error}</p> : <p>Eligible Loan: ₹{result.eligible_loan}</p>}
        </div>
      )}
    </form>
  );
}
