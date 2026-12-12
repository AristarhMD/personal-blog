import { Outlet } from "react-router";
import Header from "./reusable/Header";
import Footer from "./reusable/Footer";

export default function StaticData() {
  return (
    <div className="relative overflow-hidden">
      <Header />
      <main>{<Outlet />}</main>
      <Footer />
      <div className="absolute top-15 left-1/2 -translate-x-1/2 -z-1 h-full w-[88.91%] max-w-155 border-x border-n2n7 "></div>
    </div>
  );
}
