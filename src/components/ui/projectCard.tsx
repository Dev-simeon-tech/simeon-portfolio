import VisitIcon from "@/assets/Images/Icon-visit.svg?react";
import GithubIcon from "@/assets/Images/icon-github.svg?react";

type ProjectCardProps = {
  title: string;
  subtitle: string;
  imgPreview: string;
  link: string;
  github: string;
};
const ProjectCard = ({
  title,
  subtitle,
  imgPreview,
  link,
  github,
}: ProjectCardProps) => {
  return (
    <div className='bg-neutral-100 flex flex-col md:w-130 px-4 py-5 rounded-3xl gap-8'>
      <div className='rounded-xl overflow-hidden'>
        <img
          className='w-full hover:scale-110 transition-transform duration-200'
          src={imgPreview}
          alt={`${title} preview`}
        />
      </div>
      <div className='flex justify-between gap-4 flex-wrap'>
        <div>
          <h3>{title}</h3>
          <p className='pt-2'>{subtitle}</p>
        </div>
        <div className='flex gap-2 items-center'>
          <a href={link} target='_blank'>
            <button
              aria-label={`visit ${title} site`}
              className='p-2 visit-btn rounded-[50%] bg-neutral-200 '
            >
              <VisitIcon className='w-11 h-11 transition-transform duration-200' />
            </button>
          </a>
          <a href={github} target='_blank'>
            <button aria-label={`visit ${title} github`}>
              <GithubIcon className='w-14 h-14 transition-transform duration-200' />
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
