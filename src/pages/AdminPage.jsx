import AdminEvents from "../components/admin/AdminEvents";
import AdminContact from "../components/admin/AdminContact";
import AdminLayout from "../components/admin/AdminLayout";

function AdminPage() {
  return (
    <>
      {/* Que Google no indexe las páginas del panel (React 19 sube esta etiqueta al <head>) */}
      <meta name="robots" content="noindex, nofollow" />
      <title>Dashboard · La Bermeja</title>
      <AdminLayout>
        <AdminEvents />
        <AdminContact />
      </AdminLayout>
    </>
  );
}

export default AdminPage;
