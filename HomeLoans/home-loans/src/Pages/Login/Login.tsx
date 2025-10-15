import { Formik, Form } from "formik";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import api from "../../axios";
import Header from "../../Components/Header";
import InputField from "../../Components/InputField";
import Button from "../../Components/Button";
import { loginSchema } from "../../schema/YupValidation";
import Footer from "../../Components/Footer";

interface Values {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState("");

  const handleLogin = async (values: Values) => {
    try {
      const response = await api.post("/login", {
        email: values.email,
        password: values.password,
      });

      if (response.status === 200) {
        toast.success("Successfully Logged In");
        localStorage.setItem("accessToken", response.data.accessToken);
        localStorage.setItem("firstName", response.data.firstName);
        localStorage.setItem("lastName", response.data.lastName);
        if (response.data.role === "admin") {
          localStorage.setItem("isAdmin", "true");
        }
        navigate("/designs");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error("Error while logging in");
        setLoginError(error.response?.data?.message || "Login failed");
      }
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <Header />
      <div className="flex flex-1">
        
        <div className="flex flex-col justify-center px-20 w-full md:w-1/2">
          <h1 className="text-5xl font-bold mb-3 text-gray-900">
            Find Your Dream Home
          </h1>
          <p className="text-gray-500 mb-10">
            Sign in to explore the best properties and exclusive listings in your area.
          </p>

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={loginSchema}
            onSubmit={handleLogin}
          >
            <Form className="flex flex-col">
              <InputField
                label="Email"
                name="email"
                type="email"
                placeholder="Enter Your Email"
                required
                className="w-4/5"
              />


              <InputField
                label="Password"
                name="password"
                type="password"
                placeholder="Enter Your Password"
                required
                showToggle
                className="w-4/5" 
              />


              {loginError && (
                <p className="text-red-600  text-sm mb-5">
                  {loginError}
                </p>
              )}

              <Button
                type="submit"
                label="Sign In"
                className="w-40 self-start"
              />

              <p className="text-sm mt-6 text-gray-700">
                Don’t have an account?{" "}
                <Link
                  to="/Register"
                  className="text-stone-800 font-semibold hover:underline"
                >
                  Sign Up
                </Link>
              </p>
            </Form>
          </Formik>
        </div>


        <div className="hidden md:block w-1/2">
          <img
            src="https://cdn.dribbble.com/userupload/14898990/file/original-ba68e98ea10e1867e831884c3b153387.png?resize=1504x1128&vertical=center"
            alt="Login Illustration"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
     
    </div>
  );
};

export default Login;
