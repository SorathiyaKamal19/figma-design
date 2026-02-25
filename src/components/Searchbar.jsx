import React from "react";
import {
  SearchIcon, DownloadIcon, FilterIcon,
  PlusIcon, GridIcon, ListIcon, OrgIcon,
} from "../Icons";

export default function Searchbar({ value, onChange }) {
  return (
    <div className="pd-searchbar-row">
      {/* Search Input */}
      <div className="pd-search-input-wrap">
        <SearchIcon />
        <input
          type="text"
          className="pd-search-input pill"
          placeholder="Search by Employee Name or Number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Search employees"
        />
      </div>

      {/* Action Buttons */}
      <div className="pd-btn-group">
        <button className="pd-light-btn" aria-label="Download">
          <DownloadIcon />
        </button>
        <button className="pd-light-btn" aria-label="Filter">
          <FilterIcon />
        </button>
        <button className="pd-dark-btn" aria-label="Add employee">
          <PlusIcon />
        </button>
        <button className="pd-light-btn" aria-label="Grid view">
          <GridIcon />
        </button>
        <button className="pd-light-btn" aria-label="List view">
          <ListIcon />
        </button>
        <button className="pd-light-btn" aria-label="Org chart">
          <OrgIcon />
        </button>
      </div>
    </div>
  );
}