import React from "react";
import { Menu } from "@/components/Base/Headless";
import Lucide from "@/components/Base/Lucide";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "react-i18next";

type UserMenuProps = {
  requestFullscreen: () => void;
  userType?: string;
  logout?: () => void;
};

export default function UserMenu({ requestFullscreen, userType, logout }: UserMenuProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  // Contextos para compatibilidad con el dashboard
  const authContext = useAuth();
  const themeContext = useTheme();

  // Determina qué función de logout usar
  const handleLogout = () => {
    if (logout) {
      // Usa la función pasada desde el TopBar de Landing
      logout();
    } else if (authContext?.logout) {
      // Usa la función del contexto (para el TopBar del Admin)
      authContext.logout();
    }
  };

  // Determina el tipo de usuario a usar
  const finalUserType = userType || authContext.user?.type;

  return (
    <div className="flex items-center flex-1">
      <div className="flex items-center gap-1 ml-auto">
        {/* Botón pantalla completa */}
        <a
          href="#"
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-darkmode-400"
          onClick={(e) => {
            e.preventDefault();
            requestFullscreen();
          }}
        >
          <Lucide icon="Expand" className="w-[18px] h-[18px]" />
        </a>
      </div>

      {/* Menu de usuario */}
      <Menu className="ml-5">
        <Menu.Button className="overflow-hidden rounded-full w-[36px] h-[36px] border-[3px] border-primary/70 flex items-center justify-center">
          <Lucide icon="User" className="w-4 h-4 text-primary font-bold" />
        </Menu.Button>
        
        <Menu.Items className="w-56 mt-1">
          {/* Mi Perfil - para todos los usuarios logueados */}
          <Menu.Item onClick={() => navigate("/perfil")}>
            <Lucide icon="UserCheck" className="w-4 h-4 mr-2" />
            Mi Perfil
          </Menu.Item>

          {/* Mis Vehículos - solo para associates */}
          {finalUserType === "associate" && (
            <Menu.Item onClick={() => navigate("/mis-vehiculos")}>
              <Lucide icon="Car" className="w-4 h-4 mr-2" />
              Mis Vehículos
            </Menu.Item>
          )}

          {/* Dashboard - solo para admin */}
          {finalUserType === "admin" && (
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
    </div>
  );
}