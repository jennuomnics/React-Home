import { Formik, Form, type FormikHelpers } from "formik";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

import Header from "../../Components/Header";
import InputField from "../../Components/InputField";
import Button from "../../Components/Button";
import api from "../../axios";
import { registerSchema } from "../../schema/YupValidation";
import Footer from "../../Components/Footer";

interface Values {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
  confirmPassword: string;
}

const Register = () => {
  const navigate = useNavigate();

  const handleSubmit = async (values: Values, actions: FormikHelpers<Values>) => {
    try {
      const response = await api.post("/register", values);
      actions.resetForm();
      toast.success("User Registered Successfully");
      if (response.status === 201) {
        navigate("/Login");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(`${error.response?.data?.message}`);
      }
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <Header />

      <div className="flex flex-1 ">
       
        <div className="flex flex-col justify-center px-30 w-full md:w-1/2 ">
          <h1 className="text-3xl font-bold mb-2 text-gray-900">
            Sign Up
          </h1>

          <Formik<Values>
            initialValues={{
              firstName: "",
              lastName: "",
              email: "",
              password: "",
              confirmPassword: "",
            }}
            validationSchema={registerSchema}
            onSubmit={handleSubmit}
          >
            <Form className="flex flex-col gap-1">
            
              <div className="flex gap-2">
                <InputField
                  label="First Name"
                  name="firstName"
                  placeholder="Enter First Name"
                  required
                  className="w-55"
                />
                <InputField
                  label="Last Name"
                  name="lastName"
                  placeholder="Enter last Name"
                  required
                  className="w-55"
                />
              </div>

              
              <InputField
                label="Email"
                name="email"
                type="email"
                placeholder="Enter Your Email"
                required
                className="w-112"
              />

             
              <InputField
                label="Password"
                name="password"
                type="password"
                placeholder="Min 8 chars, 1 Upper, 1 Number, Symbol @#$%"
                required
                showToggle
                className="w-112"
              />
          

           
              <InputField
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                placeholder="Confirm Your Password"
                required
                showToggle
                className="w-112"
              />

              
              <div className="flex justify-start mt-2">
                <Button type="submit" label="Sign Up" className="w-40" />
              </div>
            </Form>
          </Formik>
        </div>

     
        <div className="hidden md:block w-1/2 mt-22">
          <img
            src="https://legacy.scribie.com/assets/front/illustrations/Welcome-to-scribie-512x391.svg"
            alt="Login Illustration"
            className="w-[90%] h-full object-cover"
          />
        </div>
      </div>
      
    </div>
  );
};

export default Register;
