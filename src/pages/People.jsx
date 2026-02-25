import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Searchbar from "../components/Searchbar";
import EmployeeCard from "../components/EmployeeCard";
import PaginationBar from "../components/PaginationBar";
import employees from "../pages/Employee";
import "/src/peopledashboard.css";

export default function People() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile]       = useState(false);
  const [search, setSearch]           = useState("");
  const [time, setTime]               = useState("02:03:02");
  const [rowsPerPage, setRowsPerPage] = useState(100);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 992);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!isMobile) setSidebarOpen(false);
  }, [isMobile]);

  

  const filtered = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pd-root">
      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="pd-overlay visible"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        isMobile={isMobile}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content */}
      <main className="pd-main">
        <Header
          time={time}
          isMobile={isMobile}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <Searchbar value={search} onChange={setSearch} />

        {/* Employee Cards */}
        <div className="pd-cards-grid">
          {filtered.map((emp) => (
            <EmployeeCard key={emp.id} employee={emp} />
          ))}
        </div>

        <PaginationBar
          rowsPerPage={rowsPerPage}
          currentRange={`1–${rowsPerPage}`}
          total={500}
          onRowsChange={setRowsPerPage}
        />
      </main>
    </div>
  );
}