import { useEffect, useMemo, useState } from "react";

const API =
  "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json";
const PAGE_SIZE = 10;

function App() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch on first render
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(API);
        if (!res.ok) throw new Error("bad status");
        const data = await res.json();
        setRows(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error(e);
        alert("failed to fetch data");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));

  // Keep page in bounds if data length changes
  useEffect(() => {
    setCurrentPage((p) => Math.min(Math.max(1, p), totalPages));
  }, [totalPages]);

  const pageRows = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return rows.slice(start, start + PAGE_SIZE);
  }, [rows, currentPage]);

  const goPrev = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };
  const goNext = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };

  return (
    <div className="wrap">
      <h1>Employee Data Table</h1>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th style={{ width: 64 }}>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th style={{ width: 120 }}>Role</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map(({ id, name, email, role }) => (
                <tr key={id}>
                  <td>{id}</td>
                  <td>{name}</td>
                  <td>{email}</td>
                  <td>{role}</td>
                </tr>
              ))}
              {pageRows.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center" }}>
                    No data
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="pager">
            <button onClick={goPrev} disabled={currentPage === 1}>
              Previous
            </button>

            {/* Page indicator (requirement: page number must change) */}
            <button className="page-indicator" disabled>
              {currentPage}
            </button>

            <button onClick={goNext} disabled={currentPage === totalPages}>
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
export default App;
