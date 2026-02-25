import React from "react";
import { GearIcon } from "../Icons";

export default function EmployeeCard({ employee }) {
  return (
    <div className="pd-card" role="button" tabIndex={0} aria-label={`${employee.name} – ${employee.role}`}>
      <div className="pd-profile-wrapper">
        <img
          src={employee.photo}
          alt={employee.name}
          className="pd-profile-img"
          loading="lazy"
        />
        <div className="pd-gear-badge" aria-hidden="true">
          <GearIcon size={14} />
        </div>
      </div>

      <p className="pd-emp-name">{employee.name}</p>
      <p className="pd-emp-role">{employee.role}</p>

      <div className="pd-dots-row" aria-hidden="true">
        {employee.dots.map((color, i) => (
          <span key={i} className="pd-dot" style={{ backgroundColor: color }} />
        ))}
      </div>
    </div>
  );
}