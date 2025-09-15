import React from "react";
import LeftSideBar from "../Components/LeftSideBar";
import RightView from "../Components/RightView";

const Home = () => {
  return (
    <>
      <div className="flex">
        {/* Left SideBar */}
          <LeftSideBar />
        {/* Right View */}
        <RightView />
      </div>
    </>
  );
};

export default Home;
