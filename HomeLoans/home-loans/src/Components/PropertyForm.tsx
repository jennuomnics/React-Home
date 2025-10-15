import React, { useEffect, useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage, type FormikProps } from "formik";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import InputField from "../Components/InputField";
import SelectField from "../Components/SelectField";
import { updateProperty } from "../Slices/propertySlice";
import type { Property } from "../Slices/propertySlice";
import type { RootState } from "../store";
import { useNavigate } from "react-router-dom";

interface UpdatePropertyFormProps {
    mode:string,
  initialValues: Property;
  onSuccess?: () => void;
}

const PropertyForm: React.FC<UpdatePropertyFormProps> = ({
  initialValues,
  onSuccess,
}) => {
  const dispatch = useDispatch();
  const formikRef = useRef<FormikProps<any> | null>(null);
  const { location } = useSelector((s: RootState) => s.maps);

  const [preview, setPreview] = useState<string | null>(
    initialValues.imageUrl || null
  );

  const navigate = useNavigate()

 
  const buildValidationSchema = () => {
    const shape: any = {};

    if (initialValues.title)
      shape.title = yup.string().required("Title is required");

    if (initialValues.price !== undefined)
      shape.price = yup
        .number()
        .typeError("Price must be a number")
        .required("Price is required")
        .min(1, "Price must be greater than 0");

    if (initialValues.description)
      shape.description = yup.string().required("Description is required");

    if (initialValues.location)
      shape.location = yup.string().required("Location is required");

    if (initialValues.bhkType)
      shape.bhkType = yup.string().required("BHK Type is required");

    if (initialValues.bedrooms !== undefined)
      shape.bedrooms = yup
        .number()
        .typeError("Bedrooms must be a number")
        .required("Bedrooms is required")
        .min(1, "Must be at least 1");

    if (initialValues.bathrooms !== undefined)
      shape.bathrooms = yup
        .number()
        .typeError("Bathrooms must be a number")
        .required("Bathrooms is required")
        .min(1, "Must be at least 1");

    if (initialValues.kitchenCount !== undefined)
      shape.kitchenCount = yup
        .number()
        .typeError("Kitchen Count must be a number")
        .required("Kitchen Count is required")
        .min(1, "Must be at least 1");

    if (initialValues.floorNumber !== undefined)
      shape.floorNumber = yup
        .number()
        .typeError("Floor Number must be a number")
        .required("Floor Number is required")
        .min(1, "Must be at least 1");

    if (initialValues.balconies !== undefined)
      shape.balconies = yup
        .number()
        .typeError("Balconies must be a number")
        .required("Balconies is required")
        .min(0, "Must be at least 0");

    if (initialValues.pujaRoom !== undefined)
      shape.pujaRoom = yup
        .boolean()
        .required("Puja Room info is required");

    if (initialValues.plotType)
      shape.plotType = yup.string().required("Plot Type is required");

    if (initialValues.facingDirection)
      shape.facingDirection = yup.string().required(
        "Facing Direction is required"
      );

    if (initialValues.roadWidth)
      shape.roadWidth = yup.string().required("Road Width is required");

    if (initialValues.availability)
      shape.availability = yup.string().required("Availability is required");

    if (initialValues.nearbyAmenities)
      shape.nearbyAmenities = yup
        .array()
        .of(yup.string())
        .min(1, "At least one nearby amenity is required")
        .required("Nearby Amenities is required");

if (initialValues.imageUrl) {
shape.imageUrl = yup
  .mixed()
  .required("Image is required")
  .test("fileSize", "File too large (max 800KB)", (value) => {
    if (!value) return false;
    if (typeof value === "string") return true; 
    if (value instanceof File) return value.size <= 800 * 1024; 
    return false;
  })
  .test("fileType", "Unsupported file format", (value) => {
    if (!value) return false;
    if (typeof value === "string") return true; 
    if (value instanceof File)
      return ["image/jpeg", "image/png", "image/gif", "image/svg+xml"].includes(
        value.type
      );
    return false;
  })
}


    return yup.object().shape(shape);
  };

  useEffect(() => {
    if (location && formikRef.current) {
      formikRef.current.setFieldValue("location", location);
    }
  }, [location]);

  const handleSubmit = (values: any) => {
   
    let updatedValues = { ...values };
    if (values.imageUrl instanceof File) {
      updatedValues.imageUrl = URL.createObjectURL(values.imageUrl);
    }
    if(initialValues.id) {
          dispatch(
      updateProperty({
        category: initialValues.category,
        id: initialValues.id,
        updatedData: updatedValues,
      })
    );
    navigate(-1)
    }
    
  
    onSuccess?.();
  };

  
  const renderField = (key: string, values: any, setFieldValue: any) => {
    const commonProps = {
      placeholder: key.charAt(0).toUpperCase() + key.slice(1),
    };

    switch (key) {
      case "title":
      case "price":
      case "description":
      case "location":
      case "bedrooms":
      case "bathrooms":
      case "balconies":
      case "kitchenCount":
      case "floorNumber":
        return (
          <div key={key} className="md:col-span-1">
            <InputField
              label={commonProps.placeholder}
              name={key}
              type={key === "price" || key.includes("Number") || key.includes("Count") ? "number" : "text"}
              placeholder={commonProps.placeholder}
            />
          </div>
        );

      case "pujaRoom":
        return (
          <div key={key} className="md:col-span-1 flex items-center mt-2">
            <Field type="checkbox" name={key} className="mr-2" />
            <label className="text-gray-700">{commonProps.placeholder}</label>
            <ErrorMessage name={key} component="div" className="text-red-500 text-sm mt-1" />
          </div>
        );

      case "bhkType":
        return (
          <div key={key} className="md:col-span-1">
            <SelectField
              label="BHK Type"
              name={key}
              options={[
                { label: "1BHK", value: "1BHK" },
                { label: "2BHK", value: "2BHK" },
                { label: "3BHK", value: "3BHK" },
                { label: "4BHK", value: "4BHK" },
              ]}
              placeholder="Select BHK"
            />
          </div>
        );

      case "plotType":
        return (
          <div key={key} className="md:col-span-1">
            <SelectField
              label="Plot Type"
              name={key}
              options={[
                { label: "Residential", value: "Residential" },
                { label: "Commercial", value: "Commercial" },
              ]}
              placeholder="Select Plot Type"
            />
          </div>
        );

      case "facingDirection":
        return (
          <div key={key} className="md:col-span-1">
            <SelectField
              label="Facing Direction"
              name={key}
              options={[
                { label: "North", value: "North" },
                { label: "South", value: "South" },
                { label: "East", value: "East" },
                { label: "West", value: "West" },
              ]}
              placeholder="Select Direction"
            />
          </div>
        );

      case "availability":
        return (
          <div key={key} className="md:col-span-1">
            <SelectField
              label="Availability"
              name={key}
              options={[
                { label: "Available", value: "Available" },
                { label: "Not Available", value: "Not Available" },
              ]}
              placeholder="Select Availability"
            />
          </div>
        );

      case "roadWidth":
        return (
          <div key={key} className="md:col-span-1">
            <InputField
              label="Road Width"
              name={key}
              placeholder="Road Width in meters"
            />
          </div>
        );

      case "nearbyAmenities":
        return (
          <div key={key} className="md:col-span-1">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Nearby Amenities
            </label>
            <Field name={key}>
              {({ field, form }: any) => {
                const [inputValue, setInputValue] = useState(
                  Array.isArray(field.value) ? field.value.join(", ") : ""
                );

                return (
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onBlur={() => {
                      const arr = inputValue
                        .split(",")
                        .map((s: string) => s.trim())
                        .filter(Boolean);
                      form.setFieldValue(key, arr);
                    }}
                    placeholder="e.g., Park, School, Hospital"
                    className="w-full p-3 border rounded-md focus:outline-none focus:ring-1 border-gray-300 focus:border-stone-800 focus:ring-stone-800"
                  />
                );
              }}
            </Field>
            <ErrorMessage
              name={key}
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>
        );

      case "imageUrl":
        return (
          <div key={key} className="md:col-span-1">
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Upload Image
            </label>
            <Field name={key}>
              {({ form }: any) => (
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.currentTarget.files?.[0];
                    form.setFieldValue(key, file || "");
                    if (file) setPreview(URL.createObjectURL(file));
                  }}
                  className="w-full text-gray-900 bg-white border border-gray-300 rounded-md cursor-pointer focus:outline-none"
                />
              )}
            </Field>
            {preview && (
              <div className="mt-4">
                <p className="mb-2 text-sm font-medium text-gray-900">Preview:</p>
                <img
                  src={preview}
                  alt="Preview"
                  className="max-w-full max-h-48 rounded border border-gray-300"
                />
              </div>
            )}
            <ErrorMessage
              name={key}
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Formik
      innerRef={formikRef}
      initialValues={initialValues}
      validationSchema={buildValidationSchema()}
      onSubmit={handleSubmit}
    >
      {({ values, setFieldValue }) => (
        <Form className="grid grid-cols-1 md:grid-cols-4 gap-4 ">
          {Object.keys(initialValues).map((key) =>
            renderField(key, values, setFieldValue)
          )}
          <div className="md:col-span-4 ">
            <button 
            type="button"
            className="mr-4 w-50 px-4 py-2 bg-stone-800 text-white rounded-md"
            onClick={() => navigate(-1)}
           >
                Cancel Update
            </button>
            <button
              type="submit"
              className="w-50 px-4 py-2 bg-stone-800 text-white rounded-md"
            >
              Update Propert
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default PropertyForm;
