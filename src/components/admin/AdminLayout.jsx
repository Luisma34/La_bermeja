import AdminNavbar from "./AdminNavbar";

function AdminLayout({ children }) {
  return (
    <div className="min-h-dvh flex flex-col bg-zinc-950">
      <AdminNavbar />
      <main className="flex-1 pt-15 pb-20 px-6">
        <div className="max-w-5xl mx-auto font-body text-white     text-sm leading-relaxed space-y-6 ">
          {children}
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
