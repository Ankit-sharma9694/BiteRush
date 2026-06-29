"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";
import { Calendar, ShoppingBag, CheckCircle, Clock } from "lucide-react";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { username } = useAuth();

  useEffect(() => {
    async function loadOrders() {
      if (!username) {
        setIsLoading(false);
        return;
      }
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "/";
      try {
        const res = await fetch(
          `${baseUrl}api/orders?username=${encodeURIComponent(username)}`
        );
        const result = await res.json();
        setOrders(result.orderData || []);
      } catch (error) {
        console.error("Could not load orders:", error);
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    }
    loadOrders();
  }, [username]);

  // LOADING STATE
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#120f0e] flex flex-col justify-center items-center text-flour-dim gap-3">
        <Clock className="animate-spin text-tomato" size={24} />
        <p className="font-mono text-xs tracking-widest">Checking the order book…</p>
      </div>
    );
  }

  // EMPTY STATE
  if (orders.length === 0) {
    return (
     <div className="flex flex-col items-center justify-center mt-32 px-4 text-center">
        <h3 className="font-display font-bold text-2xl text-flour tracking-wide mb-4">
          No Order Yet
        </h3>

        <Link 
          href="/" 
          className="inline-flex items-center gap-2 px-6 py-3 border border-tomato text-tomato font-body text-xs tracking-wider uppercase rounded-ticket hover:bg-tomato hover:text-flour transition-all duration-200"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Go Back To Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#120f0e] pt-[12vh] pb-16 px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">
      <div className="max-w-4xl w-full flex flex-col gap-8">
        
        {/* PAGE HEADER */}
        <div className="text-center sm:text-left border-b border-flour/5 pb-5">
          <h1 className="font-display text-3xl tracking-widest text-flour uppercase">
            Your Orders
          </h1>
        
        </div>

        {/* ORDERS CONTAINER */}
        <div className="flex flex-col gap-6 w-full">
          {orders.map((order, orderIndex) => {
            // BACKEND LOGIC SAFE: Extracting order_date from the internal mixed array elements safely
            const dateEntry = order.find((entry) => entry.order_date);
            const displayDate = dateEntry ? dateEntry.order_date : "Recent Order";

            // BACKEND LOGIC SAFE: Filtering out pizza food items from metadata safely
            const pizzaItems = order.filter((entry) => !entry.order_date);

            // Calculate card level total dynamically
            const orderTotal = pizzaItems.reduce((sum, item) => {
              return sum + (item.qty * (item.unitPrice ?? item.price ?? 0));
            }, 0);

            return (
              <div 
                key={orderIndex} 
                className="w-full bg-[#181412] border border-flour/5 rounded-ticket overflow-hidden shadow-xl"
              >
                {/* MODERN HEADER WITH DATE */}
                <div className="bg-[#1f1a18] px-5 py-3.5 border-b border-flour/5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-flour">
                    <Calendar size={15} className="text-tomato" />
                    <span className="font-mono text-xs md:text-sm font-bold tracking-wide">
                      Ordered on: {displayDate}
                    </span>
                    <span className="text-flour-dim/20 text-xs hidden sm:inline">|</span>
                    <span className="text-[10px] font-mono text-flour-dim/60 bg-char-deep px-2 py-0.5 rounded border border-flour/5 hidden sm:inline">
                      ID: #PV-{999 + orderIndex}
                    </span>
                  </div>

                  {/* Status Tag */}
                  <div className="flex items-center gap-1 text-mozzarella bg-mozzarella/10 border border-mozzarella/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase">
                    <CheckCircle size={11} />
                    <span>Successful</span>
                  </div>
                </div>

                {/* ITEMS CONTAINER - FULL WIDTH GRID */}
                <div className="p-5 flex flex-col gap-4 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    {pizzaItems.map((item, itemIndex) => {
                      const currentPrice = item.unitPrice ?? item.price ?? 0;
                      return (
                        <div 
                          key={item._id ? `${item._id}-${itemIndex}` : itemIndex}
                          className="flex items-center gap-4 p-3 bg-[#13100f] border border-flour/5 rounded-xl hover:border-flour/10 transition-colors"
                        >
                          {item.image && (
                            <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-lg overflow-hidden border border-flour/10 bg-char-deep">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="object-cover w-full h-full"
                              />
                            </div>
                          )}
                          
                          <div className="flex flex-col gap-0.5 min-w-0">
                            <h4 className="font-display text-sm md:text-base text-flour truncate">
                              {item.name}
                            </h4>
                            <div className="flex items-center gap-2 font-mono text-xs text-flour-dim/60">
                              <span className="text-tomato uppercase font-bold text-[11px]">{item.size}</span>
                              <span>•</span>
                              <span>Qty: {item.qty}</span>
                            </div>
                            <span className="font-mono text-xs text-mozzarella font-bold mt-1">
                              ₹{item.qty * currentPrice}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* CARD SUMMARY BAR */}
                <div className="px-5 py-3.5 bg-[#1b1614]/40 border-t border-flour/5 flex items-center justify-between gap-4">
                  <div className="font-mono text-xs text-flour-dim/80">
                    Total Amount Paid
                  </div>
                  <div className="font-mono text-base md:text-lg font-black text-mozzarella">
                    ₹{orderTotal}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default OrdersPage;