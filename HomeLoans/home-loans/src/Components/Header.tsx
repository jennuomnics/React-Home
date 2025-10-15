import { useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { cartLength } from "../Slices/cartSlice";
import toast from "react-hot-toast";
import { FiShoppingCart } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { useState } from "react";
import Button from "./Button";


const Header = () => {
  const navigate = useNavigate();
  const isLogin = localStorage.getItem("accessToken");
  const firstName = localStorage.getItem("firstName")
  const lastName = localStorage.getItem("lastName")
  const totalCartItem = useSelector(cartLength);
  const [showDropDown,setShowDropDown] = useState(false)

  const isAdmin = localStorage.getItem('isAdmin')

  return (
    <div className="w-full fixed z-10 top-0 left-0 bg-white shadow-md p-5 flex justify-between items-center h-[60px] ">
      <div>
        <img
          src="/logo.png"
          height="100px"
          width="100px"
          onClick={() => {
             if (isLogin) {
               navigate("/designs/home");
             }
             else {
              navigate('/')
             }
          }
           }
        />
      </div>
      <ul className="flex gap-3 items-center">
        {!isLogin && (
          <>
            <li>
              <NavLink
                to="/Login"
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-lg font-semibold transition ${
                    isActive
                      ? "bg-stone-800 text-white"
                      : "text-stone-800 hover:bg-stone-200"
                  }`
                }
              >
                Sign In
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/Register"
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-lg font-semibold transition ${
                    isActive
                      ? "bg-stone-800 text-white"
                      : "text-stone-800 hover:bg-stone-200"
                  }`
                }
              >
                Sign Up
              </NavLink>
            </li>
          </>
        )}
        {isLogin && (
          <li className="flex items-center gap-3">
           {!isAdmin && <button
              onClick={() => navigate("cart")}
              className="flex items-center text-gray-700 hover:text-black"
              aria-label="Shopping cart"
            >
              <FiShoppingCart className="h-6 w-6" />
              <span className="absolute top-3 right-14 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
                {totalCartItem}
              </span>
            </button>}

    <button
              className="ml-3 cursor-pointer"
              onClick={() => setShowDropDown(!showDropDown)}
            >
              <FaUserCircle className="text-3xl" />
            </button>
            {showDropDown && (
              <div className="bg-white h-[120px] w-[180px] absolute top-12 right-4 shadow-md z-100 rounded-xl flex flex-col items-start gap-4 p-3">
                <h2 className="text-stone-800 font-bold hover:bg-stone-200 p-1 rounded-md">
                  @{firstName}
                  {lastName}
                </h2>
      
                <Button
                 label="Logout"
                                   onClick={() => {
                    toast.success("User Logout");
                    localStorage.removeItem("accessToken");
                    localStorage.removeItem("firstName")
                    localStorage.removeItem("lastName")
                    localStorage.removeItem("isAdmin")
                    navigate("/");
                  }}
                />
                 
              </div>
            )}
          </li>
        )}
      </ul>
    </div>
  );
};

export default Header;
