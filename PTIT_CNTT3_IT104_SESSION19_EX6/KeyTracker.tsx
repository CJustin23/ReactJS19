import { useState } from "react"
import React ,{useEffect} from 'react'

export default function KeyTracker() {
  const [key, setKey] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setKey(event.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div>
      <p>Phím bạn vừa bấm là</p>
      <button style={{ backgroundColor: key ? "lightblue" : "lightgray" }}>{key}</button>
    </div>
  )
}