import { icons } from "@/components/Base/Lucide";
import logoRentravel from "@/assets/images/logo/logo-rentravel.svg";
import {useTranslation} from "react-i18next";

function Footer() {
    const {t} = useTranslation("external");
    return (
        <>
            <div className="w-full  bg-slate-700 py-3 px-5 rounded-t-3xl ">
                <div className="mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Logo y descripción */}
                        <div className="flex flex-col items-center md:items-start">
                            <img
                                src={logoRentravel}
                                alt="Rentravel Logo"
                                className="h-24 mb-4"
                            />
                            <p className="text-white text-sm text-center md:text-left">
                                {t("footer-section.description")}
                            </p>
                        </div>

                        {/* Enlaces útiles */}
                        <div className="flex flex-col items-center md:items-start">
                            <h3 className="text-white font-bold text-lg mb-4">{t("footer-section.useful-links-title")}</h3>
                            <ul className="text-white space-y-2 text-center md:text-left">
                                <li><a href="#" className="hover:underline">{t("footer-section.useful-links.home")}</a></li>
                                <li><a href="#" className="hover:underline">{t("footer-section.useful-links.vehicles")}</a></li>
                                <li><a href="#" className="hover:underline">{t("footer-section.useful-links.services")}</a></li>
                                <li><a href="#" className="hover:underline">{t("footer-section.useful-links.about-us")}</a></li>
                                <li><a href="#" className="hover:underline">{t("footer-section.useful-links.contact")}</a></li>
                            </ul>
                        </div>

                        {/* Redes sociales y contacto */}
                        <div className="flex flex-col items-center md:items-start">
                            <h3 className="text-white font-bold text-lg mb-4">{t("footer-section.follow-us-title")}</h3>
                            <div className="flex space-x-4 mb-6">
                                <a href="#" className="text-white hover:text-gray-300">
                                    <icons.Facebook className="w-6 h-6" />
                                </a>
                                <a href="#" className="text-white hover:text-gray-300">
                                    <icons.Twitter className="w-6 h-6" />
                                </a>
                                <a href="#" className="text-white hover:text-gray-300">
                                    <icons.Instagram className="w-6 h-6" />
                                </a>
                                <a href="#" className="text-white hover:text-gray-300">
                                    <icons.Linkedin className="w-6 h-6" />
                                </a>
                            </div>
                            <p className="text-white text-sm text-center md:text-left">
                                {t("footer-section.contact-info.email")}<br />
                                {t("footer-section.contact-info.phone")}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 pt-8text-center">
                        <p className="text-white text-sm">
                            {t("footer-section.copyright", { year: new Date().getFullYear() })}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Footer;