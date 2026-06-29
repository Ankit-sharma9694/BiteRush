import React from "react";
import { useDispatch } from "react-redux";
import { increment, decrement, removeFromCart } from "@/store/slices/cartSlice";

const CartRow = ({ item }) => {
  const dispatch = useDispatch();
  const lineTotal = item.qty * item.unitPrice;

  return (
    <tr className="border-b border-flour/10">
      <td className="py-4 px-6 text-flour flex items-center gap-3">
        {item.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.name}
            className="h-10 w-10 rounded-ticket object-cover"
          />
        )}
        {item.name}
      </td>
      <td className="py-4 px-6 text-flour-dim text-sm">{item.size}</td>
      <td className="py-4 px-6">
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(decrement({ _id: item._id, size: item.size }))}
            className="stamp w-6 h-6 text-xs text-flour hover:text-tomato"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="font-mono text-flour w-6 text-center">
            {item.qty}
          </span>
          <button
            onClick={() => dispatch(increment({ _id: item._id, size: item.size }))}
            className="stamp w-6 h-6 text-xs text-flour hover:text-tomato"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </td>
      <td className="py-4 px-6 font-mono text-mozzarella">₹{lineTotal}</td>
      {/* Aligning right to match the parent header exactly */}
      <td className="py-4 px-6 text-right">
        <button
          onClick={() =>
            dispatch(removeFromCart({ _id: item._id, size: item.size }))
          }
          className="text-flour-dim hover:text-tomato transition-colors duration-150 p-1"
          aria-label="Remove item"
        >
          <svg 
            className="inline-block" 
            width="15" 
            height="15" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14H6L5 6"/>
            <path d="M9 6V4h6v2"/>
            {/* Bin lines inside the trash can */}
            <line x1="10" y1="11" x2="10" y2="17"/>
            <line x1="14" y1="11" x2="14" y2="17"/>
          </svg>
        </button>
      </td>
    </tr>
  );
};

export default CartRow;