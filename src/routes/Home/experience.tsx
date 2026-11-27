import { motion } from "motion/react";
import { useSectionNav } from "../../hooks/useSectionNav";

import { display } from "../../lib/motionOneVariants";
import ExperienceCard from "../../components/ui/experienceCard";
import ParkGuardLogo from "../../assets/Images/parkguard-logo.svg";
import FlowStationLogo from "../../assets/Images/flowstation-logo.png";

const Experience = () => {
  const { sectionRefs } = useSectionNav();
  return (
    <motion.section
      variants={display}
      initial='hidden'
      whileInView='visible'
      viewport={{ amount: 0.3 }}
      className='min-h-screen pt-20 lg:pt-25 mt-10 '
      id='experience'
      ref={(el) => {
        sectionRefs.current.experience = el;
      }}
    >
      <h2 className='section-header'>Experience</h2>

      {/* experience card starts */}
      <div className='flex flex-col gap-10 mt-10'>
        <ExperienceCard
          role='Founder & Software Developer'
          name='ParkGuard'
          timeline='2026-Present'
          logo={ParkGuardLogo}
          description='I founded and built ParkGuard, a multi-tenant SaaS platform that replaces paper-based parking operations with a digital system that records each vehicle by its licence plate, and calculates the fee automatically, using a smartphone-based approach'
        />
        <ExperienceCard
          role='Backend developer'
          name='FlowStation'
          logo={FlowStationLogo}
          timeline='2026'
          description='Designed and built the REST API for a gas station management system called FlowStation, using Node.js, Express, and TypeScript, covering fuel stock, sales, suppliers, attendants, customers, payments, and daily summaries.'
        />
      </div>
    </motion.section>
  );
};

export default Experience;
