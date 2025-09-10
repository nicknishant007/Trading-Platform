import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFill } from "../../slices/transactionSlice.js";

export default function CoinSell() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [data, setdata] = useState();
  const [currprise, setcurrprise] = useState();

  useEffect(() => {
    setdata(state.data);
  }, []);

  const [id, setid] = useState();
  const getid = async () => {
    const response = await fetch(
      "https://cryptofolio-backstack-aiwo.onrender.com/dashboard/dashboard",
      {
        method: "POST",
        body: JSON.stringify({ Token: localStorage.authToken }),
        mode: "cors",
        headers: {
          "Content-type": "application/json",
        },
      }
    );
    let json = await response.json();
    setid(json.id);
  };

  useEffect(() => {
    setcurrprise(
      ((`${state.data.current_price}` / 100) * 70).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
        style: "currency",
        currency: "INR",
      })
    );
  }, []);

  //-----------------transactions--------------------//
  const login = localStorage.getItem("authToken");

  const [allTransaction, setallTransaction] = useState([]);
  useEffect(() => {
    getallTransaction();
    getid();
  }, []);

  const getallTransaction = async () => {
    await axios({
      method: "POST",
      url: "https://cryptofolio-backstack-aiwo.onrender.com/wallet/getwalletTransaction",
      data: { login: login },
      headers: { "Content-type": "application/json" },
    }).then((res) => {
      setallTransaction(res.data);
    });
  };

  const [currBalance, setcurrBalance] = useState();
  const getamount = async () => {
    await axios({
      method: "POST",
      url: "https://cryptofolio-backstack-aiwo.onrender.com/wallet/getwalletAmount",
      data: { login: login },
      headers: { "Content-type": "application/json" },
    }).then((res) => {
      setcurrBalance(res.data[0].Amount);
    });
  };

  //---------------- Sell by Quantity ----------------//
  const getusertransaction_byQuantity = async () => {
    if (Number(Quantity) <= 0) {
      alert("enter Quantity");
      return;
    }

    await getamount();

    let object = {
      img: state.data.image,
      CoinId: state.data.id,
      CoinName: state.data.name,
      Quantity: Number(Quantity),
      Amount: (Number(state.data.current_price) / 100) * 70 * Number(Quantity),
      Date: new Date().toISOString(),
      Prise: (Number(state.data.current_price) / 100) * 70,
      type: "SELL",
    };

    allTransaction.push(object);

    await axios({
      method: "POST",
      url: "https://cryptofolio-backstack-aiwo.onrender.com/transactions/selltransactions",
      data: {
        Quantity: object.Quantity,
        Amount: object.Amount,
        login: login,
        CoinName: data.name,
        Transaction: allTransaction,
      },
      headers: { "Content-type": "application/json" },
    }).then((res) => {
      if (res.data === "NO") {
        alert("not enough Quantity");
      }
      if (res.data === "YES") {
        // ✅ Save SELL in Redux
        dispatch(
          addFill({
            type: "SELL",
            symbol: state.data.symbol.toUpperCase(),
            qty: object.Quantity,
            price: object.Prise,
            time: object.Date,
          })
        );

        fun();
      }
    });
  };

  //---------------- Sell by Amount ----------------//
  const getusertransaction_byAmount = async () => {
    if (Number(Amount_for_amount) <= 0) {
      alert("enter amount");
      return;
    }

    await getamount();

    let object = {
      img: state.data.image,
      CoinId: state.data.id,
      CoinName: state.data.name,
      Quantity:
        Number(Amount_for_amount) /
        ((Number(state.data.current_price) / 100) * 70),
      Amount: Number(Amount_for_amount),
      Date: new Date().toISOString(),
      Prise: (Number(state.data.current_price) / 100) * 70,
      type: "SELL",
    };

    allTransaction.push(object);

    await axios({
      method: "POST",
      url: "https://cryptofolio-backstack-aiwo.onrender.com/transactions/selltransactions",
      data: {
        Quantity: object.Quantity,
        Amount: object.Amount,
        login: login,
        CoinName: data.name,
        Transaction: allTransaction,
      },
      headers: { "Content-type": "application/json" },
    }).then((res) => {
      if (res.data === "NO") {
        alert("not enough Quantity");
      }
      if (res.data === "YES") {
        // ✅ Save SELL in Redux
        dispatch(
          addFill({
            type: "SELL",
            symbol: state.data.symbol.toUpperCase(),
            qty: object.Quantity,
            price: object.Prise,
            time: object.Date,
          })
        );

        fun();
      }
    });
  };

  //---------------- form handling ----------------//
  const [Quantity, setQuantity] = useState("");
  const [Amount, setAmount] = useState("");

  useEffect(() => {
    if (Quantity.length === 0) {
      setAmount("");
    } else {
      setAmount(
        (
          (Number(state.data.current_price) / 100) *
          70 *
          Number(Quantity)
        ).toLocaleString("en-IN", {
          maximumFractionDigits: 2,
          style: "currency",
          currency: "INR",
        })
      );
    }
  }, [Quantity]);

  const [Quantity_for_amount, setQuantity_for_amount] = useState("");
  const [Amount_for_amount, setAmount_for_amount] = useState("");

  useEffect(() => {
    if (Amount_for_amount.length > 0) {
      setQuantity_for_amount(
        Number(Amount_for_amount) /
          ((Number(state.data.current_price) / 100) * 70)
      );
    } else {
      setQuantity_for_amount("");
    }
  }, [Amount_for_amount]);

  const fun = () => {
    window.history.go(-1);
  };

  return (
    <div className="m-5 ">
      <div className=" z-30 w-[80%] mx-auto p-5 bg-[#1d2230] rounded-md">
        <div className="font-bold text-white text-center text-[20px] md:text-[22px] mb-12">
          Confirm Sell
        </div>
        <div className=" m-5 grid grid-cols-1 md:grid-cols-2  ">
          <div className="p-3 mx-auto bg-[#171b26] rounded-lg text-white pt-6 md:mr-4 mb-4 md:w-[80%]">
            <div className="font-semibold text-white text-center text-[18px] md:text-[20px] mb-4">
              {data?.name}
            </div>
            <div className=" w-[100px] h-[100px] mx-auto ">
              <img src={data?.image} alt="" />
            </div>
            <div className="font-semibold text-white text-center text-[16px] md:text-[18px] m-4">
              Current Price: {currprise}
            </div>
          </div>

          <div className=" grid grid-cols-1 md:grid-cols-2 md:space-x-3 ">
            <div className="p-3 mb-4 mx-auto bg-[#171b26] rounded-lg text-white pt-6">
              <div className="text-center font-medium mb-5 text-[17px]">
                Sell by Quantity
              </div>
              <div className="grid grid-cols-1  m-3">
                <label className="font-medium ">Quantity</label>
                <input
                  type="text"
                  value={Quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="text-black p-[1px] m-2 text-center"
                  placeholder="enter quantity "
                />
              </div>
              <div className="grid grid-cols-1  m-3">
                <div className="font-medium ">Amount: </div>
                <div>{Amount}</div>
              </div>
              <button
                onClick={getusertransaction_byQuantity}
                className="bg-[#209fe4]  w-[100%]
               p-1 mt-6  rounded-md font-semibold text-[12px] md:text-[15px] mb-4"
              >
                Sell
              </button>
            </div>

            <div className="p-3 mb-4 mx-auto bg-[#171b26] rounded-lg text-white pt-6">
              <div className="text-center font-medium text-[17px]">
                Sell by Amount
              </div>
              <div className="grid grid-cols-1  m-3">
                <label className="font-medium ">Amount</label>
                <input
                  type="Number"
                  value={Amount_for_amount}
                  onChange={(e) => setAmount_for_amount(e.target.value)}
                  className="text-black p-[1px] m-2 text-center"
                  placeholder="enter amount "
                />
              </div>
              <div className="grid grid-cols-1 m-3 md:mt-5">
                <div className="font-medium ">Quantity: </div>
                <div className="text-[13px] md:text-[17px]">
                  {Quantity_for_amount}
                </div>
              </div>
              <button
                onClick={getusertransaction_byAmount}
                className="bg-[#209fe4]  w-[100%]
               p-1 mt-1  rounded-md font-semibold text-[12px] md:text-[15px]"
              >
                Sell
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
