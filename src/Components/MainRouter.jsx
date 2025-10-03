import React from "react";
import { Route, Routes } from "react-router-dom";
import ShowClaim from "../Pages/ShowClaim";
import AddClaim from "../Pages/AddClaim";
import ViewClaim from "../Pages/ViewClaim";
import Login from "../Pages/Login";
const MainRouter = () => {
  return (
    <Routes>
    <Route path="/" element={<Login />} />
      <Route path="/showclaim" element={<ShowClaim />} />
      <Route path="/addclaim" element={<AddClaim />} />
      <Route path="/viewclaim" element={<ViewClaim />} />
      <Route path="*" element={<div>Page Not Found</div>} />
    </Routes>
  );
};

export default MainRouter;
