import Lucide from "@/components/Base/Lucide";
import {Menu} from "@/components/Base/Headless";
import {useAuth} from "@/contexts/AuthContext";
import {useTheme} from "@/contexts/ThemeContext"
import {useTranslation} from "react-i18next";
type UserMenuProps = {
    requestFullscreen : () => void
}

function Main({requestFullscreen}: UserMenuProps) {
    const auth = useAuth()
    const theme = useTheme();
    const {t} = useTranslation();

    return (
        <>
            <div className="flex items-center flex-1">
                <div className="flex items-center gap-1 ml-auto">

                    <a
                        href=""
                        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-darkmode-400"
                        onClick={(e) => {
                            e.preventDefault();
                            requestFullscreen();
                        }}
                    >
                        <Lucide icon="Expand" className="w-[18px] h-[18px]" />
                    </a>

                </div>
                <Menu className="ml-5">
                    <Menu.Button className="overflow-hidden rounded-full w-[36px] h-[36px] border-[3px] border-primary/70 flex items-center justify-center">
                        <Lucide icon={'User'} className="w-4 h-4 text-primary font-bold"/>
                    </Menu.Button>
                    <Menu.Items className="w-56 mt-1">
                        {
                            theme.activeDarkMode ?
                                <Menu.Item
                                    onClick={() => theme.switchDarkMode(false)}
                                >
                                    <Lucide icon="Sun" className="w-4 h-4 mr-2" />
                                    {t('use-mode-light')}
                                </Menu.Item> :
                                <Menu.Item
                                    onClick={() => {
                                        console.log("mandando true")
                                        theme.switchDarkMode(true)
                                    }}
                                >
                                    <Lucide icon="Moon" className="w-4 h-4 mr-2" />
                                    {t('use-mode-dark')}
                                </Menu.Item>
                        }

                        <Menu.Divider />
                        <Menu.Item
                            onClick={() => auth.logout()}
                        >
                            <Lucide icon="Power" className="w-4 h-4 mr-2" />
                            {t('logout')}
                        </Menu.Item>
                    </Menu.Items>
                </Menu>
            </div>

        </>
    );
}

export default Main;