import {ColorSchemes, selectColorScheme, setColorScheme } from "@/stores/colorSchemeSlice";
import { selectDarkMode, setDarkMode } from "@/stores/darkModeSlice";
import {useAppDispatch, useAppSelector} from "@/stores/hooks";
import {selectTheme, setTheme, Themes} from "@/stores/themeSlice";
import {ReactNode, createContext, useEffect, useContext} from "react";
import {setPageLoader} from "@/stores/pageLoaderSlice";


type ThemeContext = {
    activeColorScheme: ColorSchemes;
    activeDarkMode: boolean;
    activeTheme: Themes["name"];
    switchColorScheme: (colorScheme: ColorSchemes) => void;
    switchDarkMode: (darkMode: boolean) => void;
    switchTheme: (theme: Themes["name"]) => void;
}


const ThemeContext = createContext<ThemeContext>({
    activeColorScheme: "theme-13",
    activeDarkMode: false,
    activeTheme: "raze",
    switchColorScheme: () => {},
    switchDarkMode: () => {},
    switchTheme: () => {}
});

const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const dispatch = useAppDispatch();
    const activeColorScheme = useAppSelector(selectColorScheme);
    const activeDarkMode = useAppSelector(selectDarkMode);
    const activeTheme = useAppSelector(selectTheme);

    const setColorSchemeClass = () => {
        const el = document.querySelectorAll("html")[0];
        el.setAttribute("class", activeColorScheme);
    };

    const switchColorScheme = (colorScheme: ColorSchemes) => {
        dispatch(setPageLoader(true));
        setTimeout(() => {
            dispatch(setColorScheme(colorScheme));
            localStorage.setItem("colorScheme", colorScheme);
            setColorSchemeClass();
            setTimeout(() => {
                dispatch(setPageLoader(false));
            }, 500);
        }, 500);
    };

    const setDarkModeClass = () => {
        const el = document.querySelectorAll("html")[0];
        activeDarkMode ? el.classList.add("dark") : el.classList.remove("dark");
    };

    const switchDarkMode = (darkMode: boolean) => {
        dispatch(setDarkMode(darkMode));
        setDarkModeClass();
    };

    const switchTheme = (theme: Themes["name"]) => {
        dispatch(setPageLoader(true));
        setTimeout(() => {
            dispatch(setTheme(theme));
            localStorage.setItem("theme", theme);
            setTimeout(() => {
                dispatch(setPageLoader(false));
            }, 500);
        }, 500);
    };

    useEffect(() => {
        setColorSchemeClass();
        setDarkModeClass();
    }, []);

    useEffect(() => {
        setDarkModeClass();
    }, [activeDarkMode]);

    const value = {
        activeColorScheme,
        activeDarkMode,
        activeTheme,
        switchColorScheme,
        switchDarkMode,
        switchTheme
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};
const useTheme = () => {
    return useContext(ThemeContext);
}

export {ThemeContext, ThemeProvider, useTheme};