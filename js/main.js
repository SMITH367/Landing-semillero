

const projects = [
    {
        title: "SIGDE",
        description: "Sistema de Información para Gestión de Diagnósticos Estratégicos.",
        url: "https://sigde.sydeditores.com.co",
        button: "Ver Proyecto",
        image: "/images/sidge.png"
    },
    {
        title: "OVA para enseñanza de IA",
        description: "Objeto virtual de aprendizaje para la enseñanza de IA en instituciones educativas desde grado 1ro a 11.",
        url: "#",
        button: "Próximamente...",
        image: "/images/ovaia.png"
    },
    {
        title: "Synergia",
        description: "Sistema de encuestas sobre clima laboral",
        url: "http://gisistinfo.unicartagena.edu.co:7003/",
        button: "Ver Proyecto",
        image: "/images/synergia.png"
    },
    {
        title: "Gestión HC",
        description: "Sistema de Gestión de Historias Clínicas para consultorio médico.",
        url: "http://gisistinfo.unicartagena.edu.co:8080",
        button: "Ver Proyecto",
        image: "/images/hc.png"
    },
    {
        title: "B2B Connect",
        description: "Aplicación de rueda de negocios.",
        url: "https://b2b-connect.sydeditores.com.co",
        button: "Ver Proyecto",
        image: "/images/b2b.png"
    },
    {
        title: "Sisprodoc",
        description: "Sistema de gestión de trabajos de grado",
        url: "http://gisistinfo.unicartagena.edu.co:8000/",
        button: "Ver Proyecto",
        image: "/images/sisprodoc.png"
    },
    {
        title: "SIAT Cartagena",
        description: "Plataforma para conocer sitios en la ciudad",
        url: "http://gisistinfo.unicartagena.edu.co:7005/",
        button: "Ver Proyecto",
        image: "/images/siatctg.png"
    },
    {
        title: "OVA Habilidades empresariales",
        description: "Objeto virtual de aprendizaje para el desarrollo de habilidades empresariales",
        url: "http://gisistinfo.unicartagena.edu.co:7001/",
        button: "Ver Proyecto",
        image: "/images/ovaenterprise.png"
    },
   
    {
        title: "Propuesta curricular para la enseñanza de IA",
        description: "Formato de curriculum para ayudar a docentes a implementar la enseñanza de IA",
        url: "#",
        button: "Próximamente...",
        image: "/images/ia4k12.png"
    },
    
];

const container = document.getElementById("projectsGrid");

projects.forEach(project => {
    const card = `
  <div class="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between">
    <div>
      <div class="w-full aspect-[4/3] overflow-hidden rounded-xl mb-4">
        <img src="${project.image}" alt="${project.title}" 
          class="w-full h-full object-cover" loading="lazy">
      </div>
      <h2 class="text-xl font-bold text-gray-800 mb-2">${project.title}</h2>
      <p class="text-gray-600 py-4">${project.description}</p>
    </div>
    <a href="${project.url}" target="_blank" rel="noopener noreferrer"
      class="mt-4 inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-xl transition duration-300 ease-in-out transform hover:scale-105 text-center">
      ${project.button}
    </a>
  </div>
`;

    container.innerHTML += card;
});



const teamMembers = [
    {
        name: "Monica Ospino Pinedo",
        role: "Líder de investigación",
        description: "Soy la líder de este grupo, estamos contentos de desarrollar proyectos.",
        image: "images/Monica Ospino Pinedo.jpg"
    },
    {
        name: "Iván Javier Monterrosa Castro",
        role: "Líder de investigación",
        description: "Investigador Universitario.",
        image: "images/Iván Javier Monterrosa Castro.jpg"
    },
    {
        name: "Brayan Puentes",
        role: "Auxiliar de investigación",
        description: "Investigador Universitario",
        image: "images/Brayan Puentes.jpg"
    },
    {
        name: "Keila Contreras",
        role: "Auxiliar de investigación",
        description: "Investigador Universitario.",
        image: "images/Keila Contreras.jpg"
    },
    {
        name: "Sebastian Burgos",
        role: "Auxiliar de investigación",
        description: "Investigador Universitario.",
        image: "images/Sebastian Burgos.jpg"
    },
    {
        name: "Giovani Palencia",
        role: "Auxiliar de investigación",
        description: "Investigador Universitario.",
        image: "images/Giovani Palencia.jpg"
    },
    {
        name: "Yorleis Arias Rocha",
        role: "Auxiliar de investigación",
        description: "Investigador Universitario.",
        image: "images/Yorleis Arias.jpg"
    },
    {
        name: "Kenny Miguel Rodríguez Madrid",
        role: "Auxiliar de investigación",
        description: "Investigador Universitario.",
        image: "images/Kenny Rodríguez.jpg"
    }
];

const teamContainer = document.getElementById("teamGrid");

teamMembers.forEach(member => {
    const card = `
      <blockquote class="flex flex-col-reverse items-center justify-between w-full p-6 text-center transition bg-gray-100 rounded-lg hover:bg-white hover:shadow md:flex-row md:text-left">
        <div class="flex flex-col pr-6">
          <div class="relative pl-12">
            <svg class="absolute left-0 w-10 h-10 text-green-800 fill-current"
              xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 125">
              <path d="M30.7 42c0 6.1 12.6 7 12.6 22 0 11-7.9 19.2-18.9 19.2C12.7 83.1 5 72.6 5 61.5c0-19.2 18-44.6 29.2-44.6 2.8 0 7.9 2 7.9 5.4S30.7 31.6 30.7 42zM82.4 42c0 6.1 12.6 7 12.6 22 0 11-7.9 19.2-18.9 19.2-11.8 0-19.5-10.5-19.5-21.6 0-19.2 18-44.6 29.2-44.6 2.8 0 7.9 2 7.9 5.4S82.4 31.6 82.4 42z" />
            </svg>
            <p class="mt-2 text-base text-gray-600">${member.description}</p>
          </div>
          <h3 class="pl-12 mt-3 text-base font-medium text-gray-800">
            ${member.name}
            <span class="block mt-1 text-sm text-gray-500">- ${member.role}</span>
          </h3>
        </div>
        <img class="w-24 h-24 mb-5 bg-gray-300 rounded-full object-cover md:mb-0"
          src="${member.image}" alt="${member.name}">
      </blockquote>
    `;
    teamContainer.innerHTML += card;
});