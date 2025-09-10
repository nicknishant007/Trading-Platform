import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMarketData } from "../slices/marketSlice";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import Nav from "./Nav";

export default function Market() {
  const dispatch = useDispatch();

  // get data from redux
  const { data: info, status, error } = useSelector((state) => state.market);

  const [Query, setQuery] = useState("");

  // fetch market data once
  useEffect(() => {
    dispatch(fetchMarketData());
  }, [dispatch]);

  const getFilteredItem = (query, item) => {
    if (!query) return item;
    return item.filter((val) =>
      val.name.toLowerCase().includes(query.toLowerCase())
    );
  };

  const filtered = getFilteredItem(Query, info);
  const formatINR = (v) =>
  v?.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });


  return (
    <div className="pt-[100px] bg-[#171b26] ">
      <div className="w-[100px] grad_bg blur-[220px] right-[10px] h-[100px] absolute border-2 rounded-full"></div>

      <div className="p-7 w-[70%] sticky top-[70px] bg-[#1b202d] mx-auto text-center">
        <input
          id="searchInput"
          type="text"
          placeholder="Search crypto here"
          className="w-[90%] rounded-md p-2 font-semibold"
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="w-[70%] mx-auto min-h-screen bg-[#1b202d] p-6 items-center">
        {status === "loading" && <p className="text-white">Loading...</p>}
        {status === "failed" && (
          <p className="text-red-500">Error: {error}</p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mx-auto">
          {filtered.map((value, key) => (
            <div key={value.id}>
              <Link
                to='/coin'
                state={{ value:{id:value.id}}}
              >
                <div className="bg-[#1b202d] rounded-md shadow-md p-5 shadow-[#000000be]  m-3 w-[180px] border-t-2 border-[#00000050]">
                  <div className="mx-auto w-[100px] h-[100px]">
                    <img src={value.image} alt={value.name} />
                  </div>
                  <div className="p-1 text-center text-white font-medium">
                    <h3>Name- {value.name}</h3>
                    <p>Value- {formatINR(value.current_price)}</p>
                    <h3>Up- {formatINR(value.high_24h)}</h3>
                    <h3>Down- {formatINR(value.low_24h)}</h3>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
