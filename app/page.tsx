import React from "react";
import Navbar from "./components/Navbar";

type Props = {};

const Home = (props: Props) => {
  return (
    <div className="relative overflow-clip" id="home">
      <Navbar />
    </div>
  );
};

export default Home;
