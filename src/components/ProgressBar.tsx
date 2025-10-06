import React from "react";

export default function ProgressBar({ percent = 0 }: { percent?: number }) {
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div className="w-full bg-gray-200 h-3 rounded overflow-hidden">
      <div style={{ width: `${p}%` }} className="h-3 bg-green-500" />
    </div>
  );
}
