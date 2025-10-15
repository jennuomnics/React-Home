import * as yup from "yup";

const validPassword =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


export const phoneSchema = yup.object({
  mobilenumber: yup
    .string()
    .matches(
      /^[1-9][0-9]{9}$/,
      "Phone number is not valid. It should be a 10-digit Indian number not starting with 0."
    )
    .required("Phone number is required"),
});







export const registerSchema = yup.object({
  firstName: yup.string().required("First Name is required"),
  lastName: yup.string().required("Last Name is required"),
  email: yup.string().email("Enter a valid Email").required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .test("password-strength", function (value) {
      if (!value) return false;
      if (value.length < 8) return this.createError({ message: "Password must be at least 8 characters long" });
      if (!/[A-Z]/.test(value)) return this.createError({ message: "Password must include at least 1 uppercase letter" });
      if (!/\d/.test(value)) return this.createError({ message: "Password must include at least 1 number" });
      if (!/[@#$%]/.test(value)) return this.createError({ message: "Password must include at least 1 special character (@#$%)" });
      return true;
    }),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),
});


export const loginSchema = yup.object({
  email:yup.string().email("Enter Valid Email").required("Email Is Required"),
  password:yup.string().required("Password Is Required")
})

export const addHomeValidation = yup.object({
  title: yup.string().required("Title is required"),
  location: yup.string().required("Location is required"),
  price: yup
    .number()
    .required("Price is required")
    .positive("Price must be greater than 0"),
  description: yup.string().required("Description is required"),
  imageUrl: yup.string().required("ImageUrl is required"),
  bhkType: yup.string().required("BHK Type is required"),
  bedrooms: yup
    .number()
    .required("Bedrooms count is required")
    .min(1, "Must be at least 1"),
  bathrooms: yup
    .number()
    .required("Bathrooms count is required")
    .min(1, "Must be at least 1"),
  kitchenCount: yup
    .number()
    .required("Kitchen count is required")
    .min(1, "Must be at least 1"),
  pujaRoom: yup.boolean().required("Puja Room info is required"),
  ac: yup.boolean().required("AC info is required"),
  amenitiesNearby: yup
    .array()
    .of(yup.string())
    .required("Amenities nearby are required"),
});



const getBhkSchemaByCategory = (category: string) => {
  switch (category) {
    case "homes":
      return yup.object({
        bedrooms: yup
          .number()
          .typeError("Bedrooms must be a number")
          .required("Bedrooms is required")
          .min(1, "Must be at least 1"),
        bathrooms: yup
          .number()
          .typeError("Bathrooms must be a number")
          .required("Bathrooms is required")
          .min(1, "Must be at least 1"),
        kitchenCount: yup
          .number()
          .required("Kitchen count required")
          .min(1),
        pujaRoom: yup.boolean().required("Puja Room info is required"),
      });

    case "plots":
      return yup.object({
        areaSqFt: yup
          .number()
          .required("Area (sq ft) is required")
          .positive("Area must be greater than 0"),
        plotType: yup.string().required("Plot type is required"),
        facingDirection: yup.string().required("Facing direction is required"),
        roadWidth: yup.string().required("Road width is required"),
        availability: yup.string().required("Availability is required"),
      });

    case "flats":
      return yup.object({
        bedrooms: yup
          .number()
          .typeError("Bedrooms must be a number")
          .required("Bedrooms is required")
          .min(1, "Must be at least 1"),
        bathrooms: yup
          .number()
          .typeError("Bathrooms must be a number")
          .required("Bathrooms is required")
          .min(1, "Must be at least 1"),
        balconies: yup
          .number()
          .typeError("Balconies must be a number")
          .required("Balconies is required")
          .min(1, "Must be at least 1"),
        floorNumber: yup
          .number()
          .typeError("Floor Number must be a number")
          .required("Floor Number is required")
          .min(1, "Must be at least 1"),
    
      });

    default:
      return yup.object({
        bedrooms: yup.number().required("Bedrooms required").min(1),
        bathrooms: yup.number().required("Bathrooms required").min(1),
      });
  }
};

export const getStepValidateSchema = (category: string) => [
 
  yup.object({
    title: yup.string().required("Title is required"),
    price: yup.number().required("Price is required").min(1,"Price must be greater than 0"),
    description: yup.string().required("Description is required"),
    category: yup.string().required("Category is required"),
  }),

  yup.object({
    location: yup.string().required("Location is required"),
  }),

 
  getBhkSchemaByCategory(category),


  yup.object({
    nearbyAmenities: yup
    .array()
    .of(yup.string())
    .required("Amenities nearby are required"),
    imageUrl: yup
      .mixed()
      .required("Image is required")
      .test("fileSize", "File too large (max 800KB)", (value) => {
        return value && value instanceof File && value.size <= 800 * 1024;
      })
      .test("fileType", "unsupported file format", (value) => {
        return (
          value &&
          value instanceof File &&
          ["image/jpeg", "image/png", "image/gif", "image/svg+xml"].includes(
            value.type
          )
        );
      }),
  }),
];
