import { useRoutes } from "react-router-dom";
import Home from "@/pages/Home";
import Auth from "@/themes/Authentication"
import Login from "@/pages/User/Auth/Login";
import Register from "@/pages/User/Auth/Register";
import Registered from "@/pages/User/Auth/Register/registered";
import ForgotPassword from "@/pages/User/Auth/ForgotPassword";
import ResetPassword from "@/pages/User/Auth/ResetPassword";

import Layout from "@/themes";
import External from "@/themes/External"
import ProtectedRoute from "@/router/ProtectedRoute";
import UnauthenticatedRoute from "@/router/UnauthenticatedRoute";

import Administration from "@/pages/Administration";
import UserCrud from "@/pages/Administration/User"
import BrandCrud from "@/pages/Administration/Brand"
import CountryCrud from "@/pages/Administration/Country"
import RegionCrud from "@/pages/Administration/Region"
import CityCrud from "@/pages/Administration/City"
import DocumentRequirementCrud from "@/pages/Administration/DocumentRequirement"
import VehicleTypeCrud from "@/pages/Administration/VehicleType"
import LandingPage from "@/pages/Landing"

function Router() {

  const routes = [
    {
      //aqui van todas las rutas externas para cliente
      element: <External />,
      path : "/",
      children : [
          {
            path : "",
            element: <LandingPage/>
          }
      ]
    },
    {
      // aqui van todas las rutas para admins
      element : <ProtectedRoute />,
      children : [
        {
          element: <Layout />,
          children: [
            {
              path: "/admin",
              element: <Home />,
            },
            {
              path : "/administration",
              element : <Administration />,
            },
            {
              path : "/administration/users",
              element : <UserCrud />
            },
            {
              path : "/administration/brands",
              element : <BrandCrud />
            },
            {
              path : "/administration/countries",
              element : <CountryCrud />
            },
            {
              path : "/administration/countries/:countryId/regions",
              element : <RegionCrud />
            },
            {
              path : "/administration/regions/:regionId/cities",
              element : <CityCrud />
            },
            {
              path : "/administration/document-requirements",
              element : <DocumentRequirementCrud />
            },
            {
              path : "/administration/vehicle-type",
              element : <VehicleTypeCrud />
            }

          ]
        }
      ],
    },
    {
      element : <UnauthenticatedRoute />,
      children : [
        {
          element: <Auth />,
          children : [
            {
              path: "login",
              element: <Login />,
            },
            {
              path: "register",
              element: <Register />,
            },
            {
              path: "registered",
              element: <Registered />,
            },
            {
              path: "forgot-password",
              element: <ForgotPassword />,
            },
            {
              path: "reset-password",
              element: <ResetPassword />,
            },
          ]
        },

      ]
    }

  ];

  return useRoutes(routes);
}

export default Router;
