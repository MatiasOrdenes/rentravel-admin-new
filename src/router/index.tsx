import { useRoutes } from "react-router-dom";
import Home from "@/pages/Home";
import Auth from "@/themes/Authentication"
import External from "@/themes/External"
// import ExternalAuth from "@/themes/ExternalAuth" // Not needed - using widget
import Login from "@/pages/User/Auth/Login";
import ExternalLogin from "@/pages/External/Login";
import ExternalRegister from "@/pages/External/Register";
import ExternalRegistered from "@/pages/External/Register/registered";
import Register from "@/pages/User/Auth/Register";
import Registered from "@/pages/User/Auth/Register/registered";
import ForgotPassword from "@/pages/User/Auth/ForgotPassword";
import ExternalResetPassword from "@/pages/External/Auth/ResetPassword";
// import ExternalLogin from "@/pages/External/Login"; // Not needed - using widget

import Layout from "@/themes";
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
import MisVehiculos from "@/pages/User/Vehicles";

function Router() {

  const routes = [
    {
      element: <External />,
      path : "/",
      children : [
        {
          element: <LandingPage/>,
          path: ""
        },
        {
          element: <UnauthenticatedRoute/>,
          children: [
            {
              path: "login",
              element: <ExternalLogin/>,
            },
            {
              path: "register",
              element: <ExternalRegister/>,
            },
            {
              path: "registered",
              element: <ExternalRegistered/>,
            },
            {
              path: "forgot-password",
              element: <ForgotPassword/>,
            },
            {
              path: "reset-password",
              element: <ExternalResetPassword/>,
            }
          ]
        },
      ]
    },
    {
      path: "admin",
      children: [
        {
          element: <ProtectedRoute/>,
          children: [
            {
              element: <Layout/>,
              children: [
                {
                  path: "",
                  element: <Home/>,
                },
                {
                  path: "panel",
                  element: <Administration/>,
                },
                {
                  path: "users",
                  element: <UserCrud/>
                },
                {
                  path: "brands",
                  element: <BrandCrud/>
                },
                {
                  path: "countries",
                  element: <CountryCrud/>
                },
                {
                  path: "countries/:countryId/regions",
                  element: <RegionCrud/>
                },
                {
                  path: "regions/:regionId/cities",
                  element: <CityCrud/>
                },
                {
                  path: "document-requirements",
                  element: <DocumentRequirementCrud/>
                },
                {
                  path: "vehicle-type",
                  element: <VehicleTypeCrud/>
                }
              ]
            }
          ],
        },
        {
          element: <UnauthenticatedRoute/>,
          children: [
            {
              element: <Auth/>,
              children: [
                {
                  path: "login",
                  element: <Login/>,
                },
                {
                  path: "register",
                  element: <Register/>,
                },
                {
                  path: "registered",
                  element: <Registered/>,
                },
              ],
            },
          ],
        },
     ],
    },
    
  {
      path: "mis-vehiculos",
      element: (
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      ),
      children: [
        {
          path: "",
          element: <MisVehiculos />,
        },
      ],
    },
  ];

  return useRoutes(routes);
}

export default Router;