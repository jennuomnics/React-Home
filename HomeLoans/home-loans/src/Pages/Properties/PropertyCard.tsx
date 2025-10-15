import { useState } from "react";
import { deleteProperty, type Property } from "../../Slices/propertySlice";

import { addToCart } from "../../Slices/cartSlice";
import toast from "react-hot-toast";

import {
  UserGroupIcon,
  BuildingOfficeIcon,
  FireIcon,
  SparklesIcon,
  MapPinIcon,
  HomeIcon,
  Squares2X2Icon,
  ArrowUpRightIcon,
  MapIcon,
  CheckCircleIcon,
  CubeTransparentIcon,


  TruckIcon,

} from "@heroicons/react/24/solid";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import Button from '../../Components/Button'
import { useNavigate } from "react-router-dom";


interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  const [openModal, setOpenModal] = useState(false);
  const { cart } = useSelector((state: RootState) => state.cart);
  const handleCloseModal = () => setOpenModal(false);
  const handleOpenModal = () => setOpenModal(true);
  const [addIem, setAddIem] = useState(false)
  const dispatch = useDispatch<AppDispatch>();

  const navigate = useNavigate();

  const isAdmin = localStorage.getItem('isAdmin')

  const isAdded = cart.find((item) => item.id === property.id);

  const handleAddtoCart = () => {
   
    const cartItem = {
      id: property.id,
      title: property.title,
      location: property.location,
      price: property.price,
      description: property.description,
      imageUrl: property.imageUrl,
      quantity: 1,
      totalPrice: property.price,
    };
    // @ts-ignore
    dispatch(addToCart(cartItem));
    toast.success(`${property.title} added to Cart`);
    setAddIem(true)
  };



  return (
    <>
      <div className="relative flex flex-col  bg-white shadow-sm border border-slate-200 rounded-lg w-95 h-180">
        <img
          src={property.imageUrl}
          alt="card-image"
          style={{ height: "250px", objectFit: "fill" }}
        />
        <div className="p-4 bg-white dark:bg-gray-800">
          <div className="flex items-center justify-between mb-3">
            <h6 className="mb-2 text-slate-800 text-xl font-semibold">
              {property.title}
            </h6>

            <div className="flex items-center gap-6 text-gray-700 dark:text-neutral-300 font-semibold">
              <p>{property.bhkType}</p>
            </div>
          </div>

          <div className="text-gray-600 dark:text-neutral-400 text-sm flex items-center justify-between">
            <p className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-gray-900 dark:text-neutral-100">
                $
              </span>
              <span className="text-2xl font-bold text-gray-800 dark:text-neutral-200">
                {property.price}
              </span>
            </p>
            {property.ac && <p className={property.ac ? "text-blue-600" : "text-red-600"}>
              {property.ac ? "AC" : "Non AC"}
            </p>}
          </div>
        </div>

        <div className="px-4 h-20">
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-5 w-5 text-red-600" /> {property.location}
          </div>

          <p className="text-slate-600 leading-normal font-light">
            {property.description}
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-8 p-6 bg-white h-60 ">
          <div className="flex flex-col gap-4 text-gray-800">
            {property.balconies && (
              <div className="flex items-center gap-3">
                <CubeTransparentIcon className="h-5 w-5 text-yellow-500" />
                <span>
                  {property.balconies} Balcony
                  {property.balconies > 1 ? "ies" : ""}
                </span>
              </div>
            )}

            {property.floor && (
              <div className="flex items-center gap-3">
                <BuildingOfficeIcon className="h-5 w-5 text-pink-500" />
                <span>
                  Floor {property.floor} of {property.totalFloors}
                </span>
              </div>
            )}

            {property.parking && (
              <div className="flex items-center gap-3">
                <TruckIcon className="h-5 w-5 text-indigo-500" />
                <span> Parking</span>
              </div>
            )}
            {property.areaSqFt && (
              <div className="flex items-center gap-3">
                <Squares2X2Icon className="w-5 h-5 text-green-600" />
                <span>{property.areaSqFt} sqft</span>
              </div>
            )}
            {property.plotType && (
              <div className="flex items-center gap-3">
                <HomeIcon className="w-5 h-5 text-purple-600" />
                <span>{property.plotType}</span>
              </div>
            )}
            {property.facingDirection && (
              <div className="flex items-center gap-3">
                <ArrowUpRightIcon className="w-5 h-5 text-yellow-600" />
                <span>{property.facingDirection}</span>
              </div>
            )}
            {property.roadWidth && (
              <div className="flex items-center gap-3">
                <MapIcon className="w-5 h-5 text-orange-600" />
                <span>{property.roadWidth}m Road</span>
              </div>
            )}
            {property.availability && (
              <div className="flex items-center gap-3 ">
                <CheckCircleIcon className="w-5 h-5 text-blue-500" />
                <span> {property.availability}</span>
              </div>
            )}

            {property.bedrooms && (
              <div className="flex items-center gap-3">
                <UserGroupIcon className="h-6 w-6 text-blue-600" />
                <p>{property.bedrooms} Bedrooms</p>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center gap-3">
                <BuildingOfficeIcon className="h-6 w-6 text-indigo-600" />
                <p>{property.bathrooms} Bathrooms</p>
              </div>
            )}
            {property.kitchenCount && (
              <div className="flex items-center gap-3">
                <FireIcon className="h-6 w-6 text-red-500" />
                <p>{property.kitchenCount} Kitchens</p>
              </div>
            )}
            {property.pujaRoom && (
              <div className="flex items-center gap-3">
                <SparklesIcon className="h-6 w-6 text-yellow-500" />
                <p>{property.pujaRoom} Puja Room</p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 text-gray-700">
            <h3 className="text-lg font-semibold mb-2">Nearby Amenities</h3>

            {property.nearbyAmenities &&
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              property.nearbyAmenities.map((each: any, index: number) => (
                <div key={index} className="flex items-center gap-2">
                  <MapPinIcon className="h-5 w-5 text-green-600" />
                  <p>{each}</p>
                </div>
              ))}
          </div>
        </div>
        <div className="px-4 pb-4 pt-0 mt-2 flex gap-4">
          {!isAdmin && (

            <Button
              disabled={isAdded ? true : false}
              className=""
              type="button"
              onClick={() => handleAddtoCart()}
              label={isAdded ? "Saved" : "Save Properity"}
            />


          )}
          {isAdmin && (
            <div className="flex items-center space-x-4">
              <button
                className="rounded-md bg-blue-600 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-blue-700 focus:shadow-none active:bg-blue-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                type="button"
                onClick={() => navigate(`/designs/update/${property.id}`)}
              >
                Update
              </button>
              <button
                type="button"
                className="text-red-600 inline-flex items-center hover:text-white border border-red-600 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"
                onClick={() => {
                  const confirmDelete = window.confirm(
                    `Are you sure you want to delete "${property.title}"?`
                  );
                  if (confirmDelete) {
                    dispatch(deleteProperty({ category: property.category, id: property.id! }));
                  }
                }}
              >
                <svg
                  className="mr-1 -ml-1 w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                Delete
              </button>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default PropertyCard;
