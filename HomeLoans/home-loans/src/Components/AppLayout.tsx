import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const AppLayout = () => {
  return (
    <div>
     
      <Header />
      <div className="flex flex-col  bg-gray-50 mt-[50px]">
     
       
          <Outlet />
       

       
        <Footer />
      </div>
    </div>
  );
};

export default AppLayout;
