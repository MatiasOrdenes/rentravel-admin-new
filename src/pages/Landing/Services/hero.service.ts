// Configuración de imágenes para la sección Hero
// Este archivo centraliza las rutas de las imágenes para facilitar su mantenimiento

// Importar las imágenes con nombres normalizados (sin espacios ni mayúsculas)

// Tipos para TypeScript
interface BackgroundImage {
  src: string;
  alt: string;
  description: string;
}

interface FloatingIcon {
  src: string;
  alt: string;
  position: string;
}

interface HeroImagesConfig {
  backgroundImages: BackgroundImage[];
  floatingIcons: FloatingIcon[];
}

// Usar imports correctos para Vite
import atacamaImg from "@/assets/images/hero/travel/atacama-norte-chile.jpg";
import carreteraImg from "@/assets/images/hero/travel/carretera-austral.jpg";
import chiloeImg from "@/assets/images/hero/travel/chiloe.jpg";
import lagoImg from "@/assets/images/hero/travel/lago-llanquihue.jpg";
import puconImg from "@/assets/images/hero/travel/pucon.jpg";
import torresImg from "@/assets/images/hero/travel/torres-del-paine.jpg";

export const heroService: HeroImagesConfig = {
  backgroundImages: [
    {
      src: atacamaImg,
      alt: "Atacama Norte de Chile",
      description: "Desierto de Atacama, Norte de Chile"
    },
    {
      src: carreteraImg, 
      alt: "Carretera Austral",
      description: "Carretera Austral, Patagonia Chilena"
    },
    {
      src: chiloeImg,
      alt: "Chiloé",
      description: "Isla de Chiloé, Región de Los Lagos"
    },
    {
      src: lagoImg,
      alt: "Lago Llanquihue", 
      description: "Lago Llanquihue y Volcán Osorno, Región de Los Lagos"
    },
    {
      src: puconImg,
      alt: "Pucón",
      description: "Pucón, Región de La Araucanía"
    },
    {
      src: torresImg,
      alt: "Torres del Paine",
      description: "Parque Nacional Torres del Paine, Patagonia"
    }
  ],
  floatingIcons: [
    // Los iconos se pueden agregar cuando estén disponibles
    // {
    //   src: "/src/assets/images/hero/travel/car-icon.png",
    //   alt: "Car Icon", 
    //   position: "top-10 left-10"
    // },
    // {
    //   src: "/src/assets/images/hero/travel/plane-icon.png",
    //   alt: "Plane Icon",
    //   position: "top-20 right-16"
    // },
    // {
    //   src: "/src/assets/images/hero/travel/luggage-icon.png",
    //   alt: "Luggage Icon", 
    //   position: "bottom-32 left-20"
    // }
  ]
};

export default heroService;