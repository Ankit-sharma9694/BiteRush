import AdminNavbar from "./AdminNavbar";

export const metadata = {
  title: "Admin — PizaViza",
};

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-char-deep
     text-flour selection:bg-tomato selection:text-white ">
      <AdminNavbar />
      <main className=" mx-auto mt-0 pt-0 ">
        {children}
      </main>
    </div>
  );
}