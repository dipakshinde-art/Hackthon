import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

//Create the HOC for protected Routes
const ReqAuth = ({ children }) => {
  const { isAuth } = useSelector((state) => state.HA);
  const location = useLocation();

  if (!isAuth) {
    return <Navigate to="/view" state={{ from: location }} replace />;
  }
  return children;
};

export default ReqAuth;
