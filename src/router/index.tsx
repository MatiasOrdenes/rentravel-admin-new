import { useRoutes } from "react-router-dom";
import Home from "../pages/Home";

import Layout from "../themes";

function Router() {
  const routes = [
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        }
      ],
    },

  ];

  return useRoutes(routes);
}

export default Router;
