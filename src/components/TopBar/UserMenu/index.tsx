import { Menu } from "@/components/Base/Headless";
import Lucide from "@/components/Base/Lucide";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";


export default function UserMenu() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const location = useLocation();
  const isLandingPage = location.pathname === "/";
  // Contextos para compatibilidad con el dashboard
  const { logout, user } = useAuth();
  const themeContext = useTheme();

  const [userType, setUserType] = useState<UserType | null>(null);

  useEffect(() => {
    if (user) {
      setUserType((_prev) => user.type || null);
    }
  }, [user]);




  // Determina qué función de logout usar
  const handleLogout = () => {
    // Usa la función pasada desde el TopBar de Landing
    logout();
  };

  return (
    <>
      {/* Menu de usuario */}
      <Menu className="ml-5">
        <Menu.Button className="overflow-hidden rounded-full w-[36px] h-[36px] border-[3px] border-primary/70 flex items-center justify-center">
          <Lucide icon="User" className="w-4 h-4 text-primary font-bold" />
        </Menu.Button>

        <Menu.Items className="w-56 mt-1">
          {/* Botón Home - solo cuando NO esté en landing */}
          {!isLandingPage && (
            <>
              <Menu.Item onClick={() => navigate("/")}>
                <Lucide icon="House" className="w-4 h-4 mr-2" />
                Inicio
              </Menu.Item>
              <Menu.Divider />
            </>
          )}
          {/* Mi Perfil - para todos los usuarios logueados */}
          <Menu.Item onClick={() => navigate("/profile")}>
            <Lucide icon="UserCheck" className="w-4 h-4 mr-2" />
            Mi Perfil
          </Menu.Item>

          {/* Mis Vehículos - solo para associates */}
          {userType === "associate" && (
            <Menu.Item onClick={() => navigate("/profile/my-vehicles")}>
              <Lucide icon="Car" className="w-4 h-4 mr-2" />
              Mis Vehículos
            </Menu.Item>
          )}

          {/* Dashboard - solo para admin */}
          {userType === "admin" && (
            <Menu.Item onClick={() => navigate("/admin")}>
              <Lucide icon="LayoutDashboard" className="w-4 h-4 mr-2" />
              Dashboard
            </Menu.Item>
          )}

          <Menu.Divider />

          {/* Switch de tema (solo si el contexto de tema está disponible) */}
          {themeContext && (
            <>
              {themeContext.activeDarkMode ? (
                <Menu.Item onClick={() => themeContext.switchDarkMode(false)}>
                  <Lucide icon="Sun" className="w-4 h-4 mr-2" />
                  {t('use-mode-light')}
                </Menu.Item>
              ) : (
                <Menu.Item onClick={() => themeContext.switchDarkMode(true)}>
                  <Lucide icon="Moon" className="w-4 h-4 mr-2" />
                  {t('use-mode-dark')}
                </Menu.Item>
              )}
              <Menu.Divider />
            </>
          )}

          {/* Cerrar sesión */}
          <Menu.Item onClick={handleLogout}>
            <Lucide icon="Power" className="w-4 h-4 mr-2" />
            {t('logout')}
          </Menu.Item>
        </Menu.Items>
      </Menu>
    </>
  );
}