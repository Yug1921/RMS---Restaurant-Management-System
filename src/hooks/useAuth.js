import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

const useAuth = () => {
  const [customerAuth, setCustomerAuth] = useState({
    ctoken: "",
    userName: "",
    email: "",
    role: "",
  });
  const [adminAuth, setAdminAuth] = useState({
    atoken: "",
    adminName: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    const ctoken = localStorage.getItem("customerAccessToken");
    const userName = localStorage.getItem("userName");
    const email = localStorage.getItem("email");
    if (ctoken) {
      const decodedcToken = jwtDecode(ctoken);
      setCustomerAuth({
        ctoken,
        userName,
        email,
        role: decodedcToken.role,
      });
    } else
      setCustomerAuth({
        ctoken: "",
        userName: "",
        email: "",
        role: "",
      });
  }, []);

  useEffect(() => {
    const aToken = localStorage.getItem("adminAccessToken");
    const adminName = localStorage.getItem("adminUserName");
    const email = localStorage.getItem("adminEmail");
    if (aToken) {
      const decodedaToken = jwtDecode(aToken);
      setAdminAuth({
        aToken,
        adminName,
        email,
        role: decodedaToken.role,
      });
    } else
      setAdminAuth({
        atoken: "",
        adminName: "",
        email: "",
        role: "",
      });
  }, []);
  return { customerAuth, adminAuth };
};

export default useAuth;
