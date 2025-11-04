import React, { useEffect , useState} from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTimes,
  FaBoxOpen,
  FaEnvelope,
  FaUser,
  FaComments,
  FaInfoCircle,
  FaCheckCircle,
  FaCopy
} from "react-icons/fa";

const OrderDetails = ({ order, onClose }) => {
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopy =()=>{
    navigator.clipboard.writeText(order.orderNumber);
    setCopySuccess(true)
    setTimeout(()=>{
      setCopySuccess(false)
    },2000)
  }
  if (!order)
    return (
      <div className="text-2xl font-black text-red-600 text-center my-10">
        No Item Selected
      </div>
    );

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  });
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-start py-5 justify-center overflow-auto z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="relative bg-neutral-500 w-full max-w-4xl rounded-2xl shadow-2xl border border-neutral-400 p-6 text-white"
          initial={{ scale: 0.8, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 30 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-white hover:text-red-500 transition"
          >
            <FaTimes size={22} />
          </button>

          {/* Title */}
          <h2 className=" text-3xl font-extrabold mb-6 text-center text-white tracking-wide">
            Order Details
          </h2>

          {/* Order Info */}
          <div className="grid md:grid-cols-2 gap-4 text-base">
           <div className="flex items-center justify-between bg-neutral-400 px-4 py-3 rounded-lg shadow-sm border border-neutral-300">
      {/* Left Section - Order ID */}
      <div className="flex items-center gap-3">
        <FaBoxOpen className="text-yellow-400 text-lg" />
        <p className="font-medium text-black">
          <strong className="text-black font-semibold">Order ID:</strong>{" "}
          {order.orderNumber}
        </p>
      </div>

      {/* Right Section - Copy Button */}
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 bg-neutral-800 hover:bg-neutral-600 text-white font-semibold px-4 py-1 rounded-lg transition-all duration-300 shadow-md"
      >
        <FaCopy />
        {copySuccess ? (
          <span className="flex items-center gap-1">
            <FaCheckCircle className="text-green-200" /> Copied!
          </span>
        ) : (
          "Copy"
        )}
      </button>
    </div>

            <div className="flex items-center gap-2 bg-neutral-400 px-4 py-2 rounded-lg shadow-sm">
              <FaUser className="text-yellow-400" />
              <p className="text-black">
                <strong>Customer:</strong> {order.userName}
              </p>
            </div>

            <div className="flex items-center gap-2 bg-neutral-400 px-4 py-2 rounded-lg shadow-sm">
              <FaEnvelope className="text-yellow-400" />
              <p className="text-black">
                <strong>Email:</strong> {order.userEmail}
              </p>
            </div>

            <div className="flex items-center gap-2 bg-neutral-400 px-4 py-2 rounded-lg shadow-sm">
              <FaInfoCircle className="text-yellow-400" />
              <p className="text-black">
                <strong>Status:</strong> {order.status}
              </p>
            </div>
            {/* Show address of the user */}
            {order.serviceType === "delivery" && order.address && (
              <div className="bg-neutral-400 px-5 py-4 rounded-2xl shadow-md border border-neutral-300 col-span-2 mt-2">
                <div className="flex items-center gap-2 mb-3">
                  <FaInfoCircle className="text-yellow-400 text-xl" />
                  <h3 className="text-lg font-bold text-black">
                    Delivery Address
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-black text-base">
                  {/* Name */}
                  <div className="flex items-center gap-2 bg-neutral-300 rounded-lg shadow-sm p-2 hover:bg-neutral-200 transition">
                    <FaUser className="text-yellow-400 text-lg" />
                    <div className="flex flex-col leading-tight">
                      <span className="font-semibold text-sm">Name</span>
                      <span>
                        {order.address[0].addrName || "Name is not provided"}
                      </span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-2 bg-neutral-300 rounded-lg shadow-sm p-2 hover:bg-neutral-200 transition">
                    <FaEnvelope className="text-yellow-400 text-lg" />
                    <div className="flex flex-col leading-tight">
                      <span className="font-semibold text-sm">Phone</span>
                      <span>
                        {order.address[0].addrPhone || "Phone No. is not provided"}
                      </span>
                    </div>
                  </div>

                  {/* City */}
                  <div className="flex items-center gap-2 bg-neutral-300 rounded-lg shadow-sm p-2 hover:bg-neutral-200 transition">
                    <FaBoxOpen className="text-yellow-400 text-lg" />
                    <div className="flex flex-col leading-tight">
                      <span className="font-semibold text-sm">City</span>
                      <span>
                        {order.address[0].addrCity || "City is not provided"}
                      </span>
                    </div>
                  </div>

                  {/* Street */}
                  <div className="flex items-center gap-2 bg-neutral-300 rounded-lg shadow-sm p-2 hover:bg-neutral-200 transition sm:col-span-2">
                    <FaComments className="text-yellow-400 text-lg" />
                    <div className="flex flex-col leading-tight">
                      <span className="font-semibold text-sm">Street</span>
                      <span>
                        {order.address[0].addrStreet || "Street is not provided"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Cart Items */}
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-3 border-b pb-1 text-white">
              Cart Items
            </h3>
            <ul className="space-y-3">
              {order.cartItems?.map((item) => (
                <motion.li
                  key={item.itemID}
                  className="flex justify-between items-center bg-neutral-400 shadow-md rounded-lg p-3 border border-neutral-300 hover:bg-neutral-300 transition"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="font-semibold text-black">{item.itemName}</span>
                  <span className="text-sm text-black">
                    Qty: {item.itemQuantity} × Rs {item.itemPrice}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>


          {/* Comment */}
          {order.comment && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-3 border-b pb-1 text-white flex items-center gap-2">
                <FaComments className="text-yellow-400" />
                Extra Comment
              </h3>
              <p className="bg-neutral-400 px-4 py-3 rounded-lg shadow-sm text-black">
                {order.comment}
              </p>
            </div>
          )}
          {/* Footer Button */}
          <div className="mt-6 flex justify-center">
            <motion.button
              onClick={onClose}
              className="px-6 py-2 bg-neutral-800 text-white font-semibold rounded-full shadow-md hover:bg-neutral-600 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Close
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default OrderDetails;
