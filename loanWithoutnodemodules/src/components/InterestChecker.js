import React, { useEffect, useState } from "react";

export default function InterestChecker({ token }) {
  const [interestData, setInterestData] = useState(null);

  useEffect(() => {
    async function fetchInterest() {
      const res = await fetch("http://localhost:5000/calculate_interest", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setInterestData(data);
    }
    fetchInterest();
  }, [token]);

  return interestData ? (
    <div>
      <h3>Interest Details</h3>
      <p>Annual Interest: ₹{interestData.annual_interest}</p>
      <p>{interestData.message}</p>
    </div>
  ) : (
    <p>Loading interest...</p>
  );
}
