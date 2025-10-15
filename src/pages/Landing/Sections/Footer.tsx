import { icons } from "@/components/Base/Lucide";
import logoRentravel from "@/assets/images/logo/logo-rentravel.svg";

function Footer() {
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
                                Tu solución completa para el alquiler de vehículos.
                                Viaja con comodidad y confianza.
                            </p>
                        </div>

                        {/* Enlaces útiles */}
                        <div className="flex flex-col items-center md:items-start">
                            <h3 className="text-white font-bold text-lg mb-4">Enlaces útiles</h3>
                            <ul className="text-white space-y-2 text-center md:text-left">
                                <li><a href="#" className="hover:underline">Inicio</a></li>
                                <li><a href="#" className="hover:underline">Vehículos</a></li>
                                <li><a href="#" className="hover:underline">Servicios</a></li>
                                <li><a href="#" className="hover:underline">Sobre Nosotros</a></li>
                                <li><a href="#" className="hover:underline">Contacto</a></li>
                            </ul>
                        </div>

                        {/* Redes sociales y contacto */}
                        <div className="flex flex-col items-center md:items-start">
                            <h3 className="text-white font-bold text-lg mb-4">Síguenos</h3>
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
                                Email: info@rentravel.com<br />
                                Teléfono: +1 234 567 890
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 pt-8text-center">
                        <p className="text-white text-sm">
                            © {new Date().getFullYear()} Rentravel. Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Footer;