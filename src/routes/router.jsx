import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import TrackingBus from "../pages/TrackingBus/TrackingBus";
import WhereIAm from "../pages/WhereIAm/WhereIAm";
import Login from "../pages/Home/Login/Login";
import SignUp from "../pages/Home/Signin/SignUp";
import Complaint from "../pages/Complaint/Complain";
import BusHost from "../pages/Shared/BusHost/BushHost";
import TrackBus from "../pages/trackBusBygraph/TrackMyBus";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "tracking",
        Component: TrackingBus,
      },
      {
        
        path: "complain",
        Component: Complaint,
      },
      

      {
        path: "where-i-am",
        Component: WhereIAm,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "signup",
        Component: SignUp,
      },
      {
        path: "host-bus",
        Component: BusHost,
      },
      {
  path: "/track",
  element: <TrackBus />,
},


    ],
  },
]);
