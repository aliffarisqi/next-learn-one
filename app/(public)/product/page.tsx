"use client";
import { useState } from "react";

export default function ProductsPage() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div className="p-10">Ini Halaman Product </div>
      <div>Total Product : {count}</div>
      <div className="flex gap-2">
        <button
          onClick={() => setCount(count + 1)}
          className="p-4 bg-sky-400 rounded-lg hover:cursor-pointer hover:bg-sky-600"
        >
          Add +
        </button>
        <button
          onClick={() => setCount(count - 1)}
          className="p-4 bg-red-400 rounded-lg hover:cursor-pointer hover:bg-red-600"
        >
          min -
        </button>
      </div>
    </>
  );
}
