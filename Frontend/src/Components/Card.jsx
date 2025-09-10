import axios from "axios";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Card() {
  const url =
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=100&page=1&sparkline=true";
  const [info, setInfo] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(url);
        setInfo(response.data);
      } catch (error) {
        console.error("Error fetching coin data:", error);
      }
    };

    fetchData(); // fetch immediately on mount
    const interval = setInterval(fetchData, 10000); // poll every 10 sec

    return () => clearInterval(interval); // cleanup when component unmounts
  }, []);

  if (info.length === 0) {
    return <div>Loading...</div>;
  } else {
    return (
      <div className="bg-[#1d2230] mx-auto text-white p-7">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className="font-bold text-[20px] text-center mx-auto sm:text-left xl:text-[29px] w-[80%] text-white p-4">
            Explore top Crypto's Like Bitcoin Ethereum and Dogecoin
            <p className="text-[#c0c0c0] pt-5 hidden sm:inline-flex font-normal text-[15px]">
              Buying and selling cryptocurrencies on a cryptocurrency exchange
              or trading platform in order to make a profit from the price
              fluctuations of cryptocurrencies.
            </p>
            <p className="text-[#d2d1d1] pt-5 hidden sm:inline-flex font-normal text-[15px]">
              It's important to keep in mind that crypto trading requires
              discipline and a long-term strategy, as well as the ability to
              manage risk effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mx-auto">
            {info.slice(0, 6).map((value, key) => (
              <div key={key}>
                <Link
                  to={{
                    pathname: "/coin",
                    hash: `${value.name}`,
                  }}
                  state={{ value }}
                >
                  <div className="rounded-md shadow-md p-5 shadow-[#00000066] m-3 w-[180px] border-t-2 border-[#0000001c]">
                    <div className="mx-auto w-[100px] h-[100px]">
                      <img src={value.image} alt={value.name} />
                    </div>
                    <div className="p-1 text-center font-medium">
                      <h3>Name: {value.name}</h3>
                      <p>Value: ₹{value.current_price}</p>
                      <h3>Up: ₹{value.high_24h}</h3>
                      <h3>Down: ₹{value.low_24h}</h3>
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
}


 //WebSocket

 {/*import React, { useEffect, useState } from "react";

const symbols = ["btcusdt", "ethusdt", "bnbusdt", "xrpusdt", "adausdt", "solusdt"]; 
// choose the coins you want

export default function Card() {
  const [prices, setPrices] = useState({});

  useEffect(() => {
    // Create one WebSocket per coin
    const sockets = symbols.map((symbol) => {
      const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol}@ticker`);

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        setPrices((prev) => ({
          ...prev,
          [symbol]: {
            name: data.s, // e.g. BTCUSDT
            price: parseFloat(data.c).toFixed(2), // current price
            high: parseFloat(data.h).toFixed(2),  // high 24h
            low: parseFloat(data.l).toFixed(2),   // low 24h
          },
        }));
      };

      return ws;
    });

    // cleanup → close sockets when component unmounts
    return () => {
      sockets.forEach((ws) => ws.close());
    };
  }, []);

  return (
    <div className="flex flex-wrap gap-4 p-5 bg-[#171b26] min-h-screen">
      {symbols.map((symbol) => {
        const coin = prices[symbol];
        return (
          <div
            key={symbol}
            className="bg-[#1f2937] text-white p-5 rounded-xl shadow-md w-60"
          >
            {coin ? (
              <>
                <h2 className="text-lg font-bold">{coin.name}</h2>
                <p>💰 Price: ${coin.price}</p>
                <p>📈 High 24h: ${coin.high}</p>
                <p>📉 Low 24h: ${coin.low}</p>
              </>
            ) : (
              <p>Loading {symbol.toUpperCase()}...</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
*/}