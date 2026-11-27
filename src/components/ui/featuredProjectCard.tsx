import VisitIcon from "@/assets/Images/Icon-visit.svg?react";
import GithubIcon from "@/assets/Images/icon-github.svg?react";

type FeaturedProjectCardProps = {
  title: string;
  subTitle: string;
  content: string;
  imgPreview: string;
  siteLink: string;
  github: string;
  theme: string;
};

const FeaturedProjectCard = ({
  title,
  subTitle,
  content,
  imgPreview,
  siteLink,
  github,
  theme,
}: FeaturedProjectCardProps) => {
  return (
    <div className='lg:p-7 p-5 grid md:grid-cols-2 items-center grid-cols-1 gap-10 rounded-2xl bg-neutral-100'>
      <div
        className={`w-full lg:h-100 rounded-xl overflow-hidden ${theme} max-[60rem]:bg-transparent `}
      >
        <img
          src={imgPreview}
          className='lg:w-full h-full object-contain hover:scale-110 transition-transform duration-200 '
          alt={`${title} preview`}
        />
      </div>

      <div className='flex justify-between flex-col'>
        <div>
          <h3 className='text-2xl lg:text-4xl'>
            <span className='font-neue-montreal-bold text-2xl lg:text-4xl'>
              {title} -{" "}
            </span>
            {subTitle}
          </h3>
          <p className='pt-6 pb-10'>{content}</p>
        </div>

        <div className='flex gap-4 flex-wrap'>
          <a href={siteLink} target='_blank'>
            <button
              aria-label={`visit ${title} site`}
              className='bg-neutral-200 flex visit-btn gap-2 rounded-lg px-8 py-3'
            >
              <p>View Site</p>
              <VisitIcon className='w-6 h-6 transition-transform duration-200' />
            </button>
          </a>
          <a href={github} target='_blank'>
            <button
              aria-label={`visit ${title} site`}
              className='bg-transparent outline -outline-offset-2 flex gap-2 rounded-lg px-8 py-3'
            >
              <p>Github</p>
              <GithubIcon className='w-6 h-6 transition-transform duration-200' />
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProjectCard;
