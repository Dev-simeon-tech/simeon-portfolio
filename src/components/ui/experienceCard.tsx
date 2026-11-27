import SpotlightCard from "../../lib/ReactBits/SpotlightCard";

type ExperienceCardProps = {
  role: string;
  logo: string;
  name: string;
  timeline: string;
  description: string;
};

const ExperienceCard = ({
  role,
  logo,
  timeline,
  description,
  name,
}: ExperienceCardProps) => {
  return (
    <SpotlightCard className='bg-neutral-100 rounded-xl divide-y-2 divide-gray-border border-1 lg:w-[50rem] lg:mx-auto py-4 px-6 border-gray-border '>
      <div className='flex lg:justify-between flex-col gap-3 pb-3 lg:flex-row lg:items-center'>
        <div className='flex items-center gap-4'>
          <img className='rounded-sm w-10' src={logo} alt='connote logo' />
          <div>
            <h3 className='text-xl font-neue-montreal-medium'>{role}</h3>
            <p className='text-neutral-gray text-sm'>{name}</p>
          </div>
        </div>
        <div className='py-1.5 px-3 w-fit bg-neutral-200 rounded-sm border-1 border-gray-border'>
          {timeline}
        </div>
      </div>
      <p className='pt-2'>{description}</p>
    </SpotlightCard>
  );
};

export default ExperienceCard;
