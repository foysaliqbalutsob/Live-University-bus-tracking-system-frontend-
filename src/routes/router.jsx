import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Rootlayout from "../layouts/Rootlayout";
import Home from "../pages/Home/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children:[
      {
        index:true,
        Component:Home
      }
    ]
  },
]);