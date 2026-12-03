import { useEffect, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const scrollTimelines = {
  google: { fixStart: 2800, fixEnd: 4800, titleAt: 3, exitAt: 6 },
  'point-of-view': { fixStart: 3000, fixEnd: 6000, titleAt: 0.5, exitAt: 6 },
  experian: { fixStart: 3000, fixEnd: 7000, titleAt: 2.5, exitAt: 7 },
  greenhouse: { fixStart: 5000, fixEnd: 9700, titleAt: 3, exitAt: 8 },
  honeywell: { fixStart: 5500, fixEnd: 7800, titleAt: 1.2, exitAt: 8 },
  fender: { fixStart: 5500, fixEnd: 7800, titleAt: 3, exitAt: 8 },
};

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: 'https://matthewsolis.com/portfolio/' },
  { label: 'About', href: 'https://matthewsolis.com/solis101-2/' },
  { label: 'Journal', href: 'https://matthewsolis.com/the-journal/' },
  { label: 'Music', href: 'https://matthewsolis.com/music-2/' },
];

const stories = [
  {
    id: 'google', className: 'story-google', image: '/assets/google-workspace.png',
    title: 'Currently making digital collaboration intuitive and accessible for all',
    credit: 'At Google', alt: 'Google Workspace product screens arranged against a vivid blue background',
  },
  {
    id: 'point-of-view', className: 'story-statement',
    title: "Balancing business outcomes with delightful user experience, I've solved complex problems that impact people across the world",
  },
  {
    id: 'experian', className: 'story-experian', image: '/assets/fraudnet.jpg',
    title: 'Architected a product to catch cyber criminals', credit: 'At Experian Fraud & Identity',
    alt: 'Experian FraudNet portfolio project visual',
  },
  {
    id: 'greenhouse', className: 'story-greenhouse', image: '/assets/greenhouse-aerospace.png',
    title: 'Launched an aerospace start up from the ground up', credit: 'at Honeywell Greenhouse Ventures',
    alt: 'Aerospace venture product interface and aircraft imagery',
  },
  {
    id: 'honeywell', className: 'story-honeywell', image: '/assets/honeywell-aerospace.png',
    title: 'Helped international airlines manage flight operations', credit: 'At Honeywell Aerospace',
    alt: 'Honeywell aerospace flight operations product visual',
  },
  {
    id: 'fender', className: 'story-fender', image: '/assets/rock-and-roll.jpg',
    title: 'Captured the spirit of rock & roll', credit: 'At Fender Musical Instruments Corporation',
    alt: 'Fender musical instruments portfolio project visual',
  },
  {
    id: 'the-beginning', className: 'story-ending', image: '/assets/end-cap.png',
    title: "that's only the beginning", alt: 'Closing portfolio artwork',
  },
];

function ExternalLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <a href="#home" className="brand" aria-label="Matthew Solis home" onClick={() => setOpen(false)}>
        <img src="/assets/personal-logo.svg" alt="Matthew Solis" />
      </a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav id="site-navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
        {links.map((item) => <a key={item.label} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
      </nav>
    </header>
  );
}

function DownCue({ target }) {
  const navigate = (event) => {
    const destination = document.getElementById(target);
    if (!destination) return;
    event.preventDefault();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      destination.scrollIntoView({ behavior: 'auto' });
      return;
    }
    gsap.to(window, { duration: 1, ease: 'power1.inOut', scrollTo: { y: destination, autoKill: true } });
  };
  return <a className="down-cue" href={`#${target}`} aria-label="Scroll to next section" onClick={navigate}><span /></a>;
}

function Story({ story, index }) {
  const timing = scrollTimelines[story.id];
  return (
    <section id={story.id} className={`story ${story.className}`} data-story={index + 1} data-scroll-timeline={timing ? `${timing.fixStart}-${timing.fixEnd}` : undefined}>
      {story.image && <div className="story-art"><img src={story.image} alt={story.alt} loading={index < 2 ? 'eager' : 'lazy'} /></div>}
      <div className="story-shade" aria-hidden="true" />
      <div className="story-copy">
        <h2>{story.title}</h2>
        {story.credit && <p className="story-credit">{story.credit}</p>}
        {story.id === 'the-beginning' && <a href="https://matthewsolis.com/portfolio/" className="see-work">See all work <span aria-hidden="true">→</span></a>}
      </div>
      {index < stories.length - 1 && <DownCue target={stories[index + 1].id} />}
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-topline"><span>Matthew Solis</span><span>Product Designer</span></div>
      <div className="footer-main">
        <div className="footer-identity">
          <h2>Matthew Solis</h2>
          <p>Multidisciplinary designer with a focus on digital product design</p>
        </div>
        <div className="footer-quote">
          <p>“Somewhere, something incredible is waiting to be known.”</p>
          <span>— Carl Sagan</span>
        </div>
      </div>
      <div className="footer-bottom">
        <ExternalLink href="https://www.linkedin.com/in/solisdesign/">LinkedIn</ExternalLink>
        <a href="mailto:matthew.d.solis@gmail.com">matthew.d.solis@gmail.com</a>
        <ExternalLink href="https://www.instagram.com/soul_ease/">Instagram</ExternalLink>
        <ExternalLink href="https://www.youtube.com/channel/UCb4HSDGKmrzIUYXx-k2k1Pw">YouTube</ExternalLink>
        <span className="copyright">© Matthew Solis</span>
      </div>
    </footer>
  );
}

