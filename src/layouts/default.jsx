import { NavbarScroll } from "../components/scroll";
import { Footer } from "../components/footer";
import { Outlet } from "react-router-dom";
// import "../CSS/default.css"

export const DefaultLayout = () => {
  return (
    <>
      <NavbarScroll />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
