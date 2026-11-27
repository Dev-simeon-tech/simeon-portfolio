import { useEffect, useRef } from "react";
import { useSectionNav } from "../../hooks/useSectionNav";
import { LazyMotion, domAnimation } from "motion/react";
import Typed from "typed.js";
import { AnimatedContainer } from "../../components/animatedContainer";

const Hero = () => {
  const { sectionRefs } = useSectionNav();
  const textRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(textRef.current, {
      strings: ["Software Developer"],
      typeSpeed: 60,
      startDelay: 800,
      onComplete: (self) => {
        if (self.cursor) {
          self.cursor.style.display = "none";
        }
      },
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <main
        ref={(el) => {
          sectionRefs.current.home = el;
        }}
        id='home'
        className='relative isolate pt-25 flex flex-col min-h-[75vh] gap-4 lg:pt-40'
      >
        <AnimatedContainer>
          <h2 className='text-3xl lg:text-5xl'>Hello 👋,</h2>
        </AnimatedContainer>
        <AnimatedContainer delay={0.4}>
          <h1 className='text-4xl md:text-6xl font-neue-montreal-medium'>
            I’m Simeon, a <br className='lg:hidden' />
            <span className='text-primary-green' ref={textRef}></span>
          </h1>
        </AnimatedContainer>
        <AnimatedContainer delay={0.6}>
          <p className='lg:max-w-[80ch] xl:py-6 text-xl'>
            I design and build complete digital products, from responsive web
            interfaces and robust backend systems to cross-platform mobile apps.
            As a full-stack and mobile developer, I take ideas from first sketch
            to production, with clean code and a focus on real user experience.
          </p>
        </AnimatedContainer>
        <AnimatedContainer delay={0.8}>
          <a href='#projects'>
            <button
              aria-label='See projects'
              className='border-2 hero-btn overflow-hidden  hover:text-neutral-100 transition-colors duration-300 mt-2 border-primary-green hover:border-transparent relative py-3 px-4 w-fit rounded-3xl '
            >
              See Projects
            </button>
          </a>
        </AnimatedContainer>
      </main>
    </LazyMotion>
  );
};

export default Hero;
