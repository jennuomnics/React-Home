import {useSelector } from "react-redux";
import CartItems from './CartItems';
import {type AppDispatch, type RootState } from "../../store";
import { OriginalPrice,  } from "../../Slices/cartSlice";

import { useState } from "react";
import BookedModal from "../../Components/BookedModal";
import Button from "../../Components/Button";
import { useNavigate } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";

const Cart = () => {
  const navigate = useNavigate()

  const {cart,bookingStatus} = useSelector((state:RootState) => state.cart)




    const [open, setOpen] =useState<boolean>(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
  

  const originalPrice = useSelector(OriginalPrice)
  const storePickUp = 99 
  const tax = 799 
  const total_price = originalPrice  + storePickUp + tax


  return (
    <section className="bg-white py-8 antialiased dark:bg-gray-900  p-5 h-[80vh] overflow-y-auto mt-5">
      <div className="mx-auto w-full px-4 2xl:px-0">
        <div className="flex gap-2 mb-4">
          <button
            type="button"
            className="px-4 py-2 bg-gray-300 rounded-md flex items-center"
            onClick={() => navigate(-1)}
          >
            <IoMdArrowRoundBack /> Back 
          </button>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
            Saved Properties
          </h2>
        </div>

        {cart.length === 0 && (
          <img
            src="https://static.vecteezy.com/system/resources/previews/016/462/240/non_2x/empty-shopping-cart-illustration-concept-on-white-background-vector.jpg"
            height={"450px"}
            width={"650px"}
            className="mx-auto"
          />
        )}
        <div className="flex">
          <div className=" w-full flex-none ">
            <div className=" grid grid-cols-1   xl:grid-cols-3 gap-3">
              {cart.map((cart) => (
                <CartItems cart={cart} key={cart.id} />
              ))}
            </div>
            {cart.length > 0 && (
              <div className="flex items-center">
                <Button
                  disabled={bookingStatus ? true : false}
                  onClick={() => setOpen(true)}
                  className="bg-gray-900 my-4 mx-2 text-white hover:bg-gray-700 font-semibold py-3 px-6 rounded-lg transition duration-300 shadow disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                  label={bookingStatus ? "Booked" : "Book now"}
                />

                {!bookingStatus && (
                  <p className="text-red-600 bg-red-100 p-2">
                    Not Booked Your Contact Slot
                  </p>
                )}
                {bookingStatus && (
                  <p className="text-green-600 bg-green-100 p-2">
                    Your Slot has Booked Sucessfully Our Broker Will Contact You
                  </p>
                )}
              </div>
            )}
          </div>
          {open && (
            <BookedModal
              open={open}
              setOpen={setOpen}
              handleClose={handleClose}
              handleOpen={handleOpen}
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default Cart