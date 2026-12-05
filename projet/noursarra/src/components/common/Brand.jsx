import React from "react";

export default function Brand({ light = false }) {
  return (
    <div className={`brand ${light ? "brand-light" : ""}`}>
      <span className="brand-mark">V</span>
      <span>voltrak<span className="brand-dot">.</span></span>
    </div>
  );
}
