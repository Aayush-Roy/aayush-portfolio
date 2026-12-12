import Appwrite from '@/components/technologies/Appwrite';
import Bun from '@/components/technologies/Bun';
import Cloudinary from '@/components/technologies/Cloudinary';
import ExpressJs from '@/components/technologies/ExpressJs';
import Github from '@/components/technologies/Github';
import GraphQL from '@/components/technologies/GraphQL';
import GSAP from '@/components/technologies/GSAP';
import Hostinger from '@/components/technologies/Hostinger';
import MDXIcon from '@/components/technologies/MDXIcon';
import MongoDB from '@/components/technologies/MongoDB';
import Motion from '@/components/technologies/Motion';
import Netlify from '@/components/technologies/Netlify';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Prisma from '@/components/technologies/Prisma';
import ReactIcon from '@/components/technologies/ReactIcon';
import Redis from '@/components/technologies/Redis';
import Render from '@/components/technologies/Render';
import Sanity from '@/components/technologies/Sanity';
import Shadcn from '@/components/technologies/Shadcn';
import SMTP from '@/components/technologies/SMTP';
import SocketIo from '@/components/technologies/SocketIo';
import Supabase from '@/components/technologies/Supabase';
import TailwindCss from '@/components/technologies/TailwindCss';
import ThreeJs from '@/components/technologies/ThreeJs';
import TypeScript from '@/components/technologies/TypeScript';
import Vercel from '@/components/technologies/Vercel';
import { Project } from '@/types/project';
import PHP from './PHP';
import PHPMailer from './PHPMailer';
import FramerMotion from '@/components/svgs/Framer';
import CSS from '@/components/technologies/CSS';
import BootStrap from '@/components/technologies/BootStrap';
import PhonePe from '@/components/svgs/PhonePe';
import Shiprocket from '@/components/technologies/Shiprocket';
import Cloudflare from '@/components/technologies/Cloudflare';
// import Shiprocket from '@/components/technologies/Shiprocket';


