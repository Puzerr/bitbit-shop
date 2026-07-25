import { Outlet, Navigate } from "react-router";

function Layout() {
  return (
    <>
      <main className="flex flex-1 flex-col h-screen m-6">
        <Outlet />
      </main>
      <Navigate to="/login" />
    </>
  );
}

export default Layout;
