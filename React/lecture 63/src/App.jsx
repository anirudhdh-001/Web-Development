import { useState } from 'react'
import { useEffect } from 'react';
function App() {
  useEffect(() => {
    console.log("Effect runs");

    return () => {
      console.log("Cleanup runs");
    };
  }, []);
  return (
    <>
      <h1>hi</h1>
    </>
  )
}

export default App