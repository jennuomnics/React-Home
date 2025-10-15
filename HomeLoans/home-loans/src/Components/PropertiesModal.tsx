// TestModal.tsx
import React, { useEffect, useState, useRef } from "react";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Box from "@mui/material/Box";
import { Formik, Form, Field, ErrorMessage, type FormikHelpers, type FormikProps, useFormikContext } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import { IoLocation } from "react-icons/io5";

import InputField from "./InputField";
import SelectField from "./SelectField";
import MapView from "./MapView";

import { getStepValidateSchema } from "../schema/YupValidation";
import { addProperty, updateProperty } from "../Slices/propertySlice";
import type { Property } from "../Slices/propertySlice";
import type { RootState } from "../store";

interface ModalProps {
  open: boolean;
  setOpen: (b: boolean) => void;
  handleOpen: () => void;
  handleClose: () => void;
  fun: "Add" | "Update";
  initialValues?: Property;
}

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 800,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

interface preImage {
  previewImage: string;
}

export const ImagePreview = ({ previewImage }: preImage) => {
  const { values } = useFormikContext<any>();
  const [preview, setPreview] = useState<string | null>(previewImage);

  useEffect(() => {
    if (values.imageUrl) {
      const objectUrl = URL.createObjectURL(values.imageUrl);

      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [values.imageUrl]);

  if (!preview) return null;

  return (
    <div className="mt-4">
      <p className="mb-2 text-sm font-medium text-gray-900 dark:text-white">
        Preview:
      </p>
      <img
        src={preview}
        alt="Preview"
        className="max-w-full max-h-48 rounded border border-gray-300"
      />
    </div>
  );
};


const TestModal: React.FC<ModalProps> = ({ open, handleClose, fun, initialValues }) => {
  const [openMap, setOpenMap] = useState(false);
  const [showParentModal, setShowParentModal] = useState(true);
  const [step, setStep] = useState(0);
  const dispatch = useDispatch();
  const { location } = useSelector((s: RootState) => s.maps);

  const formikRef = useRef<FormikProps<any> | null>(null);
  const [category, setCategory] = useState<string>(initialValues?.category || "");

  const stepSchemas = getStepValidateSchema(category);

  const nextStep = () => setStep((s) => Math.min(s + 1, stepSchemas.length - 1));
  const prevStep = () => setStep((s) => Math.max(s - 1, 0));
  const isLastStep = step === stepSchemas.length - 1;

  const handleFinalSubmit = (values: any, actions: FormikHelpers<any>) => {
    if (fun === "Add") {
      const objectUrl = URL.createObjectURL(values.imageUrl);
      dispatch(
        addProperty({
          category: values.category || category,
          propertyData: { id: uuidv4(), ...values, imageUrl: objectUrl },
        })
      );
    } 
    actions.resetForm();
    setStep(0);
    handleClose();
  };

  const getFieldsForCategory = (cat: string) => {
    switch (cat) {
      case "homes":
        return [
          { name: "bhkType", type: "select", label: "BHK Type", options: [{ label: "1BHK", value: "1BHK" }, { label: "2BHK", value: "2BHK" }, { label: "3BHK", value: "3BHK" }, { label: "4BHK", value: "4BHK" }] },
          { name: "bedrooms", type: "number", label: "Bedrooms" },
          { name: "bathrooms", type: "number", label: "Bathrooms" },
          { name: "kitchenCount", type: "number", label: "Kitchen Count" },
          { name: "pujaRoom", type: "checkbox", label: "Puja Room" },
        ];
      case "plots":
        return [
          { name: "plotType", type: "select", label: "Plot Type", options: [{ label: "Residential", value: "Residential" }, { label: "Commercial", value: "Commercial" }] },
          { name: "facingDirection", type: "select", label: "Facing Direction", options: [{ label: "North", value: "North" }, { label: "South", value: "South" }, { label: "East", value: "East" }, { label: "West", value: "West" }] },
          { name: "roadWidth", type: "text", label: "Road Width" },
          { name: "availability", type: "select", label: "Availability", options: [{ label: "Available", value: "Available" }, { label: "Not Available", value: "Not Available" }] },
          { name: "areaSqFt", type: "number", label: "Area (sq ft)" },
        ];
      case "flats":
        return [
          { name: "bhkType", type: "select", label: "BHK Type", options: [{ label: "1BHK", value: "1BHK" }, { label: "2BHK", value: "2BHK" }, { label: "3BHK", value: "3BHK" }, { label: "4BHK", value: "4BHK" }] },
          { name: "bedrooms", type: "number", label: "Bedrooms" },
          { name: "bathrooms", type: "number", label: "Bathrooms" },
          { name: "balconies", type: "number", label: "Balconies" },
          { name: "floorNumber", type: "number", label: "Floor Number" },

        ];
      default:
        return [];
    }
  };

  const buildInitialValues = () => {
    const base = {
      title: "",
      price: "",
      description: "",
      category: category || "",
      location: "",
      nearbyAmenities: [] as string[],
      imageUrl: "",
    };

    const catFields = getFieldsForCategory(category).reduce((acc, f) => {
      if (f.type === "checkbox") acc[f.name] = false;
      else acc[f.name] = "";
      return acc;
    }, {} as Record<string, any>);

    return {
      ...base,
      ...catFields,
      ...(initialValues || {}),
    };
  };

  const initialFormValues = buildInitialValues();

  useEffect(() => {
    if (location && formikRef.current) {
      formikRef.current.setFieldValue("location", location);
    }
  }, [location]);

  const previewImage = ''

  return (
    <div>
      <MapView
        openMap={openMap}
        setOpenMap={setOpenMap}
        handleOpenMap={() => { }}
        handleCloseMap={() => setOpenMap(false)}
        handleOpenOld={() => setShowParentModal(true)}
      />

      <Modal open={open} onClose={handleClose} className={showParentModal ? "block" : "hidden"}>
        <Box sx={style}>
          <IconButton aria-label="close" onClick={handleClose} sx={{ position: "absolute", top: 8, right: 8, color: "#555" }}>
            <CloseIcon />
          </IconButton>

          <Typography variant="h6" fontWeight="bold" mb={2}>
            {fun} Property — Step {step + 1} of {stepSchemas.length}
          </Typography>

          <Formik
            innerRef={formikRef}
            initialValues={initialFormValues}
            validationSchema={stepSchemas[step]}
            onSubmit={(values, actions) => {
              if (isLastStep) handleFinalSubmit(values, actions);
              else {
                if (step === 0 && values.category) {
                  setCategory(values.category);
                  const newFields = getFieldsForCategory(values.category);
                  newFields.forEach((f) => {
                    if (!(f.name in values)) {
                      formikRef.current?.setFieldValue(f.name, f.type === "checkbox" ? false : "");
                    }
                  });
                }
                setStep(step + 1);
                actions.setTouched({});
              }
            }}
          >
            {({ errors, touched, values, setFieldValue }) => (
              <Form>
                <div className="bg-white p-1 rounded-md w-full ">
                  {/* Step 0 */}
                  {step === 0 && (
                    <>
                      <InputField label="Title" name="title" placeholder="Enter title" required />
                      <InputField label="Price" name="price" type="number" placeholder="Enter price" required />
                      <InputField label="Description" name="description" placeholder="Enter description" required />
                      <SelectField
                        label="Category"
                        name="category"
                        placeholder="Select category"
                        options={[
                          { label: "Homes", value: "homes" },
                          { label: "Plots", value: "plots" },
                          { label: "Flats", value: "flats" },
                        ]}
                        required
                      />
                    </>
                  )}

                  {/* Step 1 */}
                  {step === 1 && (
                    <>
                      <InputField label="Location" name="location" placeholder="Select location" required />
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMap(true);
                          setShowParentModal(false);
                        }}
                        className="flex items-center mt-2 px-3 py-2 bg-stone-800 text-white rounded-md"
                      >
                        Select Location <IoLocation className="ml-2" />
                      </button>
                    </>
                  )}

                  {/* Step 2 */}
                  {step === 2 &&
                    getFieldsForCategory(category).map((f) => {
                      if (f.type === "checkbox") {
                        return (
                          <div key={f.name} className="flex items-center mb-3">
                            <input
                              type="checkbox"
                              id={f.name}
                              checked={values[f.name] ?? false}
                              onChange={(e) => setFieldValue(f.name, e.target.checked)}
                              className="h-5 w-5 mr-2"
                            />
                            <label htmlFor={f.name}>{f.label}</label>
                          </div>
                        );
                      }
                      if (f.type === "select") {
                        return <SelectField key={f.name} label={f.label} name={f.name} options={f.options || []} required />;
                      }
                      return <InputField key={f.name} label={f.label} name={f.name} type={f.type} placeholder={`Enter ${f.label}`} required />;
                    })}

                  {/* Step 3 */}
                  {step === 3 && (
                    <>
                      <>
                        {" "}
                        <div>
                          <label
                            htmlFor="imageUrl"
                            className="block mb-2 text-sm font-medium text-gray-700"
                          >
                            Upload Image
                          </label>
                          <input
                            id="imageUrl"
                            name="imageUrl"
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              setFieldValue(
                                "imageUrl",
                                e.currentTarget.files
                                  ? e.currentTarget.files[0]
                                  : null
                              );
                            }}
                            className="w-full text-gray-900 bg-white border border-gray-300 rounded-md cursor-pointer
            dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400 focus:outline-none"
                          />
                          {touched.imageUrl && typeof errors.imageUrl === "string" && (
                            <p className="text-red-500 text-sm">{errors.imageUrl}</p>
                          )}

                        </div>
                        <ImagePreview previewImage={previewImage} />{" "}
                      </>
                      <div className="mb-4">
                        <label className="font-bold">Nearby Amenities (comma separated)</label>
                        <Field name="nearbyAmenities">
                          {({ field, form }: any) => {
                            const [inputValue, setInputValue] = useState(Array.isArray(field.value) ? field.value.join(", ") : "");

                            return (
                              <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onBlur={() => {
                                  const arr = inputValue.split(",").map((s: any) => s.trim()).filter(Boolean);
                                  form.setFieldValue("nearbyAmenities", arr);
                                }}
                                placeholder="e.g., Park, School, Hospital"
                                className="w-full p-3 border rounded-md focus:outline-none focus:ring-1 border-gray-300 focus:border-stone-800 focus:ring-stone-800"
                              />
                            );
                          }}
                        </Field>
                        <ErrorMessage name="nearbyAmenities" component="p" className="text-red-500 text-sm mt-1" />
                      </div>
                    </>
                  )}
                </div>

                {/* Navigation */}
                <div className="flex justify-between mt-4">
                  {step > 0 && (
                    <button type="button" onClick={prevStep} className="px-4 py-2 bg-gray-300 rounded-md">
                      Back
                    </button>
                  )}
                  <button type="submit" className="ml-auto px-4 py-2 bg-stone-800 text-white rounded-md">
                    {isLastStep ? `${fun} Property` : "Next"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </Box>
      </Modal>
    </div>
  );
};

export default TestModal;
