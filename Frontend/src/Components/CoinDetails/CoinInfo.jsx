import React,{useEffect} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { fetchMarketData } from "../../slices/marketSlice";

export default function CoinInfo({ open }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { data, status } = useSelector((state) => state.market); // 👈 from marketSlice
  const login = localStorage.getItem("authToken");
  const dispatch = useDispatch();

// Get coin id from Link state (Market passes { value: { id } })
const coinIdFromState = location.state?.value?.id;

if (!coinIdFromState) {
  return (
    <div className="text-white text-center mt-10">
      Invalid navigation. Open this page from Market.
    </div>
  );
}

useEffect(() => {
  if ((data?.length ?? 0) === 0 && status === "idle") {
    dispatch(fetchMarketData());
  }
}, [data, status, dispatch]);


const coin = data.find((c) => c.id === coinIdFromState);


  const handleBuy = () => {
    if (login) {
      navigate("/transaction", { state: { data: coin } });
    } else {
      open[1](true);
    }
  };

  const handleSell = () => {
    if (login) {
      navigate("/transactionSell", { state: { data: coin } });
    } else {
      open[1](true);
    }
  };

if (status === "loading" || (status === "idle" && (data?.length ?? 0) === 0)) {
  return <div className="text-white text-center mt-10">Loading coin details...</div>;
}

if (!coin) {
  return (
    <div className="text-white text-center mt-10">
      Coin not found. Try returning to Market.
    </div>
  );
}


  // ✅ Format helper
  const formatCurrency = (value) =>
    value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      style: "currency",
      currency: "INR", // 👈 INR only since marketSlice fetches in INR
    });

  return (
    <div className="bg-[#1d2230] w-full max-w-4xl mx-auto mt-10 mb-10 p-8 rounded-2xl shadow-lg text-white">
      {/* Header */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left side - coin image & name */}
        <div className="flex flex-col items-center justify-center bg-[#171b26] rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-3">{coin.name}</h2>
          <img
            className="w-28 h-28 object-contain"
            src={coin.image}
            alt={coin.name}
          />
        </div>

        {/* Right side - coin details */}
        <div className="bg-[#171b26] rounded-xl p-6 space-y-4">
          <InfoRow
            label="Current Price"
            value={formatCurrency(coin.current_price)}
            positive={coin.price_change_24h >= 0}
          />
          <InfoRow label="High Price" value={formatCurrency(coin.high_24h)} />
          <InfoRow label="Low Price" value={formatCurrency(coin.low_24h)} />
          <InfoRow
            label="Price Change"
            value={formatCurrency(coin.price_change_24h)}
            positive={coin.price_change_24h >= 0}
          />
          <InfoRow
            label="Change % (24h)"
            value={`${coin.price_change_percentage_24h.toFixed(2)} %`}
            positive={coin.price_change_percentage_24h >= 0}
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="mt-8 flex justify-center gap-6">
        <button
          onClick={handleBuy}
          className="w-32 py-3 bg-green-500 hover:bg-green-600 rounded-lg font-semibold text-lg transition transform hover:-translate-y-1"
        >
          BUY
        </button>
        <button
          onClick={handleSell}
          className="w-32 py-3 bg-red-500 hover:bg-red-600 rounded-lg font-semibold text-lg transition transform hover:-translate-y-1"
        >
          SELL
        </button>
      </div>
    </div>
  );
}

function InfoRow({ label, value, positive }) {
  return (
    <div className="flex justify-between text-sm md:text-lg font-medium">
      <span>{label}:</span>
      <span
        className={`${
          positive === undefined
            ? "text-white"
            : positive
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        {value}
      </span>
    </div>
  );
}
