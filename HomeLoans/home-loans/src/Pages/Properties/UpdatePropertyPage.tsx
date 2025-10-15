import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import PropertyForm from "../../Components/PropertyForm";
import type { RootState } from "../../store";

const UpdatePropertyPage = () => {
  const { id } = useParams<{ id: string }>();
  const { categories } = useSelector((s: RootState) => s.property);

  const allProperties = categories.flatMap((cat) =>
    cat.items.map((item) => ({ ...item, category: cat.category }))
  );
  const property = allProperties.find((p) => p.id === id);

  if (!property) return <p>Property not found</p>;

  return (
    <div className="w-full mx-auto mt-6 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Update Property</h2>
      <PropertyForm mode="Update" initialValues={property} />
    </div>
  );
};

export default UpdatePropertyPage;
