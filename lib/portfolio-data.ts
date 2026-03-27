export const profileData = {
  name: 'Segundo Oostdijk',
  title: 'Backend Developer',
  avatar: '/segundo-oostdijk.png',
  avatar_blanco: '/segundo_oostdijk_blanco.png',
  email: 'seguoostdijk730@gmail.com',
  phone: '+54 2983 343761',
  location: 'Mar del Plata, Argentina',
  social: {
    github: 'https://github.com/SeguOostdijk',
    linkedin: 'https://linkedin.com/in/segundo-oostdijk',
  },
}

export const aboutData = {
  description: [
    "Soy Desarrollador Backend y estudiante avanzado de Ingeniería en Sistemas con experiencia en Java y Spring Boot, especializado en el diseño e implementación de APIs REST y arquitecturas de microservicios, con gestión de bases de datos relacionales.",
    "Cuento con experiencia práctica en proyectos académicos y personales, aplicando metodologías ágiles y buenas prácticas de desarrollo. Apasionado por crear soluciones eficientes, escalables y mantenibles, con rápida capacidad de aprendizaje y orientación a la resolución de problemas.",
  ],
  services: [
    {
      icon: 'Server',
      title: 'Backend Development',
      description: 'Desarrollo de APIs REST robustas y escalables con Java y Spring Boot.',
    },
    {
      icon: 'Boxes',
      title: 'Microservicios',
      description: 'Arquitectura de microservicios con Spring Cloud, Eureka y API Gateway.',
    },
    {
      icon: 'Database',
      title: 'Bases de Datos',
      description: 'Diseño y gestión de bases de datos relacionales con MySQL y JPA/Hibernate.',
    },
    {
      icon: 'Container',
      title: 'DevOps',
      description: 'Contenedorización con Docker y despliegue de infraestructura con Docker Compose.',
    },
  ],
  testimonials: [],
  clients: [],
}

export const resumeData = {
  education: [
    {
      title: 'Ingeniería en Sistemas de Información',
      period: '2022 - Presente',
      description:
        'Universidad CAECE - Sede Mar del Plata',
    },
  ],
  experience: [
    {
      title: 'Microservicios con Spring Cloud',
      period: '2026',
      description: 'TodoCode Academy',
    },
    {
      title: 'Desarrollo de APIs con Spring Boot',
      period: '2025',
      description: 'TodoCode Academy',
    },
    {
      title: 'Programación Orientada a Objetos con Java',
      period: '2024',
      description: 'TodoCode Academy',
    },
    {
      title: 'Introducción a las Bases de Datos con MySQL',
      period: '2023',
      description: 'TodoCode Academy',
    },
  ],
  skills: [
    { name: 'Java', level: 90 },
    { name: 'Spring Boot', level: 85 },
    { name: 'REST APIs', level: 90 },
    { name: 'MySQL', level: 85 },
    { name: 'Docker', level: 75 },
    { name: 'Microservicios', level: 80 },
  ],
}

export const portfolioData = {
  projects: [
    {
      title: 'Sistema de Microservicios - Electrodomésticos',
      description: 'Sistema de gestión para tienda online con arquitectura de microservicios. Incluye servicios de productos, carrito y ventas con Eureka, Resilience4J y Docker Compose.',
      tech: ['Spring Boot', 'Spring Cloud', 'Docker', 'MySQL'],
      githubUrl: 'https://github.com/SeguOostdijk/venta-de-electrodomesticos',
    },
    {
      title: 'API REST - Gestión de Bazar',
      description: 'API REST completa para gestión de bazar con módulos de productos, clientes y ventas. Implementa CRUD, manejo de stock y validaciones.',
      tech: ['Spring Boot', 'JPA/Hibernate', 'MySQL', 'Swagger'],
      githubUrl: 'https://github.com/SeguOostdijk/bazar-api',
    },
    {
      title: 'Gestión de Préstamos de Notebooks',
      description: 'Aplicación de escritorio para gestión de préstamos de notebooks en la Universidad CAECE con interfaz gráfica JavaFX.',
      tech: ['Java', 'JavaFX', 'Spring Boot', 'MySQL'],
      githubUrl: 'https://github.com/SeguOostdijk/gestion-de-notebooks',
    },
    {
      title: 'API REST - Clínica Veterinaria',
      description: 'API RESTful para gestión de clínica veterinaria. Permite operaciones CRUD sobre mascotas y dueños.',
      tech: ['Spring Boot', 'REST API', 'MySQL', 'Swagger'],
      githubUrl: 'https://github.com/SeguOostdijk/clinica-veterinaria',
    },
  ],
}

export const blogData = {
  posts: [
    {
      title: 'Arquitectura de Microservicios con Spring Cloud',
      category: 'Backend',
      date: 'Mar 15, 2026',
      readTime: '12 min',
      image: '/software-architecture.jpg',
      excerpt: 'Guía completa para diseñar sistemas distribuidos escalables con Spring Cloud.',
      tags: ['Microservicios', 'Spring Cloud', 'Java'],
      slug: 'microservicios-spring-cloud',
    },
    {
      title: 'Mejores Prácticas para APIs REST',
      category: 'Development',
      date: 'Feb 20, 2026',
      readTime: '10 min',
      image: '/web-development-coding.png',
      excerpt: 'Patrones y convenciones para diseñar APIs REST profesionales.',
      tags: ['REST', 'API', 'Spring Boot'],
      slug: 'mejores-practicas-apis-rest',
    },
    {
      title: 'Docker para Desarrolladores Java',
      category: 'DevOps',
      date: 'Jan 10, 2026',
      readTime: '8 min',
      image: '/software-architecture.jpg',
      excerpt: 'Cómo contenedorizar aplicaciones Spring Boot con Docker.',
      tags: ['Docker', 'Java', 'DevOps'],
      slug: 'docker-desarrolladores-java',
    },
  ],
}

export const contactData = {
  email: 'seguoostdijk730@gmail.com',
  phone: '+54 2983 343761',
  location: 'Mar del Plata, Argentina',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100127.71368893!2d-57.60876617089844!3d-37.99765899999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584d94d49a5c7c3%3A0x8cf73eb5b9e67e6!2sMar%20del%20Plata%2C%20Buenos%20Aires%20Province%2C%20Argentina!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus',
}
