import React from "react";
import { ArrowNavIcon } from "../Icons";

export default function PaginationBar({
  rowsPerPage = 100,
  currentRange = "1-100",
  total = 500,
  onRowsChange,
}) {
  return (
    <div className="pd-pagination">
      <div className="pd-rows-per-page">
        <span className="pd-pagin-text">Rows per page:</span>
        <div className="pd-rows-select-wrap">
          <select
            className="pd-select"
            value={rowsPerPage}
            onChange={(e) => onRowsChange && onRowsChange(Number(e.target.value))}
            aria-label="Rows per page"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
      </div>

      <div className="pd-pagin-nav">
        <span className="pd-pagin-text">
          {currentRange} of {total}
        </span>
        <button className="pd-pagin-btn" aria-label="Previous page">
          <ArrowNavIcon dir="left" />
        </button>
        <button className="pd-pagin-btn" aria-label="Next page">
          <ArrowNavIcon dir="right" />
        </button>
      </div>
    </div>
  );
}