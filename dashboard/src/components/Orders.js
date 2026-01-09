import React, { useState, useEffect } from 'react'
import axios from "axios";

// import { Link } from "react-router-dom";

const Orders = () => {

  const [allOrders, setAllOrders] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3002/allOrders").then((res) => {
      setAllOrders(res.data);
    })
  }, [])

  return (
    // <div className="orders">
    //   <div className="no-orders">
    //     <p>You haven't placed any orders today</p>

    //     <Link to={"/"} className="btn">
    //       Get started
    //     </Link>
    //   </div>
    // </div>

    <>
      <h3 className="title">Orders  {(allOrders.length)}</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product Name</th>
            <th>Qty.</th>
            <th>Prise</th>
            <th>Mode</th>
          </tr>

          {allOrders.map((order, index) => (
            <tr key={index}>
              <td>{order.name}</td>
              <td>{order.qty}</td>
              <td>{order.price.toFixed(2)}</td>
              <td className="profit">BUY</td>
            </tr>
          ))}

        </table>
      </div>
    </>
  );
};

export default Orders;
