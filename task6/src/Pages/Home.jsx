import React from "react";
import Navbar from "../Components/Navbar";

function Home() {
  return (
    <>
      <Navbar />
      <div className="home">
        <h1>Welcome to the Product Dashboard</h1>
        <p>Explore the products and add items to your cart !</p>
      </div>
    </>
  );
}

export default Home;
