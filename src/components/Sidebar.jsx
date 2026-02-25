import React from "react";
import {
  HomeIcon, UserIcon, PeopleIcon, TeamIcon,
  ProjectIcon, HiringIcon, ReportIcon,
  GearIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon,
} from "../Icons";

const navItems = [
  { label: "Home",            Icon: HomeIcon,    hasArrow: false },
  { label: "My Info",         Icon: UserIcon,    hasArrow: true  },
  { label: "People",          Icon: PeopleIcon,  hasArrow: false, active: true },
  { label: "Team Management", Icon: TeamIcon,    hasArrow: true  },
  { label: "Project Setup",   Icon: ProjectIcon, hasArrow: true  },
  { label: "Hiring",          Icon: HiringIcon,  hasArrow: false },
  { label: "Report",          Icon: ReportIcon,  hasArrow: false },
];

export default function Sidebar({ isOpen, isMobile, onClose }) {
  return (
    <aside className={`pd-sidebar ${isOpen ? "open" : ""}`}>
      {/* Logo */}
      <div className="pd-logo-area">
        <img src="assets/header.png" />
        {isMobile ? (
          <button className="pd-collapse-btn" onClick={onClose} aria-label="Close menu">
            <CloseIcon />
          </button>
        ) : (
          <button className="pd-collapse-btn" aria-label="Collapse sidebar">
            <ChevronLeftIcon />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="pd-nav">
        {navItems.map(({ label, Icon, hasArrow, active }) => (
          <div
            key={label}
            className={`pd-nav-item ${active ? "active" : ""}`}
            role="button"
            tabIndex={0}
          >
            <span className="pd-nav-icon"><Icon /></span>
            <span className="pd-nav-label">{label}</span>
            {hasArrow && (
              <span className="pd-nav-arrow">
                <ChevronRightIcon color="rgba(255,255,255,0.5)" />
              </span>
            )}
          </div>
        ))}
      </nav>

      {/* Settings */}
      <div className="pd-settings-area">
        <div className="pd-settings-divider" />
        <div className="pd-settings-item" role="button" tabIndex={0}>
          <span className="pd-nav-icon"><GearIcon size={18} /></span>
          <span className="pd-nav-label">Settings</span>
        </div>
      </div>
    </aside>
  );
}