export default function App() {
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    let removeHoverListeners = () => {};
    const context = gsap.context(() => {
      const intro = document.querySelector('.intro-screen');
      gsap.fromTo(intro.querySelector('.intro-name'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.15, delay: 0.12, ease: 'power3.out' });
      gsap.fromTo(intro.querySelector('.intro-title'), { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.5, delay: 0.32, ease: 'power3.out' });

      Object.entries(scrollTimelines).forEach(([id, config]) => {
        const section = document.getElementById(id);
        if (!section) return;
        const title = section.querySelector('.story-copy h2');
        const credit = section.querySelector('.story-credit');
        const artwork = section.querySelector('.story-art img');
        const shade = section.querySelector('.story-shade');
        const range = config.fixEnd - config.fixStart;
        const scrollDistance = Math.round(window.innerHeight * range / 1000);
        const total = id === 'google' ? 9 : id === 'experian' ? 9 : id === 'greenhouse' ? 11 : 10;
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: `+=${scrollDistance}`,
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.set(title, { autoAlpha: 0, y: id === 'point-of-view' ? 0 : 28, x: id === 'point-of-view' ? 200 : 0 }, 0);
        if (credit) tl.set(credit, { autoAlpha: 0, y: 20 }, 0);
        if (artwork) {
          tl.set(artwork, { scale: id === 'google' ? 1.2 : 1.12, yPercent: 3 }, 0);
          tl.to(artwork, { scale: 1, yPercent: 0, duration: total * 0.78, ease: 'none' }, 0);
        }
        if (shade) tl.fromTo(shade, { opacity: 0.35 }, { opacity: 0.85, duration: total * 0.72, ease: 'none' }, 0);
        tl.to(title, { autoAlpha: 1, y: 0, x: 0, duration: id === 'google' ? 1 : 3, ease: id === 'point-of-view' ? 'power4.out' : 'power2.out' }, config.titleAt);
        if (credit) tl.to(credit, { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' }, config.titleAt + 0.45);
        if (id === 'honeywell') {
          tl.to(title, { xPercent: -100, autoAlpha: 0, duration: 2, ease: 'power2.inOut' }, 5.4);
          tl.to(title, { xPercent: -50, autoAlpha: 0, duration: 1.5 }, 8);
          if (credit) tl.to(credit, { autoAlpha: 0, duration: 0.8 }, 5.4);
        } else {
          tl.to(title, { autoAlpha: 0, y: id === 'point-of-view' ? -10 : -24, duration: 1.25 }, config.exitAt);
          if (credit) tl.to(credit, { autoAlpha: 0, y: -12, duration: 0.8 }, config.exitAt + 0.1);
        }
      });

      const endPanel = document.getElementById('the-beginning');
      const workLink = endPanel?.querySelector('.see-work');
      if (workLink) {
        const art = endPanel.querySelector('.story-art img');
        const title = endPanel.querySelector('.story-copy h2');
        const enter = () => {
          gsap.to(art, { scale: 1.2, filter: 'brightness(1.18)', duration: 1, ease: 'power1.inOut' });
          gsap.to(title, { color: '#fff', duration: 1, ease: 'power1.inOut' });
        };
        const leave = () => {
          gsap.to(art, { scale: 1, filter: 'brightness(1)', duration: 0.5, ease: 'power1.inOut' });
          gsap.to(title, { color: '#fff', duration: 0.5, ease: 'power1.inOut' });
        };
        workLink.addEventListener('mouseenter', enter);
        workLink.addEventListener('mouseleave', leave);
        workLink.addEventListener('focus', enter);
        workLink.addEventListener('blur', leave);
        removeHoverListeners = () => {
          workLink.removeEventListener('mouseenter', enter);
          workLink.removeEventListener('mouseleave', leave);
          workLink.removeEventListener('focus', enter);
          workLink.removeEventListener('blur', leave);
        };
      }

      ScrollTrigger.refresh();
    });
    return () => {
      removeHoverListeners();
      context.revert();
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="intro-screen" id="home">
          <div className="intro-inner">
            <p className="intro-name reveal">Matthew Solis</p>
            <h1 className="intro-title reveal">I’m a multidisciplinary designer with a focus on digital product design.</h1>
          </div>
          <DownCue target="google" />
          <span className="intro-index">01 / 08</span>
        </section>
        {stories.map((story, index) => <Story key={story.id} story={story} index={index} />)}
      </main>
      <Footer />
    </>
  );
}
