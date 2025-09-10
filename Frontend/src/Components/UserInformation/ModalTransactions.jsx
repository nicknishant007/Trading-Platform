import React from "react";

export default function ModalTransactions({ fun }) {
  const tx = fun.data;

  if (!tx) return null;

  // Map Redux transaction fields to UI fields
  const CoinName = tx.symbol || fun.data.CoinName; 
  const Quantity = tx.qty || fun.data.Quantity;
  const Price = tx.price || fun.data.Prise;
  const Amount = tx.qty && tx.price ? tx.qty * tx.price : fun.data.Amount;
  const Type = tx.type;
  const Time = tx.time ? new Date(tx.time).toLocaleString() : null;

  return (
    <div className="w-[100%] fixed top-0 h-full snap-none z-50 bg-[#131722c3]">
      <button
        className="text-[50px] m-9 text-white"
        onClick={() => {
          fun.open(false);
        }}
      >
        x
      </button>

      <div className="border-2 w-[60%] mx-auto text-black bg-white rounded-lg p-1 md:mt-[100px]">
        <h1 className="text-center p-1 font-bold text-[18px] sm:text-[25px] z-50">
          Your Transaction Details
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 p-3">
          <div className="">
            <div className="font-semibold text-black text-center text-[17px] md:text-[17px] mb-2">
              {CoinName}
            </div>
            <div className="w-[70px] h-[70px] mx-auto">
              {/* if you have an img URL in your data */}
              {fun.data.img && <img src={fun.data.img} alt={CoinName} />}
            </div>
            {Type === "BUY" ? (
              <div className="text-[#26a69a] font-bold text-center text-[14px] md:text-[17px] mb-2 mt-2">
                {Type}
              </div>
            ) : (
              <div className="text-[#c12f3d] font-bold text-center text-[14px] md:text-[17px] mb-2 mt-2">
                {Type}
              </div>
            )}
          </div>

          <div className="mt-7">
            <div className="flex justify-between font-semibold text-black text-[17px] mb-2">
              <div>Amount: </div>
              <div>₹ {Amount}</div>
            </div>
            <div className="flex justify-between font-semibold text-black text-[17px] mb-2">
              <div>Price: </div>
              <div>₹ {Price}</div>
            </div>
            <div className="flex justify-between font-semibold text-black text-[17px] mb-2">
              <div>Quantity: </div>
              <div>{Quantity}</div>
            </div>
            {Time && (
              <div className="flex justify-between font-semibold text-black text-[17px] mb-2">
                <div>Time: </div>
                <div>{Time}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
