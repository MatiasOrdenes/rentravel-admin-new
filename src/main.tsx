import ScrollToTop from "@/components/Base/ScrollToTop";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./stores/store";
import Router from "./router";
import "./assets/css/app.css";
import "./utils/i18n"
import {AuthProvider} from "@/contexts/AuthContext";
import {AppProvider} from "@/contexts/AppContext";
import {ThemeProvider} from "@/contexts/ThemeContext";
import {EventBusProvider} from "@/contexts/EventBusContext";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <BrowserRouter
        future={{
            v7_relativeSplatPath: true,
        }}
    >
        <Provider store={store}>
            <AuthProvider>
                <EventBusProvider>
                    <AppProvider>
                        <ThemeProvider>
                            <Router />
                        </ThemeProvider>
                    </AppProvider>
                </EventBusProvider>
            </AuthProvider>
        </Provider>
        <ScrollToTop />
    </BrowserRouter>
);
