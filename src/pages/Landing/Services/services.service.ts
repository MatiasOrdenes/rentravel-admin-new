interface Service { 
    icon: string;
    title: string;
    description: string;
}
//importar los iconos correctamente
import deliveryicon from '@/assets/images/external/services/delivery-domicilio.jpg';
import gpsicon from '@/assets/images/external/services/gps-conbateria.jpg';
import certificationicon from '@/assets/images/external/services/certificacion-deidentidad.jpg';
import alianceicon from '@/assets/images/external/services/alianza-camper.jpg';
export const services: Service[] = [
    {
        icon: deliveryicon,
        title: 'Delivery a Domicilio',
        description: 'Servicio de delivery al domicilio o aeropuertos'
    },
    {
        icon: gpsicon,
        title: 'GPS con Batería',
        description: 'GPS con bateria de larga duración'
    },
    {
        icon: certificationicon,
        title: 'Certificación de Identidad',
        description: 'Certificación de identidad y contratos digitales'
    },
    {
        icon: alianceicon,
        title: 'Alianza con Camper',
        description: 'Alianzas con Camper park en todo Chile'
    }
];