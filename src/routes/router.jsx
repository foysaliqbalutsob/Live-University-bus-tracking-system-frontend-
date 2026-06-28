import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Rootlayout from "../layouts/Rootlayout";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import TrackingBus from "../pages/TrackingBus/TrackingBus";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children:[
      {
        index:true,
        Component:Home
      },
      {
        path: "tracking",
        Component:TrackingBus

      

      },
      {
        path:"about",
        Component:About
      }
    ]
  },
]);