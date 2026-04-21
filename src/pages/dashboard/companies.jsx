import Layout from "../../components/layout/layout";
import Table from "../../components/ui/table";
import useFetch from "../../hooks/useFetch";

export default function Companies() {
  const { data, loading, error } = useFetch("/companies");

  return (
    <Layout>
      <h1 className="text-2xl mb-4">Companies</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {data && <Table data={data} columns={["name", "email", "status"]} />}
    </Layout>
  );
}
