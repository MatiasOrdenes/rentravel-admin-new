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
import VehicleRequestCrud from "@/pages/Administration/VehicleRequest"
import LandingPage from "@/pages/Landing"
import Index from "@/pages/External/SearchResult";
import VehiclesList from "@/pages/External/Profile/Vehicles";
import Profile from "@/pages/External/Profile/layout";
import ReceivedRequests from "@/pages/External/Request";
import SentRequests from "@/pages/External/SentRequests";
import UserBackground from "@/pages/External/Profile/Background";
import Payment from "@/pages/External/Payment";
import Chat from "@/pages/External/Chat";
import Sandbox from "@/pages/Sandbox";

function Router() {
  const routes = [
    {
      path: "/",
      element: <External />,
      children: [
        {
          path: "",
          element: <LandingPage />,
        },
        {
          path: "sandbox",
          element: <Sandbox />,
        },
        {
          element: <UnauthenticatedRoute is_external={true} />,
          children: [
            {
              path: "login",
              element: <ExternalLogin />,
            },
            {
              path: "register",
              element: <ExternalRegister />,
            },
            {
              path: "registered",
              element: <ExternalRegistered />,
            },
            {
              path: "forgot-password",
              element: <ForgotPassword />,
            },
            {
              path: "reset-password",
              element: <ExternalResetPassword />,
            }
          ]
        },
        {
          path: "search-results",
          element: <Index />,
        },
        {
          path: "payment/:requestId",
          element: <Payment />,
        },
        {
          path: "chat/:requestId",
          element: <Chat />,
        },
        {
          path: "profile",
          element: <Profile />,
          children: [
            {
              path : "",
              element: <UserBackground />
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    },
            {
              path: "my-vehicles",
              element: <VehiclesList />
            },
            {
              path: "received-requests",
              element: <ReceivedRequests />
            },
            {
              path: "sent-requests",
              element: <SentRequests />
            }
          ]
        }
      ]
    },
    {
      path: "admin",
      children: [
        {
          element: <ProtectedRoute is_external={false} />,
          children: [
            {
              element: <Layout />,
              children: [
                {
                  path: "",
                  element: <Home />,
                },
                {
                  path: "panel",
                  element: <Administration />,
                },
                {
                  path: "users",
                  element: <UserCrud />
                },
                {
                  path: "brands",
                  element: <BrandCrud />
                },
                {
                  path: "countries",
                  element: <CountryCrud />
                },
                {
                  path: "regions",
                  element: <RegionCrud/>
                },
                {
                  path: "cities",
                  element: <CityCrud/>
                },
                {
                  path: "document-requirements",
                  element: <DocumentRequirementCrud />
                },
                {
                  path: "vehicle-type",
                  element: <VehicleTypeCrud />
                },
                {
                  path: "vehicle-requests",
                  element: <VehicleRequestCrud />
                }
              ]
            }
          ],
        },
        {
          element: <UnauthenticatedRoute is_external={false} />,
          children: [
            {
              element: <Auth />,
              children: [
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
              ],
            },
          ],
        },
      ],
    },
  ];

  return useRoutes(routes);
}

export default Router;