import { kebabCase, kebabArray } from "@/utils/utils";
import { Project } from "types";

const projects: Project[] = [
  {
    id: 0,
    title: "Entel Conviene - Activación BTL",
    desc: "Producción y ejecución de activación de marca Entel Conviene con stand interactivo, sampling y dinamización en punto de venta. Coordinación integral de equipo y logística.",
    img: "/static/projects/entel-conviene.jpg",
    link: "https://www.linkedin.com/in/sebastianpalomares/",
    tags: ["Producción BTL", "Activaciones", "Trade Marketing"],
  },
  {
    id: 1,
    title: "Powercito Entel - Branding Experience",
    desc: "Campaña de experiencia de marca con Powercito, mascota oficial de Entel. Activación emocional y engagement con clientes mediante mascota 3D y contenido visual dinámico.",
    img: "/static/projects/entel-powercito.jpg",
    link: "https://www.linkedin.com/in/sebastianpalomares/",
    tags: ["Branding", "Experiencial", "Contenido"],
  },
  {
    id: 2,
    title: "Entel - Activación en Tienda",
    desc: "Implementación de material POP, señalética y activaciones en puntos de venta Entel. Gestión de merchandising, displays promocionales y atención al cliente.",
    img: "/static/projects/entel-tienda.jpg",
    link: "https://www.linkedin.com/in/sebastianpalomares/",
    tags: ["POP", "Retail", "Trade Marketing"],
  },
  {
    id: 3,
    title: "Softys - Activaciones de Marca",
    desc: "Campañas de activación y trade marketing para productos Softys. Gestión de merchandising, eventos y presencia en punto de venta.",
    img: "/static/projects/softys-evento.jpg",
    link: "https://www.linkedin.com/in/sebastianpalomares/",
    tags: ["Trade Marketing", "Merchandising", "Eventos"],
  },
  {
    id: 4,
    title: "Universidad del Pacífico - BTL",
    desc: "Producción de eventos y activaciones para la Universidad del Pacífico. Coordinación integral desde planificación hasta ejecución.",
    img: "/static/projects/placeholder-up.svg",
    link: "https://www.linkedin.com/in/sebastianpalomares/",
    tags: ["Eventos", "Producción", "Educación"],
  },
  {
    id: 5,
    title: "UNICEF - Campañas Sociales",
    desc: "Producción de campañas BTL con impacto social para UNICEF. Activaciones de concientización y engagement comunitario.",
    img: "/static/projects/placeholder-unicef.svg",
    link: "https://www.linkedin.com/in/sebastianpalomares/",
    tags: ["Impacto Social", "BTL", "Campañas"],
  },
  {
    id: 6,
    title: "Bosch & MAPFRE - Social Media",
    desc: "Gestión de comunidades y contenido para Bosch y MAPFRE en Havas. Análisis de métricas, reportería optimizada y estrategia de contenido.",
    img: "/static/projects/placeholder-bosch.svg",
    link: "https://www.linkedin.com/in/sebastianpalomares/",
    tags: ["Community Management", "Content", "Analytics"],
  },
  {
    id: 7,
    title: "Eventos Ricas - Emprendimiento",
    desc: "Emprendimiento propio de eventos y catering. Supervisión, administración y servicio a clientes como la UP y el Ministerio de Trabajo.",
    img: "/static/projects/placeholder-ricas.svg",
    link: "https://www.linkedin.com/in/sebastianpalomares/",
    tags: ["Emprendimiento", "Eventos", "Catering"],
  },
];

export const allTags = []

projects.forEach((project) => {
  project.tags.forEach((tag) => !allTags.includes(tag) && allTags.push(tag))
});

export const allKebabTags = allTags.map(tag => (
  kebabCase(tag)
))

export default projects
