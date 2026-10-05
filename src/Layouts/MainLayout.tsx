import { Outlet } from "react-router-dom";
import SideBar from "../Components/SideBar";
import TopSection from "../Components/TopSection";
// import Btop from "../Components/Btop";

function MainLayout() {
  return (
    <main className="flex bg-[#090D1A]">
      <SideBar />
      <div>
        <TopSection />
        <Outlet />
      </div>
      {/* <Btop /> */}
    </main>
  );
}
export default MainLayout;
