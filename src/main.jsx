import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router";
import Contact from "./Pages/Contact.jsx";
import About from "./Pages/About.jsx";
import Home from "./Pages/Home.jsx";

const router = createBrowserRouter([
  {
    index: true,
    // element: <Contact />,
    Component: Home,
  },
  {
    path: "/contact",
    // element: <Contact />,
    Component: Contact,
  },
  {
    path: "/about",
    element: <h1 style={{ color: "blueviolet" }}>About</h1>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