export const projects: Project[] = [
  {
    title: 'Lonestar academy',
    description:
      'Developed a custom institutional website for Lonestar Academy using Next.js, Node.js, Express.js, MongoDB, Cloudinary, and Hostinger VPS. Built a fully dynamic custom CMS with an Admin Dashboard that enables administrators to manage the entire website without developer intervention. Implemented features for creating and managing courses with pricing, duration, descriptions, curriculum, images, and blogs, along with a centralized enquiry management system. Developed a complete student enrollment workflow with secure document uploads (ID proofs, educational certificates, and other supporting documents), integrated online payment gateway for course enrollments, and used Cloudinary for optimized media and document storage. Deployed and configured the backend on Hostinger VPS, delivering a scalable, secure, and easy-to-manage platform.',
    image: '/project/lone.png',
    // video: 'https://ik.imagekit.io/hokb3mrdr/notesbuddy.mp4?tr=orig',
    video:"/project/videos/lonestarrecording.mp4",
    link: 'https://www.lonestaracademy.in/',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Vercel', icon: <Vercel key="vercel" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      // { name: 'shadcn/ui', icon: <Shadcn key="shadcn" /> },
      {name:"Cloudinary", icon:<Cloudinary key="cloudinary"/>},
      // { name: 'MDX', icon: <MDXIcon key="mdx" /> },
      {name:"Hostinger", icon:<Hostinger key="hostinger"/>}
    ],
    // github: 'https://github.com/ramxcodes/notesbuddy',
    live: 'https://notesbuddy.in',
    details: true,
    projectDetailsPageSlug: '/projects/lonestar',
    isWorking: true,
  },
   {
    title: 'Sohwais',
    description:
  'Royal-heritage traditional clothing e-commerce platform with an admin dashboard for products, orders, coupons, and enquiries',
    image: '/project/sohwais.png',
    video: '/project/videos/sohwais.mp4',
    link: 'https://sohwais.com/',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      // { name: 'MDX', icon: <MDXIcon key="mdx" /> },
      { name: 'ExpressJs', icon: <ExpressJs key="express" /> },
      { name: 'NodeJs', icon: <NodeJs key="nodejs" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
      { name: 'GSAP', icon: <GSAP key="gsap" /> },
      { name: 'Redis', icon: <Redis key="redis" /> },
    ],
    // github: 'https://github.com/ramxcodes/the-quest',
    live: 'https://sohwais.com/',
    details: true,
    projectDetailsPageSlug: '/projects/sohwais',
    isWorking: true,
  },
   {
    title: 'Sikka Engineering Pvt. Ltd.',
     description: `Sikka Engineering – Corporate Website & Custom Admin Dashboard

Developed a full-stack corporate website for an engineering company using the MERN stack. Built a custom admin dashboard to manage all dynamic website content, including services, projects, case studies, job postings, inquiries, news, and other CMS data. Implemented secure authentication, CRUD operations, file uploads, and a responsive admin interface, enabling non-technical users to update website content without modifying the codebase.`,
    image: '/project/sikka.png',
    // video: '/project/videos/sohwais.mp4',
    link: 'https://sikkaengineering.com/',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      // { name: 'MDX', icon: <MDXIcon key="mdx" /> },
      { name: 'ExpressJs', icon: <ExpressJs key="express" /> },
      { name: 'NodeJs', icon: <NodeJs key="nodejs" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
      {name:"Cloudinary", icon:<Cloudinary key="cloudinary"/>}
    ],
    // github: 'https://github.com/ramxcodes/the-quest',
    live: 'https://sikkaengineering.com/',
    details: true,
    projectDetailsPageSlug: '/projects/sikka',
    isWorking: true,
  },
  {
  title: 'Being AV',
  description: `Being AV – Full-Stack Website, CMS & Inquiry CRM

Developed a full-stack business website for Being AV using Next.js, TypeScript, Node.js, Express.js, and MongoDB. Built a custom React-based admin dashboard that works as a CMS and CRM, allowing non-technical users to manage the entire website without modifying the codebase.

The CMS manages dynamic content across the website, including the home page, product sections, banners, blogs, about pages, services, and other website content. Implemented complete CRUD functionality, secure authentication, image and media uploads through Cloudinary, and dynamic content rendering on the frontend.

Also developed an inquiry management system within the admin dashboard to capture, manage, track, and organize customer inquiries from the website, providing a centralized workflow for handling leads and customer requests.`,
  image: '/project/beingav_mockup.png',
  link: 'https://beingav.com/',
  technologies: [
    { name: 'Next.js', icon: <NextJs key="nextjs" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'React', icon: <ReactIcon key="react" /> },
    { name: 'ExpressJs', icon: <ExpressJs key="expressjs" /> },
    { name: 'NodeJs', icon: <NodeJs key="nodejs" /> },
    { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
     { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
    { name: 'Cloudinary', icon: <Cloudinary key="cloudinary" /> },
  ],
  live: 'https://beingav.com/',
  details: true,
  projectDetailsPageSlug: '/projects/being-av',
  isWorking: true,
},
   {
    title: 'Websitoz',
    description:
  'Redesigned my first company website with stunning, animated UI components as a Full Stack Developer Intern',
    image: '/project/websitoz.png',
    // video: 'https://ik.imagekit.io/hokb3mrdr/pasandida.mp4',
    link: 'https://websitoz.in/',
    technologies: [
      { name: 'React.js', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      {name:"Framer Motion", icon:<FramerMotion key="framer"/>},
      {name:"GSAP", icon:<GSAP key="gsap"/>}
    ],
    live: 'https://websitoz.in/',
    details: true,
    projectDetailsPageSlug: '/projects/websitoz',
    isWorking: true, // Currently in development
  },
  {
  title: 'Shark International Trading',
  description:
    'Designed and developed a modern, responsive business website with elegant UI components, smooth animations, and an engaging user experience.',
  image: '/project/shark_trading_mockup_final.png',
  link: 'https://sharkinternationaltrading.co/',
  technologies: [
    { name: 'Next.js', icon: <NextJs key="nextjs" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
    { name: 'GSAP', icon: <GSAP key="gsap" /> }
  ],
  live: 'https://sharkinternationaltrading.co/',
  details: true,
  projectDetailsPageSlug: '/projects/shark-international-trading',
  isWorking: false
},
   {
  title: 'GrabYourCab',
  description:
    'Built and redesigned a full-service cab and car rental platform offering taxi bookings, self-drive rentals, luxury cars, group travel, and airport transfers across Delhi NCR, Goa, and Jewar Airport.',
  image: '/project/gyc.png',
  link: 'https://www.grabyourcab.com/',
  technologies: [
    { name: 'Next.js', icon: <NextJs key="nextjs" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'PostgreSQL', icon: <PostgreSQL key="postgreSQL" /> },
    { name: 'Supabase', icon: <Supabase key="supabase" /> },
    {name:"Vercel", icon:<Vercel key="vercel"/>}
  ],
  live: 'https://www.grabyourcab.com/',
  details: true,
  projectDetailsPageSlug: '/projects/grabyourcab',
  isWorking: true,
},

{
  title: 'Astomar Construction',
  description:
    'Developed and deployed a professional construction company website showcasing construction services, company expertise, completed projects, and business information. Designed a responsive user interface with modern layouts, intuitive navigation, and a polished visual experience to establish a strong digital presence and help potential clients explore the company’s offerings.',
  image: '/project/astomar.png',
  link: 'https://astomarconstruction.com/',
  technologies: [
    { name: 'React.js', icon: <ReactIcon key="react" /> },
    { name: 'Next.js', icon: <NextJs key="nextjs" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
  ],
  live: 'https://astomarconstruction.com/',
  details: true,
  projectDetailsPageSlug: '/projects/astomar-construction',
  isWorking: true,
},


{
  title: 'Shuddhik',
  description:
    'Built a full-stack single-product e-commerce platform with a Next.js storefront, Node.js and Express backend, secure PhonePe payment integration, Cloudinary-powered product media management, and a React-based admin dashboard for product CRUD, user management, reviews, and order management. Integrated Shiprocket API to automatically push confirmed orders for shipping and fulfillment.',
  image: '/project/shuddhik.png',
  link: 'https://shuddhik.com/',
  technologies: [
    { name: 'Next.js', icon: <NextJs key="nextjs" /> },
    { name: 'React.js', icon: <ReactIcon key="react" /> },
    { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
    { name: 'Express.js', icon: <ExpressJs key="express" /> },
    { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
    { name: 'Cloudinary', icon: <Cloudinary key="cloudinary" /> },
    { name: 'PhonePe PG', icon: <PhonePe key="phonepe" /> },
    { name: 'Shiprocket API', icon: <Shiprocket key="shiprocket" /> },
          { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
  ],
  live: 'https://shuddhik.com/',
  details: true,
  projectDetailsPageSlug: '/projects/shuddhik',
  isWorking: true,
},

{
  title: 'Sri Sai Realtors',
  description: `Sri Sai Realtors – Integrated Interior Fit-Out & Furniture Solutions Website
Built the corporate website for Sri Sai Realtors, an India-based interior fit-out company (est. 2018) delivering end-to-end commercial, corporate, retail, aviation and warehousing projects, backed by in-house furniture manufacturing and civil & MEP capabilities. The site presents their capabilities, selected work for brands like Air India, IndiGo, Blinkit and Zepto, their BCAS-cleared airport experience, and a structured Plan → Procure → Manufacture → Execute → Inspect → Install → Handover process, with clear lead-generation CTAs across WhatsApp, call and contact form.`,
  image: '/project/sri_sai_mockup.png',
  link: 'https://srisai.org.in/',
  technologies: [
    { name: 'NextJs', icon: <NextJs key="nextjs" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
    { name: 'Cloudflare', icon: <Cloudflare key="cloudflare" /> },
  ],
  live: 'https://srisai.org.in/',
  details: true,
  projectDetailsPageSlug: '/projects/sri-sai-realtors',
  isWorking: true,
},

{
    title: 'Arotahi Tech',
    description: `Arotahi Tech – NZ-based Agentic AI & BPO Company Website
Built the corporate website for Arotahi, a Wellington-based technology and business services company (a subsidiary of Entelect) that blends BPO capabilities with Agentic AI, automation, and human-like voice customer engagement. The site communicates their "Human + AI" operating model across customer experience, sales operations, workflow automation, and digital growth services.`,
    image: '/project/arotahi.png',
    // video: '/project/videos/arotahi.mp4',
    link: 'https://arotahitech.nz/',
    technologies: [
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
      { name: 'Cloudflare', icon: <Cloudflare key="cloudflare" /> },
    ],
    // github: 'https://github.com/your-username/arotahi',
    live: 'https://arotahitech.nz/',
    details: true,
    projectDetailsPageSlug: '/projects/arotahi',
    isWorking: true,
},
{
  title: 'Entelect – AI-Powered BPO & Customer Experience Platform',
  description: `Entelect – AI-Powered BPO & Business Solutions Website
Built a modern corporate website for Entelect, a business services company specializing in AI-powered customer support, sales outsourcing, and contact center solutions. The platform showcases its blend of human expertise and intelligent automation through Generative AI, chatbots, voice bots, automated calling, real-time analytics, CRM/LMS platforms, and AI-assisted workflows. Designed to communicate the company's capabilities in customer experience optimization, lead generation, sales growth, and scalable business operations.`,
  image: '/project/entelect.png',
  // video: '/project/videos/entelect.mp4',
  link: 'https://entelect.in/',
  technologies: [
    { name: 'React', icon: <ReactIcon key="react" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
    { name: 'Cloudflare', icon: <Cloudflare key="cloudflare" /> },
  ],
  // github: 'https://github.com/your-username/entelect',
  live: 'https://entelect.in/',
  details: true,
  projectDetailsPageSlug: '/projects/entelect',
  isWorking: true,
},
{
  title: 'CLAT Scholars',
  description: `CLAT Scholars – Comprehensive CLAT Preparation & Legal Entrance Coaching Platform
Built the website for CLAT Scholars, an education platform focused on CLAT and other law entrance exam preparation. The website presents their courses, study resources, expert guidance, test preparation programs, and student-focused learning experience in a modern and engaging interface.`,
  image: '/project/clatscholars.png',
  // video: '/project/videos/clatscholars.mp4',
  link: 'https://clatscholars.com/',
  technologies: [
    { name: 'NextJs', icon: <NextJs key="react" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
    { name: 'ExpressJs', icon: <ExpressJs key="expressjs" /> },
    { name: 'NodeJs', icon: <NodeJs key="nodejs" /> },
    { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
     { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
    { name: 'Cloudinary', icon: <Cloudinary key="cloudinary" /> },
  ],
  // github: 'https://github.com/your-username/clat-scholars',
  live: 'https://clatscholars.com/',
  details: true,
  projectDetailsPageSlug: '/projects/clat-scholars',
  isWorking: true,
},

 {
  title: 'Soni Jewellers',
  description:
    'Built a premium jewellery website blending heritage-driven storytelling, immersive animations, product collections, and a modern luxury experience for Soni Jewellers.',
  image: '/project/sj.png',
   link: 'https://thesonijewellers.com/',
  technologies: [
    { name: 'Next.js', icon: <NextJs key="next" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
    { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
    { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
    { name: 'GSAP', icon: <GSAP key="gsap" /> }
  ],
  live: 'https://thesonijewellers.com',
  details: true,
  projectDetailsPageSlug: '/projects/soni-jewellers',
  isWorking: true,
},

{
  title: 'Heal Action Physiotherapy',
  description:
    'A professional physiotherapy website built for Heal Action Physiotherapy, featuring a responsive UI, service-focused pages, appointment enquiry functionality, WhatsApp integration, and PHP Mailer-powered email communication.',
  image: '/project/heal.png',
  link: 'https://healactionphysiotherapy.in/',
  technologies: [
    { name: 'Next.js', icon: <NextJs key="nextjs" /> },
    { name: 'PHP Mailer', icon: <PHPMailer key="phpmailer" /> },
    // { name: 'WhatsApp API', icon: <WhatsApp key="whatsapp" /> },
    { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
        { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
         { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
  ],
  live: 'https://healactionphysiotherapy.in/',
  details: true,
  projectDetailsPageSlug: '/projects/heal-action',
  isWorking: true,
},
{
  title: 'The Laziz Tiffin Service',
  description: `The Laziz Tiffin Service – Home-Style Tiffin Meals Website
Built the website for The Laziz Tiffin Service, a small home-style tiffin business offering pure veg lunch, dinner and breakfast meals. The site focuses on a simple, direct-enquiry flow: visitors explore meal options, then call or WhatsApp the kitchen directly with pre-filled messages, with no app, checkout or middleman. Includes a "Find Tiffin" page, a clear 3-step "How It Works" section, and SEO-optimised metadata for local discovery.`,
  image: '/project/laziz_tiffin_mockup.png',
  link: 'https://thelaziztiffinservices.in/',
  technologies: [
    { name: 'NextJs', icon: <NextJs key="nextjs" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
  ],
  live: 'https://thelaziztiffinservices.in/',
  details: true,
  projectDetailsPageSlug: '/projects/laziz-tiffin-service',
  isWorking: true,
},

{
  title: 'Olympia Relocare and Movers',
  description: `Olympia Packers And Movers offers complete packing and moving services in Sector 103, Daulatabad, Gurugram, Haryana. We handle local house shifting, domestic relocation, office moving, car and bike transportation, loading, unloading, and unpacking. Our team uses quality packing materials like bubble wrap, corrugated boxes, and protective sheets to keep furniture, electronics, kitchen items, and fragile goods safe during transit. Whether you are moving within Gurugram, across Delhi NCR, or to another city in India, we focus on careful handling, organized planning, and on-time delivery.`,
  image: '/project/olympia_relocare_final.png',
  link: 'https://olympiarelocare.com/',
  technologies: [
    { name: 'NextJs', icon: <NextJs key="nextjs" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
    { name: 'GSAP', icon: <GSAP key="framer" /> },
    { name: 'hostinger', icon: <Hostinger key="hostinger" /> },
  ],
  live: 'https://olympiarelocare.com/',
  details: true,
  projectDetailsPageSlug: '/projects/olympia',
  isWorking: true,
},


{
  title: 'Home Care Dry Cleaners',
  description: `Welcome to (Home Care Dry Cleaner) Dry Cleaning, your premier destination for impeccable care of your cherished home furnishings. We specialize in elevating your living spaces by offering top-notch dry cleaning services in delhi for a range of items, including sofas, carpets, cushions, chairs, and mattresses. With a commitment to quality, convenience, and sustainability, we are your trusted partner in maintaining the elegance and hygiene of your interiors. call now +919654669186 , if u want to get your furniture looking brand new`,
  image: '/project/home-care.png',
  link: 'https://www.homecaredrycleaner.com/',
 technologies: [
   { name: 'PHP', icon: <PHP key="php" /> },
    { name: 'CSS', icon: <CSS key="CSS" /> },
    { name: 'hostinger', icon: <Hostinger key="hostinger" /> },

  ],
  live: 'https://www.homecaredrycleaner.com/',
  details: true,
  projectDetailsPageSlug: '/',
  isWorking: true,
},



{
  title: 'Home Care Electrician',
  description: `Home Care Electrician Service provides reliable and affordable electrical services in Malviya Nagar, Hauz Rani, New Delhi. We offer home visit electrician services for all types of electrical repairs, installation, and maintenance. Our services include wiring and rewiring, switch and socket installation, fan installation and repair, light fitting, LED installation, MCB and circuit breaker repair, switchboard repair, inverter installation, doorbell installation, short circuit troubleshooting, electrical fault finding, power supply issues, and electrical appliance connections. We provide prompt home visits for residential electrical needs, focusing on safety, quality workmanship, and customer satisfaction.`,
  image: '/project/home_elect.png',
  link: 'https://homecareelectrician.in/',
  technologies: [

    
      { name: 'NextJs', icon: <NextJs key="nextjs" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'Framer Motion', icon: <FramerMotion key="framer" /> },
    { name: 'GSAP', icon: <GSAP key="framer" /> },
    { name: 'hostinger', icon: <Hostinger key="hostinger" /> },
  ],
  live: 'https://homecareelectrician.in/',
  details: true,
  projectDetailsPageSlug: '/',
  isWorking: true,
},


{
  title: 'IDMDA',
  description: `Institute of Digital Marketing and Data Analytics With Generative AI`,
  image: '/project/idmda.png',
  link: 'https://idmda.in/',
 technologies: [
   { name: 'PHP', icon: <PHP key="php" /> },
    { name: 'CSS', icon: <CSS key="CSS" /> },
      { name: 'TailwindCSS', icon: <TailwindCss key="TailwindCSS" /> },
    { name: 'hostinger', icon: <Hostinger key="hostinger" /> },

  ],
  live: 'https://www.homecaredrycleaner.com/',
  details: true,
  projectDetailsPageSlug: '/',
  isWorking: true,
},




  {
    title: 'ARN Holidays (Rajasthan)',
    description:
      'Model Context Protocol server for seamless Appwrite database operations with 7 powerful tools and 99.9% success rate',
    image: '/project/arn_rajasthan.png',
    // video: 'https://ik.imagekit.io/hokb3mrdr/appwrite.mp4',
    link: 'https://rajasthantourpackage.arnholidays.com',
    technologies: [
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      // { name: 'Bun', icon: <Bun key="bun" /> },
      {name:"React", icon:<ReactIcon key="react"/>},
      { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
       { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
       
      // { name: 'Appwrite', icon: <Appwrite key="appwrite" /> },
      {name:'SMPTP', icon:<SMTP key="smtp"/>}
    ],
    // github: 'https://github.com/ramxcodes/mcp-server',
    live: 'https://mcp.ramx.in/',
    details: true,
    projectDetailsPageSlug: '/projects/arn_rajasthan',
    isWorking: true,
  },
  {
    title: 'ARN Holidays (Thailand)',
    description:
      'Real-time music streaming platform with synchronized playback, live chat, and social listening features',
    image: '/project/thailand.png',
    // video: 'https://ik.imagekit.io/hokb3mrdr/syncify.mp4',
    link: 'https://thailandtourpackage.arnholidays.com/',
    technologies: [
       { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      // { name: 'Bun', icon: <Bun key="bun" /> },
      {name:"React", icon:<ReactIcon key="react"/>},
      { name: 'Hostinger', icon: <Hostinger key="hostinger" /> },
      // { name: 'Appwrite', icon: <Appwrite key="appwrite" /> },
      {name:'SMPTP', icon:<SMTP key="smtp"/>},
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      // { name: 'shadcn/ui', icon: <Shadcn key="shadcn" /> },
      // { name: 'Socket.io', icon: <SocketIo key="socketio" /> },
    ],
    // github: 'https://github.com/ramxcodes/syncify',
    live: 'https://syncify.rocks',
    details: true,
    projectDetailsPageSlug: '/projects/arn_thailand',
    isWorking: true,
  },
 
 
{
  title: 'Refokus',
  description:
    'A pixel-perfect Refokus clone built with React.js, featuring smooth GSAP animations, Locomotive Scroll-powered interactions, and Framer Motion for a highly interactive and immersive user experience.',
  image: '/project/refokus.png',
  // video: 'https://ik.imagekit.io/hokb3mrdr/fest-x.mp4',
  link: 'https://refokus.vercel.app/',
  technologies: [
    { name: 'Next.js', icon: <NextJs key="nextjs" /> },
    { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    // { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
    { name: 'Vercel', icon: <Vercel key="vercel" /> },
    { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    { name: 'shadcn/ui', icon: <Shadcn key="shadcn" /> },
  ],
  // github: 'https://github.com/ramxcodes/fest-x',
  live: 'https://refokus.vercel.app/',
  details: true,
  projectDetailsPageSlug: '/projects/refokus',
  isWorking: true,
},
  {
    title: 'The Digital Certificate',
    description:
      'Modern JavaScript library website with advanced animations, interactive playground, and comprehensive documentation',
    image: '/project/digital.webp',
    // video: 'https://ik.imagekit.io/hokb3mrdr/intent.mp4',
    link: 'https://thedigitalsignaturecertificate.in/',
    technologies: [
      {name:"PHP", icon:<PHP key="php"/>},
      {name:"PHP Mailer", icon:<PHPMailer key="php mailer"/>},
      {name:"CSS", icon:<BootStrap key="bs"/>},
      {name:"Hostinger", icon:<Hostinger key="hostinger"/>}
    ],
    // github: 'https://github.com/ramxcodes/intent-js',
    live: 'https://intent-js.ramx.in',
    details: true,
    projectDetailsPageSlug: '/projects/intent-js',
    isWorking: true,
  },
  {
    title: "Meetzy",
    description:
      'AI-powered GitHub profile roaster with intelligent analysis, witty commentary, and social sharing features',
    image: '/project/meetzy.png',
    link: 'https://meetzyfe.onrender.com/',
    technologies: [
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Express.js', icon: <ExpressJs key="expressjs" /> },
      { name: 'Vercel', icon: <Vercel key="vercel" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      // { name: 'GitHub', icon: <Github key="github" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
      { name: 'SocketIo', icon: <SocketIo key="socket" /> },
      {name:'Render', icon:<Render key="render"/>}
    ],
    // github: 'https://github.com/ramxcodes/chill-guy',
    live: 'https://chillguy.ramx.in',
    details: true,
    projectDetailsPageSlug: '/projects/chill-guy',
    isWorking: true,
  },
  {
    title: "Social Sphere",
    description:
      'Personal poetry and blog platform featuring emotional stories, poems, and creative writing with dark/light theme support',
    image: '/project/socialsphere.png',
    // video: 'https://ik.imagekit.io/hokb3mrdr/ramspace.mp4',
    link: 'https://social-sphere-5q8e.vercel.app/',
    technologies: [
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'NextJS', icon: <NextJs key="next" /> },
       { name: 'PostgreSQL', icon: <PostgreSQL key="postgres" /> },
       { name: 'Supabase', icon: <Supabase key="supabase" /> },
        { name: 'GraphQL', icon: <GraphQL key="graphql" /> },
         { name: 'ExpressJs', icon: <ExpressJs key="express" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      
    ],
    live: 'https://blog.ramx.in/',
    details: true,
    projectDetailsPageSlug: '/projects/poems-blog',
    isWorking: true,
  },
  {
    title: 'The Baby Care Services',
    description:
      'Modern JavaScript library website with advanced animations, interactive playground, and comprehensive documentation',
    image: '/project/nanny.png',
    // video: 'https://ik.imagekit.io/hokb3mrdr/intent.mp4',
    link: 'https://nannyforbaby.thebabycareservices.com/',
    technologies: [
      {name:"Next.js", icon:<NextJs key="nextjs"/>},
      {name:"Hostinger", icon:<Hostinger key="hostinger"/>},
      {name:"TailwindCSS", icon:<TailwindCss key="tailwindcss"/>},
      {name:"GSAP", icon:<GSAP key="gsap"/>}
    ],
    // github: 'https://github.com/ramxcodes/intent-js',
    live: 'https://intent-js.ramx.in',
    details: true,
    projectDetailsPageSlug: '/projects/intent-js',
    isWorking: true,
  },
   
  // {
  //   title: 'Moonstone 2K25',
  //   description:
  //     "Official website for Medicaps University's premier annual college festival with event management and registration",
  //   image: '/project/moonstone.png',
  //   video: 'https://ik.imagekit.io/hokb3mrdr/moonstone.mp4',
  //   link: 'https://moonstone.ramx.in/',
  //   technologies: [
  //     { name: 'Next.js', icon: <NextJs key="nextjs" /> },
  //     { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
  //     { name: 'React', icon: <ReactIcon key="react" /> },
  //     { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
  //     { name: 'Motion', icon: <Motion key="motion" /> },
  //     { name: 'Three.js', icon: <ThreeJs key="threejs" /> },
  //     { name: 'shadcn/ui', icon: <Shadcn key="shadcn" /> },
  //   ],
  //   github: 'https://github.com/ramxcodes/moonstone-fest',
  //   live: 'https://moonstone.ramx.in/',
  //   details: true,
  //   projectDetailsPageSlug: '/projects/moonstone-fest',
  //   isWorking: true,
  // },
  // {
  //   title: 'Valorant Remastered',
  //   description:
  //     'Gaming website with immersive 3D animations, agent showcases, and performance-optimized Valorant experience',
  //   image: '/project/valorant.png',
  //   video: 'https://ik.imagekit.io/hokb3mrdr/valorant.mp4',
  //   link: 'https://valorant.ramx.in',
  //   technologies: [
  //     { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
  //     { name: 'React', icon: <ReactIcon key="react" /> },
  //   ],
  //   github: 'https://github.com/ramxcodes/valorant-remastered',
  //   live: 'https://valorant.ramx.in',
  //   details: true,
  //   projectDetailsPageSlug: '/projects/valorant-remastered',
  //   isWorking: true,
  // },
  // {
  //   title: 'That Startup',
  //   description:
  //     'Startup listing and pitching platform where entrepreneurs can submit ideas, vote on concepts, and connect with founders',
  //   image: '/project/that-startup.png',
  //   video: 'https://ik.imagekit.io/hokb3mrdr/that-startup.mp4',
  //   link: 'https://that-startup.ramx.in/',
  //   technologies: [
  //     { name: 'Next.js', icon: <NextJs key="nextjs" /> },
  //     { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
  //     { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
  //     { name: 'Sanity', icon: <Sanity key="sanity" /> },
  //     { name: 'Vercel', icon: <Vercel key="vercel" /> },
  //   ],
  //   github: 'https://github.com/ramxcodes/that-startup',
  //   live: 'https://that-startup.ramx.in/',
  //   details: true,
  //   projectDetailsPageSlug: '/projects/that-startup',
  //   isWorking: true,
  // },
];
