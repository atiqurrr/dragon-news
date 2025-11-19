import { createBrowserRouter } from "react-router";
import CategoryNews from "../components/pages/CategoryNews";
import Home from "../components/pages/Home";
import HomeLayout from "../layouts/HomeLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/category/:id",
        element: <CategoryNews />,
        loader: () => fetch("/news.json")
      },
    ],
  },
  {
    path: "/auth",
    element: <h1>Auth Router</h1>,
  },
  {
    path: "/news",
    element: <h1>news Router</h1>,
  },
  {
    path: "/about",
    element: <h1>About Router</h1>,
  },
  {
    path: "/*",
    element: <h1>404 Page Not found</h1>,
  },
]);

export default router;
