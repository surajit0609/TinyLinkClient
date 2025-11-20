import { useEffect, useState } from 'react';

export default function HealthStatus() {
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";
  const [health, setHealth] = useState(null);

  const fetchHealth=async()=>{
    try{
        const res = await fetch(`${BASE_URL}/health`, {
    headers: {
      "Content-Type": "application/json"
    }
    })
    const data=await res.json();
    console.log(data);
    setHealth(data);
}
    catch(err){

    }
  }

  useEffect(() => {
    fetchHealth();
  }, []);

  console.log(health);
  if (!health) return <p>Checking health...</p>;

  return (
    <p className={health.ok ? "text-green-600" : "text-red-600"}>
      System: {health.ok ? "OK" : "DOWN"} (v{health.version})
    </p>
  );
}
