import Layout from "../../components/layout/layout";
import Table from "../../components/ui/table";
import useFetch from "../../hooks/useFetch";

export default function Rides() {
  const { data, loading, error } = useFetch("/rides");

  return (
    <Layout>
      <h1 className="text-2xl mb-4">Rides</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {data && <Table data={data} columns={["rider", "destination", "status", "date"]} />}
    </Layout>
  );
}
