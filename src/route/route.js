import { createBrowserRouter } from "react-router-dom";
import { ROUTES_PATH } from "../utils/path.js";
import PrivateRoute from "./PrivateRoute.jsx";
import PublicRoute from "./PublicRoute.jsx";
import CustomerHome from "../features/customer/CustomerHome.jsx";
import CustomerSignup from "../components/Customer/Customer_signup.jsx";
import CustomerLogin from "../components/Customer/Customer_login.jsx";
import AdminPanel from "../features/admin/AdminPanel.jsx";
import AdminLogin from "../components/admin_panel/login & signup/AdminLogin.js";
import Reservation from "../components/Customer/Reservations.js";
import AddNewStaff from "../components/admin_panel/staff/AddNewStaff.js";
import AdminPanelDashboard from "../features/admin/AdminPanelDashboard.jsx";
import Admin_profile from "../components/admin_panel/Admin-profile/Admin_profile.js";
import ManageFeedback from "../components/admin_panel/ManageFeedback.jsx";
import ManageReservations from "../components/admin_panel/ManageReservations.jsx";
import TickMark from "../components/Customer/TickMark.jsx";
import CustomerNotification from "../components/Customer/Customer_notification.jsx";
import ManageStaff from "../components/admin_panel/staff/ManageStaff.js";
import EditStaff from "../components/admin_panel/staff/EditStaff.jsx";
import StaffDetails from "../components/admin_panel/staff/StaffDetails.jsx";
import AddNewItemsToInventory from "../components/admin_panel/inventory/AddNewItemsToInventory.js";
import ManageMenu from "../components/admin_panel/menu/ManageMenu.js";
import AddNewFoodItem from "../components/admin_panel/menu/AddNewFoodItem.js";
import ManageInventory from "../components/admin_panel/inventory/ManageInventory.js";
import EditInventory from "../components/admin_panel/inventory/EditInventory.js";
import DeleteInventory from "../components/admin_panel/inventory/DisplayInventory.js";
import StaffPanel from "../features/staff/StaffPanel.jsx";
import EditProfile from "../components/admin_panel/Admin-profile/Edit_profile.js";
import Tables from "../components/staff_panel/Tables.jsx";
import CustomerMessages from "../components/Customer/CustomerMessages.jsx";

const routes = [
  {
    path: ROUTES_PATH.CUSTOMER_HOME,
    isPrivate: false,
    element: <CustomerHome />,
  },
  {
    path: ROUTES_PATH.CUSTOMER_SIGNUP,
    isPrivate: false,
    element: <CustomerSignup />,
  },
  {
    path: ROUTES_PATH.CUSTOMER_LOGIN,
    isPrivate: false,
    element: <CustomerLogin />,
  },
  {
    path: ROUTES_PATH.LOGIN,
    isPrivate: false,
    element: <AdminLogin />,
  },
  {
    path: ROUTES_PATH.ADMIN_PANEL,
    isPrivate: true,
    element: <AdminPanel />,
  },
  {
    path: ROUTES_PATH.RESERVATION,
    isPrivate: true,
    redirect: "customer",
    element: <Reservation />,
  },
  {
    path: ROUTES_PATH.ADD_NEW_STAFF,
    isPrivate: true,
    element: <AddNewStaff />,
  },
  {
    path: ROUTES_PATH.ADMIN_PANEL_DASHBOARD,
    isPrivate: true,
    element: <AdminPanelDashboard />,
  },
  {
    path: ROUTES_PATH.ADMIN_PROFILE,
    isPrivate: true,
    element: <Admin_profile />,
  },
  {
    path: ROUTES_PATH.MANAGE_FEEDBACKS,
    isPrivate: true,
    element: <ManageFeedback />,
  },
  {
    path: ROUTES_PATH.MANAGE_RESERVATIONS,
    isPrivate: true,
    element: <ManageReservations />,
  },
  {
    path: ROUTES_PATH.TICK_MARK,
    isPrivate: true,
    redirect: "customer",
    element: <TickMark />,
  },

  {
    path: ROUTES_PATH.CUSTOMER_NOTIFICATION,
    isPrivate: true,
    redirect: "customer",
    element: <CustomerNotification />,
  },
  {
    path: ROUTES_PATH.MANAGE_STAFF,
    isPrivate: true,
    element: <ManageStaff />,
  },
  {
    path: ROUTES_PATH.EDIT_STAFF,
    isPrivate: true,
    element: <EditStaff />,
  },
  {
    path: ROUTES_PATH.STAFF_DETAILS,
    isPrivate: true,
    element: <StaffDetails />,
  },
  {
    path: ROUTES_PATH.MANAGE_INVENTORY,
    isPrivate: true,
    element: <ManageInventory />,
  },
  {
    path: ROUTES_PATH.ADD_NEW_ITEMS_TO_INVENTORY,
    isPrivate: true,
    element: <AddNewItemsToInventory />,
  },
  {
    path: ROUTES_PATH.MANAGE_MENU,
    isPrivate: true,
    element: <ManageMenu />,
  },
  {
    path: ROUTES_PATH.ADD_NEW_FOOD_ITEM,
    isPrivate: true,
    element: <AddNewFoodItem />,
  },
  {
    path: ROUTES_PATH.EDIT_INVENTORY,
    isPrivate: true,
    element: <EditInventory />,
  },
  {
    path: ROUTES_PATH.DELETE_INVENTORY,
    isPrivate: true,
    element: <DeleteInventory />,
  },
  {
    path: ROUTES_PATH.STAFF_PANEL,
    isPrivate: true,
    element: <StaffPanel />,
  },
  {
    path: ROUTES_PATH.EDIT_PROFILE,
    isPrivate: true,
    element: <EditProfile />,
  },
  {
    path: ROUTES_PATH.TABLE,
    isPrivate: true,
    element: <Tables />,
  },
  {
    path: ROUTES_PATH.CUSTOMER_MESSAGES,
    isPrivate: true,
    redirect: "customer",
    element: <CustomerMessages />,
  },
];

const getComponent = (routeType, element, redirect) => {
  if (routeType) {
    return (
      <PrivateRoute redirect={redirect} key={element}>
        {element}
      </PrivateRoute>
    );
  }
  return <PublicRoute key={element}>{element}</PublicRoute>;
};
const mappedRoute = routes.map((route) => {
  const Component = getComponent(
    route.isPrivate,
    route.element,
    route?.redirect
  );

  return {
    path: route.path,
    element: Component,
  };
});

const Routes = createBrowserRouter(mappedRoute);

export default Routes;
