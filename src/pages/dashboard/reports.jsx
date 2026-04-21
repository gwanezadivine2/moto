import Layout from "../../components/layout/layout";
import useFetch from "../../hooks/useFetch";

export default function Reports() {
  const { data, loading, error } = useFetch("/reports");

  return (
    <Layout>
      <h1 className="text-2xl mb-4">Reports</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {data && (
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white shadow rounded p-4">
            <h2 className="font-bold">Total Riders</h2>
            <p className="text-3xl">{data.totalRiders ?? 0}</p>
          </div>
          <div className="bg-white shadow rounded p-4">
            <h2 className="font-bold">Total Rides</h2>
            <p className="text-3xl">{data.totalRides ?? 0}</p>
          </div>
          <div className="bg-white shadow rounded p-4">
            <h2 className="font-bold">Total Companies</h2>
            <p className="text-3xl">{data.totalCompanies ?? 0}</p>
          </div>
          <div className="bg-white shadow rounded p-4">
            <h2 className="font-bold">Total Cooperatives</h2>
            <p className="text-3xl">{data.totalCooperatives ?? 0}</p>
          </div>
        </div>
      )}
    </Layout>
  );
}
