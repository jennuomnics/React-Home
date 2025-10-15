import { BrowserRouter,Navigate,Route,Routes } from "react-router-dom";
import {Toaster} from 'react-hot-toast'
import Login from "./Pages/Login/Login";
import AppLayout from "./Components/AppLayout";
import Register from "./Pages/Register/Register";
import Home from "./Components/Home";
import Cart from "./Pages/Cart/Cart";
import CheckOuth from "./Components/CheckOuth";
import Properties from "./Pages/Properties/Properties";
import UpdatePropertyPage from "./Pages/Properties/UpdatePropertyPage";



const App = () => {
  return (
    <BrowserRouter>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/Register" element={<Register />} />

            <Route
              path="/designs"
              element={
                <CheckOuth>
                  <AppLayout />
                </CheckOuth>
              }
            >
              <Route index element={<Navigate replace to="home" />} />
              <Route path="home" element={<Properties />} />
              <Route path="update/:id" element={<UpdatePropertyPage />} /> {/* ✅ new route */}
      
              <Route path="cart" element={<Cart />} />
      
            </Route>
          </Routes>
      
        <Toaster position="top-center" />
    </BrowserRouter>
  );
}


export default App;