export default function Table({ data = [], columns = [] }) {
  if (!data.length) return <p className="text-gray-500">No records found.</p>;

  const headers = columns.length ? columns : Object.keys(data[0]);

  return (
    <table className="w-full bg-white shadow rounded">
      <thead>
        <tr className="bg-gray-200">
          {headers.map((col) => (
            <th key={col} className="p-2 text-left capitalize">{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} className="border-t">
            {headers.map((col) => (
              <td key={col} className="p-2">{row[col] ?? "-"}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
