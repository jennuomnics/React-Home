import { useDispatch } from "react-redux";
import { decreaseQuantity, increaseQuantity, removeFromCart, type CartItemsSchema } from "../../Slices/cartSlice";
import type { AppDispatch } from "../../store";
import toast from "react-hot-toast";

interface cartSchema {
    cart:CartItemsSchema,
}

const CartItems = ({cart}:cartSchema) => {

    const dispatch = useDispatch<AppDispatch>()

    const handleRemove = () => {
        dispatch(removeFromCart(cart.id))
        toast.success('Item Removed from Cart')
    }

    const handleIncreaseQuantity = () => {
        dispatch(increaseQuantity(cart.id))
    }

    const handleDesreaseQuantity = () => {
        dispatch(decreaseQuantity(cart.id))
    }

  return (
    <div className="w-100 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 md:p-6">
      <div className="space-y-4 md:flex md:items-center  md:gap-6 md:space-y-0">
        <a href="#" className="shrink-0 md:order-1">
          <img
            className="h-20 w-20 dark:hidden"
            src={cart.imageUrl}
            alt="imac image"
          />
         
        </a>

        
      
        <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
          <a
          
            className="text-base font-medium text-gray-900 hover:underline dark:text-white"
          >
            {cart.title} {cart.description} {cart.location}
          </a>

          <div className="flex items-center gap-4">
          

            <button
            onClick={handleRemove}
              type="button"
              className="inline-flex items-center text-sm font-medium text-red-600 hover:underline dark:text-red-500"
            >
              <svg
                className="me-1.5 h-5 w-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18 17.94 6M18 18 6.06 6"
                />
              </svg>
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItems