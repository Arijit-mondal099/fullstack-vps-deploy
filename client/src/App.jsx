import { useEffect } from "react";
import { useState } from "react";

const App = () => {
  const [data, setData] = useState(null);

  const check_health = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/health");
      await res.json();

      if (res.status === 200) setData("Server is running.");
    } catch (error) {
      console.error(error);
      setData("Server isn't running.");
    }
  };

  useEffect(() => {
    check_health();
  }, []);

  return (
    <div>
      <h1>Wellcome to the Client</h1>
      <p>{data}</p>
    </div>
  );
};

export default App;
