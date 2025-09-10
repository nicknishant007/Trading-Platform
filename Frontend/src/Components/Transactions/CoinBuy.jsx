import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFill } from "../../slices/transactionSlice.js"; // ✅ Redux slice

export default function CoinBuy() {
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
    if (login) {
      getallTransaction();
      getid();
    }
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

  //---------------- Buy by Quantity ----------------//
  const getusertransaction_byQuantity = async () => {
    if (Number(Quantity) <= 0) {
      alert("enter amount");
      return;
    }

    await getamount();

    let object = {
      img: state.data.image,
      CoinId: state.data.id,
      CoinName: state.data.name,
      Quantity: Number(Quantity),
      Amount: (`${state.data.current_price}` / 100) * 70 * Number(Quantity),
      Date: new Date().toISOString(),
      Prise: (`${state.data.current_price}` / 100) * 70,
      type: "BUY",
    };

    allTransaction.push(object);

    await axios({
      method: "POST",
      url: "https://cryptofolio-backstack-aiwo.onrender.com/transactions/transactions",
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
        alert("not enough balance");
      }
      if (res.data === "YES") {
        // ✅ Save in Redux
        dispatch(
          addFill({
            type: "BUY",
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

  //---------------- Buy by Amount ----------------//
  const getusertransaction_byAmount = async () => {
    await getamount();

    let object = {
      img: state.data.image,
      CoinId: state.data.id,
      CoinName: state.data.name,
      Quantity:
        Number(Amount_for_amount) /
        ((`${state.data.current_price}` / 100) * 70),
      Amount: Number(Amount_for_amount),
      Date: new Date().toISOString(),
      Prise: (`${state.data.current_price}` / 100) * 70,
      type: "BUY",
    };

    allTransaction.push(object);

    await axios({
      method: "POST",
      url: "https://cryptofolio-backstack-aiwo.onrender.com/transactions/transactions",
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
        alert("not enough balance");
      }
      if (res.data === "YES") {
        // ✅ Save in Redux
        dispatch(
          addFill({
            type: "BUY",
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

  //----------------input handling----------------//
  const [Quantity, setQuantity] = useState("");
  const [Amount, setAmount] = useState("");
  const [Quantity_for_amount, setQuantity_for_amount] = useState("");
  const [Amount_for_amount, setAmount_for_amount] = useState("");

  useEffect(() => {
    if (Quantity.length === 0) setAmount("");
    else {
      setAmount(
        ((`${state.data.current_price}` / 100) * 70 * Number(Quantity)).toLocaleString(
          "en-IN",
          { maximumFractionDigits: 2, style: "currency", currency: "INR" }
        )
      );
    }
  }, [Quantity]);

  useEffect(() => {
    if (Amount_for_amount.length > 0) {
      setQuantity_for_amount(
        Number(Amount_for_amount) / ((`${state.data.current_price}` / 100) * 70)
      );
    }
  }, [Amount_for_amount]);

  const fun = () => {
    window.history.go(-1);
  };

  return (
    <div className="m-5 ">
      {/* unchanged UI */}
      ...
    </div>
  );
}
