import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import TrackingBus from "../pages/TrackingBus/TrackingBus";
import Login from "../pages/Home/Login/Login";
import Signin from "../pages/Home/Signin/Signin";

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
        path: "about",
        Component: About,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "signin",
        Component: Signin,
      },
    ],
  },
]);
