import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategories } from "../../Slices/propertySlice";
import type { AppDispatch, RootState } from "../../store";
import type { Property } from "../../Slices/propertySlice";

import PropertyCard from "./PropertyCard";

import InputField from "../../Components/InputField";
import Button from "../../Components/Button";
import CustomSelect from "../../Components/CustomSelect";
import TestModal from "../../Components/PropertiesModal";

const Properties = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { categories } = useSelector((state: RootState) => state.property);


  const isAdmin = localStorage.getItem("isAdmin");

 
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortByPrice, setSortByPrice] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [customFilters, setCustomFilters] = useState<Record<string, any>>({});
  const [showModal, setShowModal] = useState(false);

  const asideRef = useRef<HTMLDivElement>(null);
  const [isAsideScrollable, setIsAsideScrollable] = useState(false);


  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);


  const checkIfAsideScrollable = () => {
    if (asideRef.current) {
      setIsAsideScrollable(
        asideRef.current.scrollHeight > asideRef.current.clientHeight
      );
    }
  };

  useEffect(() => {
    checkIfAsideScrollable();
    window.addEventListener("resize", checkIfAsideScrollable);
    return () => window.removeEventListener("resize", checkIfAsideScrollable);
  }, [categories, selectedCategory, customFilters]);
 
  const allProperties: (Property & { category: string })[] = categories
    .filter((cat) => !selectedCategory || cat.category === selectedCategory)
    .flatMap((cat) =>
      cat.items.map((item) => ({
        ...item,
        category: cat.category,
      }))
    );

  // console.log(categories,"Line 60")
  // console.log(allProperties)


  const filteredProperties = allProperties
    .filter((item) =>
      item.location.toLowerCase().includes(searchText.toLowerCase())
    )
    .filter((item) =>
      Object.keys(customFilters).every((key) => {
        if (customFilters[key] === "" || item[key] === undefined) return true;
        return item[key] === customFilters[key];
      })
    )
    .sort((a, b) => {
      if (sortByPrice === "asc") return a.price - b.price;
      if (sortByPrice === "desc") return b.price - a.price;
      return 0;
    });


  const resetFilters = () => {
    setSearchText("");
    setSelectedCategory("");
    setSortByPrice("");
    setCustomFilters({});
  };

  const extraFields: { label: string; key: string; options: string[] }[] = [];

  if (selectedCategory === "Homes" || selectedCategory === "Flats") {
    extraFields.push({
      label: "BHK Type",
      key: "bhkType",
      options: ["1BHK", "2BHK", "3BHK", "4BHK"],
    });
    extraFields.push({
      label: "AC",
      key: "ac",
      options: ["Yes", "No"],
    });
  }

  if (selectedCategory === "Plots") {
    extraFields.push({
      label: "Plot Type",
      key: "plotType",
      options: ["Residential", "Commercial"],
    });
    extraFields.push({
      label: "Facing Direction",
      key: "facingDirection",
      options: ["North", "South", "East", "West"],
    });
  }

//  console.log(customFilters)
//  console.log(extraFields)

console.log(filteredProperties)

  return (
    <div className="flex bg-gray-50 mt-3">
      <aside
        ref={asideRef}
        className={`${
          filteredProperties.length > 0 ? "h-[90vh]" : "h-[80vh]"
        } w-[20%] lg:w-1/4 xl:w-1/5 bg-white border-r border-gray-200 p-6 sticky top-18 overflow-y-auto shadow-sm scrollbar-thin scrollbar-thumb-gray-300 ${
          isAsideScrollable ? "pb-20" : ""
        }`}
      >
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Filters</h2>

        <InputField
          label="Search Location"
          name="search"
          placeholder="Enter location..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <CustomSelect
          label="Category"
          value={selectedCategory}
          onChange={setSelectedCategory}
          options={[
            { value: "", label: "All Categories" },
            ...categories.map((cat) => ({
              value: cat.category,
              label: cat.category,
            })),
          ]}
        />

        <CustomSelect
          label="Sort by Price"
          value={sortByPrice}
          onChange={setSortByPrice}
          options={[
            { value: "asc", label: "Low to High" },
            { value: "desc", label: "High to Low" },
          ]}
        />

        {extraFields.map((field) => (
          <CustomSelect
            key={field.key}
            label={field.label}
            value={
              customFilters[field.key] === true
                ? "Yes"
                : customFilters[field.key] === false
                ? "No"
                : customFilters[field.key] ?? ""
            }
            onChange={(val) =>
              setCustomFilters((prev) => ({
                ...prev,
                [field.key]: val === "Yes" ? true : val === "No" ? false : val,
              }))
            }
            options={[
              { value: "", label: "Select" },
              ...field.options.map((opt) => ({
                value: opt,
                label: opt,
              })),
            ]}
          />
        ))}

        <div className="flex flex-col gap-3 mt-6">
          <Button label="Clear Filters" onClick={resetFilters} />
          {isAdmin && (
            <Button label="+ Add Property" onClick={() => setShowModal(true)} />
          )}
        </div>
      </aside>

      <main className="flex-1 p-8">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Available Properties
        </h2>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProperties.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 mt-10 text-center">
            No properties found.
          </p>
        )}
      </main>

       {showModal && (
        <TestModal
          open={showModal}
          setOpen={setShowModal}
          handleClose={() => setShowModal(false)}
          handleOpen={() => setShowModal(true)}
          fun="Add"
          initialValues={{
            title:'',
            location:'',
            price:0,
            imageUrl:'',
            description:''

          }}
        />
      )} 
    </div>
  );
};

export default Properties;
