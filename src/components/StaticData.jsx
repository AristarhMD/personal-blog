import { Outlet } from "react-router";
import Header from "./reusable/Header";

export default function StaticData() {
  return (
    <>
      <Header />
      <main>{<Outlet />}</main>
      <footer className="pb-4">
        <h2>Test footer</h2>
      </footer>
    </>
  );
}
