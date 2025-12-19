const navLinks = [
  {
    name: "Arbeid",
    link: "#work",
  },
  {
    name: "Erfaring",
    link: "#experience",
  },
  {
    name: "Kunnskap",
    link: "#skills",
  },
  {
    name: "Feedback",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideer", imgPath: "/images/ideas.svg" },
  { text: "Konsepter", imgPath: "/images/concepts.svg" },
  { text: "Design", imgPath: "/images/designs.svg" },
  { text: "Kode", imgPath: "/images/code.svg" },
  { text: "Ideer", imgPath: "/images/ideas.svg" },
  { text: "Konsepter", imgPath: "/images/concepts.svg" },
  { text: "Design", imgPath: "/images/designs.svg" },
  { text: "Kode", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 15, suffix: "+", label: "år med erfaring" },
  { value: 200, suffix: "+", label: "Fornøyde kunder" },
  { value: 108, suffix: "+", label: "Gjennomførte prosjekter" },
  { value: 90, suffix: "%", label: "Tilbakeførende kunder" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Fokus på Kvalitet",
    desc: "Leveranser av høy kvalitet samtidig som detaljene bevares.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Gjennomgående kommunikasjon",
    desc: "Holder deg alltid oppdatert på fremgang for å sikre to-veis kommunikasjon og unngå misforståelser.",
  },
  {
    imgPath: "/images/time.png",
    title: "Leveranse på tiden",
    desc: "Leverer alltid prosjektene etter tidsplanen, med kvalitet og ekstra fokus på detaljene.",
  },
];

const techStackImgs = [
  {
    name: "React Utvikler",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Utvikler",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Utvikler",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Utvikler",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Prosjektleder",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Utvikler",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Utvikler",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Utvikler",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Utvikler",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Prosjektleder",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Adrian brought creativity and technical expertise to the team, significantly improving our frontend performance. His work has been invaluable in delivering faster experiences.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Frontend Developer",
    date: "January 2023 - Present",
    responsibilities: [
      "Developed and maintained user-facing features for the Hostinger website.",
      "Collaborated closely with UI/UX designers to ensure seamless user experiences.",
      "Optimized web applications for maximum speed and scalability.",
    ],
  },
  {
    review:
      "Adrian’s contributions to Docker's web applications have been outstanding. He approaches challenges with a problem-solving mindset.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Full Stack Developer",
    date: "June 2020 - December 2023",
    responsibilities: [
      "Led the development of Docker's web applications, focusing on scalability.",
      "Worked with backend engineers to integrate APIs seamlessly with the frontend.",
      "Contributed to open-source projects that were used with the Docker ecosystem.",
    ],
  },
  {
    review:
      "Adrian’s work on Appwrite’s mobile app brought a high level of quality and efficiency. He delivered solutions that enhanced our mobile experience & meet our product goals.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "React Native Developer",
    date: "March 2019 - May 2020",
    responsibilities: [
      "Built cross-platform mobile apps using React Native, integrating with Appwrite's backend services.",
      "Improved app performance and user experience through code optimization and testing.",
      "Coordinated with the product team to implement features based on feedback.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Lillian Ranby",
    mentions: "@satchvaldres",
    review:
      "Vi har benyttet Jørn med utvikling av hjemmesiden vår og noen produktbilder. Vi er svært fornøyd med resultatet og han er alltid raskt tilgjengelig dersom vi ønsker forandringer. Anbefales veldig!",
    imgPath: "/images/client1.jpg",
  },
];

const socialImgs = [
  {
    name: "fb",
    url: "https://www.facebook.com/joern.larsen/",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    url: "https://www.x.com/",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/j%C3%B8rn-erlend-wangensteen-larsen-9633aa20/",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
