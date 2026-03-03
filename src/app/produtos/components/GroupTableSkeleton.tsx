export default function GroupTableSkeleton() {
  const columnsCount = 4;
  const rowsCount = 5;

  return (
    <div className="table-responsive h-[500px] overflow-y-scroll scrollbar-none">
      <table className="table">
        <thead className="table-light">
          <tr>
            {Array.from({ length: columnsCount }).map((_, idx) => (
              <th key={idx}>
                <div style={{ background: '#e0e0e0', height: 16, borderRadius: 4, width: '80%' }} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rowsCount }).map((_, rowIdx) => (
            <tr key={rowIdx}>
              {Array.from({ length: columnsCount }).map((_, colIdx) => (
                <td key={colIdx}>
                  <div style={{ background: '#e0e0e0', height: 14, borderRadius: 4, width: '80%', margin: '4px 0' }} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
