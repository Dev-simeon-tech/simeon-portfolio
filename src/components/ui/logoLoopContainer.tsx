import LogoLoop from "../../lib/ReactBits/logoLoop";
import { stackIcons } from "../../utils/stackIcons";

const {
  ReactIcon,
  TypeScriptIcon,
  NextIcon,
  HtmlIcon,
  CSSIcon,
  FigmaIcon,
  FirebaseIcon,
  TailwindIcon,
  JavaScriptIcon,
  GitIcon,
  GithubIcon,
  SassIcon,
  SubabaseIcon,
  NodeIcon,
} = stackIcons;

const techLogos = [
  {
    node: <ReactIcon />,
    title: "React",
    href: "https://react.dev",
  },

  {
    node: <TypeScriptIcon />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  {
    node: <NextIcon width={"5rem"} height={"5rem"} />,
    title: "Next.js",
    href: "https://nextjs.org",
  },
  {
    node: <TailwindIcon />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
  },
  {
    node: <HtmlIcon />,
    title: "HTML",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  {
    node: <CSSIcon />,
    title: "CSS",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  {
    node: <JavaScriptIcon />,
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    node: <SassIcon />,
    title: "SASS",
    href: "https://sass-lang.com/",
  },
  {
    node: <FigmaIcon />,
    title: "Figma",
    href: "https://figma.com/",
  },
  {
    node: <GitIcon />,
    title: "Git",
    href: "https://git-scm.com/",
  },
  {
    node: <GithubIcon />,
    title: "Github",
    href: "https://github.com/",
  },
  {
    node: <FirebaseIcon />,
    title: "Firebase",
    href: "https://firebase.google.com",
  },
  {
    node: <SubabaseIcon />,
    title: "Supabase",
    href: "https://supabase.com/",
  },
  {
    node: <NodeIcon />,
    title: "Node.js",
    href: "https://nodejs.org/",
  },
];

const LogoLoopContainer = () => {
  return (
    <div className='absolute top-155 w-full left-0 h-[12.5rem] overflow-hidden'>
      <LogoLoop
        logos={techLogos}
        speed={120}
        direction='left'
        logoHeight={15}
        gap={50}
        pauseOnHover
        scaleOnHover
        fadeOut
        fadeOutColor='#000000'
        ariaLabel='my stack'
        className='[&_ul]:overflow-y-hidden '
      />
    </div>
  );
};

export default LogoLoopContainer;
