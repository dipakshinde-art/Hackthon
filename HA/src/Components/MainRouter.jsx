import React from "react";
import { Route, Routes } from "react-router-dom";
import ShowClaim from "../Pages/ShowClaim";
import AddClaim from "../Pages/AddClaim";
import ViewClaim from "../Pages/ViewClaim";
import Login from "../Pages/Login";
import ReqAuth from "../HOC/RequestAuth";
import NewUI from "../Pages/NewUI";
const MainRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/showclaim"
        element={
          <ReqAuth>
            <ShowClaim />
          </ReqAuth>
        }
      />
      <Route
        path="/addclaim"
        element={
          <ReqAuth>
            <AddClaim />
          </ReqAuth>
        }
      />
      <Route
        path="/viewclaim"
        element={
          <ReqAuth>
            <ViewClaim />
          </ReqAuth>
        }
      />

      <Route
        path="/view"
        element={
         
            <NewUI />
          
        }
      />
      <Route path="*" element={<div>Page Not Found</div>} />
    </Routes>
  );
};

export default MainRouter;
