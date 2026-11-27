import { useSectionNav } from "../../hooks/useSectionNav";
import { motion } from "motion/react";
import FeaturedProjectCard from "../../components/ui/featuredProjectCard";
import ProjectCard from "../../components/ui/projectCard";
import { display } from "../../lib/motionOneVariants";

import flowStationPreview from "@/assets/Images/flowstation.jpg";
import parkGuardPreview from "@/assets/Images/parkguard.jpg";
import meditrackPreview from "@/assets/Images/meditrack.jpg";
import weatherNowPreview from "@/assets/Images/weather-now-preview.jpg";
import countriesSearchPreview from "@/assets/Images/countries-search-preview.jpg";
import typingSpeedTextPreview from "@/assets/Images/Typing-speed-test-preview.jpg";

const cardsData = [
  {
    title: "ParkGuard",
    subTitle: "Multi-Tenant Smart Parking Management System",
    content:
      "ParkGuard replaces paper tickets and handwritten logs with a digital system that records each vehicle by its licence plate, times its stay, and calculates the fee automatically. Attendants capture plates with their phone camera, administrators manage branches, rates, and staff from a web portal, and multiple parking operators can share one deployment with fully isolated data.",
    imgPreview: parkGuardPreview,
    theme: "bg-[#006a61]",
    siteLink: "https://parkguardapp.com/",
    github: "https://github.com/Dev-simeon-tech/ParkGuard",
  },
  {
    title: "FlowStation",
    subTitle: "Gas Station Management System",
    content:
      "A full-stack web app that manages the whole fuel cycle of a gas station: supplier deliveries increase stock, pump sales reduce it, attendants and customers are linked to every sale, and daily revenue is calculated automatically. Each station registers as an organisation, and all of its data stays isolated from other stations.",
    imgPreview: flowStationPreview,
    theme: "bg-neutral-900",
    siteLink: "https://flowstationapp.vercel.app/",
    github: "https://github.com/Dev-simeon-tech/FlowStation",
  },
  {
    title: "MediTrack",
    subTitle: "Medical Record & Patient History Management System",
    content:
      "A role-based medical record and patient history management system for hospitals. Doctors register patients, log clinical encounters, and manage appointments; administrators manage doctor accounts and review a full audit trail of record changes. Built with Next.js, PostgreSQL, and Prisma.",
    imgPreview: meditrackPreview,
    theme: "bg-[#1d4fd7]",
    siteLink: "https://medi-track-org.vercel.app/",
    github: "https://github.com/Dev-simeon-tech/MediTrack",
  },
];

const projectCard = [
  {
    title: "Typing Speed Test app",
    subtitle: "Hackathon",
    imgPreveiw: typingSpeedTextPreview,
    link: "https://typing-speed-test-ose.vercel.app/",
    github: "https://github.com/Dev-simeon-tech/Typing-speed-test",
  },
  {
    title: "Weather now",
    subtitle: "Hackathon",
    imgPreveiw: weatherNowPreview,
    link: "https://weather-now-ose-app.vercel.app/",
    github: "https://github.com/Dev-simeon-tech/weather-now",
  },
  {
    title: "Countries Search app",
    subtitle: "FM challenge",
    imgPreveiw: countriesSearchPreview,
    link: "https://countries-search-app-xi.vercel.app/",
    github: "https://github.com/Dev-simeon-tech/Countries-Search-app",
  },
];

const FeaturedProjects = () => {
  const { sectionRefs } = useSectionNav();
  return (
    <motion.section
      variants={display}
      initial='hidden'
      whileInView='visible'
      viewport={{ amount: 0.1 }}
      id='projects'
      className='pt-10'
      ref={(el) => {
        sectionRefs.current["projects"] = el;
      }}
    >
      <h2 className='section-header'>Featured Projects</h2>
      <div className='mt-8 flex flex-col gap-10'>
        {cardsData.map(
          ({
            title,
            subTitle,
            content,
            imgPreview,
            siteLink,
            github,
            theme,
          }) => (
            <FeaturedProjectCard
              key={title}
              title={title}
              content={content}
              subTitle={subTitle}
              imgPreview={imgPreview}
              theme={theme}
              siteLink={siteLink}
              github={github}
            />
          ),
        )}
      </div>
      <div>
        <h3 className='text-2xl lg:text-4xl text-center mt-15'>
          Some nice project I’ve worked on
        </h3>
        <div className='flex flex-col md:flex-row flex-wrap md:justify-center lg:gap-14 gap-8 mt-10'>
          {projectCard.map(({ title, subtitle, imgPreveiw, link, github }) => (
            <ProjectCard
              title={title}
              imgPreview={imgPreveiw}
              link={link}
              subtitle={subtitle}
              github={github}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default FeaturedProjects;
