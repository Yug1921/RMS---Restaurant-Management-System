import React from "react";
import { Navigate } from "react-router-dom";
import { ROUTES_PATH } from "../utils/path";

const PrivateRoute = ({ children, redirect }) => {
  const customerToken = localStorage.getItem("customerAccessToken");
  const adminToken = localStorage.getItem("adminAccessToken");

  
  const isCustomer = redirect === "customer";

  if (!customerToken && !adminToken) { 
    return isCustomer ? (
      <Navigate to={ROUTES_PATH.CUSTOMER_LOGIN} />
    ) : (
      <Navigate to={ROUTES_PATH.LOGIN} />
    );
  }

  else if(customerToken && adminToken){
    return children;
  }

  else if(!customerToken && adminToken){
    return isCustomer ? (
      <Navigate to={ROUTES_PATH.CUSTOMER_LOGIN} />
    ) : (
      children
    );
  }

  else if(customerToken && !adminToken){
    return isCustomer ? (
      children
    ) : (
      <Navigate to={ROUTES_PATH.LOGIN} />
    );
  }
  
};
export default PrivateRoute;