import Card from '@/components/card/Card';
import React from 'react'
import { FaBootstrap, FaHtml5, FaReact, FaSass } from 'react-icons/fa';
import { RiNextjsLine, RiSupabaseFill, RiTailwindCssFill } from "react-icons/ri";
import { IoLogoFirebase } from "react-icons/io5";
import { IoLogoJavascript } from 'react-icons/io';
import Footer from '@/components/footer/Footer';
import { SiPostgresql, SiTypescript } from 'react-icons/si';

const projects = [
  {
    src: "/azimut.png",
    title: "Azimut 360",
    description: "Plataforma web integral para un estudio de agrimensura que permite a los clientes consultar servicios y enviar solicitudes con aviso automático por correo, mientras que el estudio gestiona consultas con contacto directo por WhatsApp y modera testimonios desde un panel privado. Desarrollada con React, Vite, Supabase y EmailJS, utilizando Tailwind CSS para una interfaz ágil y adaptada a distintas pantallas.",
    technologies: [FaReact, RiTailwindCssFill, RiSupabaseFill],
    githubUrl: "https://github.com/BrianMarchese/Azimut-360",
    liveUrl: "https://azimut-360.vercel.app/",
  },
  {
    src: "/menu-click.png",
    title: "Menú Click",
    description: "Plataforma de menú digital y pedidos online en tiempo real para local de comida. Permite a los usuarios armar su combo y enviar la comanda por WhatsApp, mientras que el local gestiona el stock e imprime los tickets desde un panel privado. Desarrollada con Next.js, TypeScript y Supabase, utilizando Tailwind CSS para una interfaz moderna, ágil y adaptada a celulares.",
    technologies: [RiNextjsLine, SiTypescript, RiSupabaseFill],
    githubUrl: "https://github.com/BrianMarchese/Menu-click",
    liveUrl: "https://menu-click-bm.vercel.app/",
  },
  {
    src: "/taller.png",
    title: "Taller García Hnos",
    description: "Sitio web para un taller mecánico donde los usuarios podrán ver los servicios ofrecidos y agendar un turno para la revisión de sus vehículos. Desarrollado con Next.js junto a TypeScript, Firebase para la autenticación y la base de datos. Estilizado con Tailwind CSS para un diseño moderno y ágil.",
    technologies: [RiNextjsLine, SiTypescript, IoLogoFirebase],
    githubUrl: "https://github.com/BrianMarchese/Taller-Garcia",
    liveUrl: "https://taller-garcia.vercel.app/",
  },
  {
    src: "/ventis.png",
    title: "VentisNova",
    description: "Página web desarrollada para la capacitación de mentorías y tutorías, creada con React, estilizada con Tailwind CSS y base de datos en Firebase para uso de blog, registro e inicio de sesíon de usuarios.",
    technologies: [FaReact, RiTailwindCssFill, IoLogoFirebase],
    githubUrl: "https://github.com/BrianMarchese/ventisnova",
    liveUrl: "https://www.ventisnova.com.ar",
  },
  {
    src: "/tesloShop.png",
    title: "Teslo Shop",
    description: "Tienda web realizada en NextJS con la utilización de TypeScript, la integración de PostgresSQL para la base de datos, el uso de NextAuth para la autenticación de los usuarios, Tailwind CSS para los estilos, también el uso de PayPal para los pagos, Cloudinary para el manejo de imágenes en la nube y muchas herramientas más.",
    technologies: [RiNextjsLine, SiTypescript, SiPostgresql],
    githubUrl: "https://github.com/BrianMarchese/Teslo-Shop",
    liveUrl: "https://tienda-bm-teslo-shop.vercel.app/",
  },
  {
    src: "/landing-page.png",
    title: "Transporte Brian",
    description: "Landing page realizada para un transporte de paquetería, estilizada con Tailwind CSS para adaptarse a cualquier dispositivo e implementación de funcionalidad con JavaScript.",
    technologies: [FaHtml5,IoLogoJavascript, RiTailwindCssFill],
    githubUrl: "https://github.com/BrianMarchese/Transporte-Brian",
    liveUrl: "https://transporte-brian.vercel.app/",
  },
/*   {
    src: "/la-barricaa.png",
    title: "La barrica",
    description: "Sitio web de venta de bebidas alcohólicas realizado en React, estilizado con Bootstrap y base de datos con stock controlado en Firebase para tener control de stock en tiempo real.",
    technologies: [FaReact, FaBootstrap, IoLogoFirebase],
    githubUrl: "https://github.com/BrianMarchese/ProyectoFinal-Marchese",
    liveUrl: "https://github.com/BrianMarchese/ProyectoFinal-Marchese/blob/master/NavegacionEntregaFinal.gif",
  }, */
  {
    src: "/cheerss.png",
    title: "Cheer´s",
    description: "Página web para el servicio de barras móviles de coctelería con la opción de venta de paquetes de contratación realizada con JavaScript, estilizada con Bootstrap y SASS.",
    technologies: [IoLogoJavascript, FaBootstrap, FaSass],
    githubUrl: "https://github.com/BrianMarchese/ProyectoFinal--Marchese",
    liveUrl: "https://brianmarchese.github.io/ProyectoFinal--Marchese/",
  },
];

const ProyectosPage = () => {
  return (
    <div>
      <div className="container mx-auto p-4 mt-8">
        <h1 className="text-3xl font-bold mb-1 text-white text-center">Mis Proyectos</h1>
        <div className='w-[180px] h-1 mx-auto bg-sky-500 mb-7'></div>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card
              key={index}
              src={project.src}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
            />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default ProyectosPage