import React from "react";
import { ClockIcon, ChatIcon, BellIcon, HamburgerIcon } from "../Icons";

export default function Header({  isMobile, onMenuClick }) {
  return (
    <header className="pd-header">
      <div className="pd-header-left">
        {isMobile && (
          <button
            className="pd-menu-btn"
            onClick={onMenuClick}
            aria-label="Open menu"
          >
            <HamburgerIcon />
          </button>
        )}
        <h1 className="pd-page-title">People</h1>
      </div>

      <div className="pd-header-right ">
        <span className="pd-mst-badge p-2">MST</span>

        <span className="pd-clock-row p-2">
          <ClockIcon />
          <span>02:03:02</span>
        </span>

      
        <button className="pd-header-icon-btn" aria-label="Notifications">
          <BellIcon />
        </button>

        <img
          src="https://i.pravatar.cc/40?img=5"
          alt="My Profile"
          className="pd-avatar"
        />
      </div>
    </header>
  );
}