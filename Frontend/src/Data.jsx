import { useEffect, useState } from "react";

function Data() {
  const [name, setName] = useState("");

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setName(data.value);
    };

    return () => socket.close();
  }, []);

  return (
    <div className="h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold">
         Live Value: {name}
      </h1>
    </div>
  );
}

export default Data;
