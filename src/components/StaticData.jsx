import { Outlet } from "react-router";
import Header from "./reusable/Header";
import Footer from "./reusable/Footer";

export default function StaticData() {
  return (
    <>
      <Header />
      <main>{<Outlet />}</main>
      <Footer />
    </>
  );
}
