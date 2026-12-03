import { useEffect, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const scrollTimelines = {
  'point-of-view': { scrollScreens: 2.8, titleAt: 1.8, exitAt: 7.2 },
  experian: { scrollScreens: 3, titleAt: 1.8, exitAt: 7.2 },
  greenhouse: { scrollScreens: 3.1, titleAt: 1.8, exitAt: 7.2 },
  honeywell: { scrollScreens: 3.2, titleAt: 1.8, exitAt: 7.2 },
  fender: { scrollScreens: 3, titleAt: 1.8, exitAt: 7.2 },
};

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#google' },
  { label: 'Projects', href: '#experian' },
  { label: 'About', href: '#point-of-view' },
  { label: 'Contact', href: '#contact' },
];

const stories = [
  {
    id: 'google', className: 'story-google', image: '/assets/google-workspace.png',
    title: 'Currently simplifying workforce operations and timesheet management for Singapore healthcare (1FSS).',
    titleLines: ['Currently simplifying workforce', 'operations and timesheet management', 'for Singapore healthcare (1FSS).'],
    credit: 'At Google', alt: 'Google Workspace product screens arranged against a vivid blue background',
  },
  {
    id: 'point-of-view', className: 'story-statement',
    title: "Balancing business outcomes with delightful user experience",
  },
  {
    id: 'experian', className: 'story-experian', image: '/assets/ecommerce-startup.webp',
    title: 'Launched an E-commerce startup from the ground up', credit: 'At Experian Fraud & Identity',
    alt: 'Contactless payment terminal and e-commerce order management interface',
  },
  {
    id: 'greenhouse', className: 'story-greenhouse', image: '/assets/greenhouse-aerospace.png',
    title: 'Build and launch a fully functional product for tuition and coaching centres using AI-powered development tools.', credit: 'at Honeywell Greenhouse Ventures',
    alt: 'Aerospace venture product interface and aircraft imagery',
  },
  {
    id: 'honeywell', className: 'story-honeywell', image: '/assets/honeywell-aerospace.png',
    title: 'Helping building Ai design workflow system for companies', credit: 'At Honeywell Aerospace',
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

let activeSectionNavigation;

function getSectionScrollPosition(id) {
  const trigger = ScrollTrigger.getById(`story-${id}`);
  const section = id === 'google' ? document.querySelector('.story-track-google') : document.getElementById(id);
  if (trigger?.isActive) return trigger.start;
  return section ? section.getBoundingClientRect().top + window.scrollY : 0;
}

function scrollToSection(id, event) {
  event?.preventDefault();
  const section = document.getElementById(id);
  if (!section) return;

  activeSectionNavigation?.cancel();
  const hash = `#${id}`;
  if (window.location.hash !== hash) window.history.pushState(null, '', hash);

  const root = document.documentElement;
  const previousScrollBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  const finishImmediately = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (finishImmediately) {
    window.scrollTo(0, getSectionScrollPosition(id));
    root.style.scrollBehavior = previousScrollBehavior;
    return;
  }

  const scroll = { y: window.scrollY };
  let tween;
  let correction;
  let complete = false;
  const cleanup = () => {
    window.removeEventListener('wheel', cancel, true);
    window.removeEventListener('touchstart', cancel, true);
    window.removeEventListener('keydown', cancel, true);
    root.style.scrollBehavior = previousScrollBehavior;
    if (activeSectionNavigation?.cancel === cancel) activeSectionNavigation = null;
  };
  const cancel = () => {
    if (!complete) {
      complete = true;
      tween?.kill();
      correction?.kill();
      cleanup();
    }
  };
  const correctAndFinish = () => {
    ScrollTrigger.update();
    const offset = section.getBoundingClientRect().top;
    if (Math.abs(offset) < 2) {
      complete = true;
      cleanup();
      return;
    }
    correction = gsap.to(scroll, {
      y: scroll.y + offset,
      duration: 0.35,
      ease: 'power1.inOut',
      onUpdate: () => window.scrollTo(0, scroll.y),
      onComplete: () => { complete = true; cleanup(); },
      onInterrupt: cancel,
    });
  };

  activeSectionNavigation = { cancel };
  window.addEventListener('wheel', cancel, { capture: true, passive: true });
  window.addEventListener('touchstart', cancel, { capture: true, passive: true });
  window.addEventListener('keydown', cancel, true);
  tween = gsap.to(scroll, {
    y: getSectionScrollPosition(id),
    duration: Math.min(1.8, Math.max(0.7, Math.abs(getSectionScrollPosition(id) - window.scrollY) / 8500 + 0.65)),
    ease: 'power2.inOut',
    onUpdate: () => window.scrollTo(0, scroll.y),
    onComplete: correctAndFinish,
    onInterrupt: cancel,
  });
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
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav id="site-navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
        {links.map((item) => <a key={item.label} href={item.href} onClick={(event) => { setOpen(false); scrollToSection(item.href.slice(1), event); }}>{item.label}</a>)}
      </nav>
    </header>
  );
}

function DownCue({ target }) {
  return <a className="down-cue" href={`#${target}`} aria-label="Scroll to next section" onClick={(event) => scrollToSection(target, event)}><span /></a>;
}


function StoryHeading({ story }) {
  if (story.titleLines) return <h2>{story.titleLines.map((line, index) => <span className="story-title-line" key={`${line}-${index}`}>{line}</span>)}</h2>;
  if (story.id !== 'point-of-view') return <h2>{story.title}</h2>;
  return (
    <h2 aria-label={story.title}>
      <span className="story-char-layer" aria-hidden="true">
        {story.title.split(/\s+/).map((word, wordIndex) => (
          <span className="story-char-word" key={`${word}-${wordIndex}`}>
            {Array.from(word, (character, charIndex) => (
              <span className="story-char" key={`${character}-${charIndex}`}>{character}</span>
            ))}
          </span>
        ))}
      </span>
    </h2>
  );
}

function Story({ story, index }) {
  const timing = scrollTimelines[story.id];
  const section = (
    <section id={story.id} className={`story ${story.className}`} data-story={index + 1} data-scroll-timeline={timing ? `${timing.scrollScreens} screens` : undefined}>
      {(story.id === 'google' || story.id === 'experian') && <div className="story-background" aria-hidden="true" />}
      {story.image && <div className="story-art"><img src={story.image} alt={story.alt} loading={story.id === 'experian' || index < 2 ? 'eager' : 'lazy'} /></div>}
      {story.id === 'google' && (
        <div className="story-white-layer" aria-hidden="true">
          <span className="story-white-door story-white-door--left" />
          <span className="story-white-door story-white-door--right" />
        </div>
      )}
      {story.id === 'experian' && <div className="story-white-layer" aria-hidden="true" />}
      <div className="story-shade" aria-hidden="true" />
      <div className="story-copy">
        <StoryHeading story={story} />
        {story.credit && <p className="story-credit">{story.credit}</p>}
        {story.id === 'the-beginning' && <a href="#experian" className="see-work" onClick={(event) => scrollToSection('experian', event)}>Explore projects <span aria-hidden="true">→</span></a>}
      </div>
      {index < stories.length - 1 && <DownCue target={stories[index + 1].id} />}
    </section>
  );

  if (story.id === 'google') return <div className="story-track-google" data-story-track="google">{section}</div>;
  return section;
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-topline"><span>Sanu Mondal</span><span>UX/UI Designer</span></div>
      <div className="footer-main">
        <div className="footer-identity">
          <h2>Sanu Mondal</h2>
          <p>I turn complex business workflows into products people use every day.</p>
        </div>
        <div className="footer-quote">
          <p>“Somewhere, something incredible is waiting to be known.”</p>
          <span>— Carl Sagan</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="copyright">© Sanu Mondal</span>
      </div>
    </footer>
  );
}

export default function App() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      let removeHoverListeners = () => {};
      const context = gsap.context(() => {
      const intro = document.querySelector('.intro-screen');
      gsap.fromTo(intro.querySelector('.intro-name'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.15, delay: 0.12, ease: 'power3.out' });
      gsap.fromTo(intro.querySelector('.intro-title'), { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.5, delay: 0.32, ease: 'power3.out' });

      const googleTrack = document.querySelector('.story-track-google');
      const googleSection = document.getElementById('google');
      if (googleTrack && googleSection) {
        const whiteLayer = googleSection.querySelector('.story-white-layer');
        const leftDoor = whiteLayer.querySelector('.story-white-door--left');
        const rightDoor = whiteLayer.querySelector('.story-white-door--right');
        const title = googleSection.querySelector('.story-copy h2');
        const credit = googleSection.querySelector('.story-credit');
        const cue = googleSection.querySelector('.down-cue');
        const opening = gsap.timeline({
          scrollTrigger: {
            id: 'story-google',
            trigger: googleTrack,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });
        opening.set([leftDoor, rightDoor], { xPercent: (index) => index === 0 ? -100 : 100 }, 0);
        opening.set(title, { autoAlpha: 0, y: 22, color: '#fff' }, 0);
        if (credit) opening.set(credit, { autoAlpha: 0, y: 16 }, 0);
        opening.to(title, { autoAlpha: 1, y: 0, duration: 0.15, ease: 'none' }, 0.25);
        if (credit) opening.to(credit, { autoAlpha: 1, y: 0, duration: 0.12, ease: 'none' }, 0.35);
        opening.to([leftDoor, rightDoor], { xPercent: 0, duration: 0.2, ease: 'power2.inOut' }, 0.7);
        opening.to(title, { color: '#D1D5DB', autoAlpha: 0.32, yPercent: -5, duration: 0.2, ease: 'none' }, 0.72);
        opening.to(title, { autoAlpha: 0, yPercent: -12, duration: 0.1, ease: 'none' }, 0.9);
        if (credit) opening.to(credit, { autoAlpha: 0, y: -14, duration: 0.2, ease: 'none' }, 0.7);
        if (cue) opening.to(cue, { autoAlpha: 0, y: 18, duration: 0.15, ease: 'none' }, 0.78);
      }

      Object.entries(scrollTimelines).forEach(([id, config]) => {
        const section = document.getElementById(id);
        if (!section) return;
        if (id === 'experian') {
          const wipe = section.querySelector('.story-white-layer');
          gsap.timeline({
            scrollTrigger: {
              id: `story-${id}`,
              trigger: section,
              start: 'top top',
              end: () => `+=${Math.round(window.innerHeight * (config.scrollScreens - 1))}`,
              pin: true,
              scrub: 0.45,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          }).fromTo(wipe, { yPercent: 0 }, { yPercent: 100, duration: 1, ease: 'none' }, 0);
          return;
        }
        const title = section.querySelector('.story-copy h2');
        const credit = section.querySelector('.story-credit');
        const artwork = section.querySelector('.story-art img');
        const shade = section.querySelector('.story-shade');
        const artFrame = section.querySelector('.story-art');
        const revealTarget = artwork;
        const imageReveal = {
          google: ['circle(55% at 50% 50%)', 'circle(150% at 50% 50%)'],
          greenhouse: ['circle(0% at 50% 100%)', 'circle(150% at 50% 100%)'],
          honeywell: ['inset(0 0 25% 0)', 'inset(0 0 0 0)'],
          fender: ['circle(55% at 50% 50%)', 'circle(150% at 50% 50%)'],
        }[id];
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            id: `story-${id}`,
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * (config.scrollScreens - 1))}`,
            pin: true,
            scrub: 0.45,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        const playhead = { progress: 0 };
        tl.to(playhead, { progress: 1, duration: 10, ease: 'none' }, 0);
        tl.set(title, {
          autoAlpha: id === 'point-of-view' || id === 'greenhouse' ? 1 : 0,
          y: id === 'point-of-view' || id === 'greenhouse' ? 0 : 24,
          x: 0,
          ...(id === 'point-of-view' ? { color: '#9CA3AF' } : {}),
          ...(id === 'greenhouse' ? { color: '#D1D5DB' } : {}),
        }, 0);
        if (credit) tl.set(credit, { autoAlpha: 0, y: 20 }, 0);
        const statementChars = id === 'point-of-view' ? title.querySelectorAll('.story-char') : [];
        if (statementChars.length) tl.set(statementChars, { autoAlpha: 0.35, color: '#9CA3AF' }, 0);
        if (artwork) {
          tl.set(artwork, { scale: id === 'fender' ? 1.18 : 1.12, yPercent: 3 }, 0);
          tl.to(artwork, { scale: 1, yPercent: 0, duration: 2.4, ease: 'none' }, 0);
        }
        if (revealTarget) {
          tl.set(revealTarget, { clipPath: imageReveal?.[0] ?? 'none' }, 0);
          tl.to(revealTarget, { clipPath: imageReveal?.[1] ?? 'none', duration: 2.4, ease: 'none' }, 0);
        }
        if (shade) tl.fromTo(shade, { opacity: 0.3 }, { opacity: 0.72, duration: 2.2, ease: 'none' }, 0);
        if (artwork) tl.to(artwork, { yPercent: -7, duration: 4, ease: 'none' }, 3);
        tl.to(title, { autoAlpha: 1, y: 0, x: 0, ...(id === 'point-of-view' ? { color: '#1d1e20' } : {}), duration: 0.9, ease: 'power2.out' }, config.titleAt);
        if (statementChars.length) tl.to(statementChars, { autoAlpha: 1, color: '#1d1e20', duration: 0.8, ease: 'power3.inOut', stagger: 0.012 }, config.titleAt);
        if (credit) tl.to(credit, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' }, config.titleAt + 0.55);
        tl.to(section, { backgroundColor: '#fff', duration: 1.5, ease: 'none' }, config.exitAt);
        if (artFrame && id === 'fender') {
          tl.to(artFrame, { scaleX: 0, duration: 1.8, ease: 'power2.inOut', transformOrigin: '50% 50%' }, config.exitAt);
        } else if (artFrame) {
          tl.to(artFrame, { autoAlpha: 0, duration: 1.5, ease: 'none' }, config.exitAt);
        }
        tl.to(title, { ...(id === 'point-of-view' ? {} : { autoAlpha: 0.3 }), color: '#D1D5DB', y: -28, duration: 0.8, ease: 'none' }, config.exitAt);
        tl.to(title, { ...(id === 'point-of-view' ? {} : { autoAlpha: 0 }), y: -72, duration: 1.1, ease: 'none' }, 8.9);
        if (statementChars.length) {
          tl.to(statementChars, { autoAlpha: 0.3, color: '#D1D5DB', duration: 0.8, ease: 'none' }, config.exitAt);
          tl.to(statementChars, { autoAlpha: 0, duration: 1.1, ease: 'none' }, 8.9);
        }
        if (credit) tl.to(credit, { autoAlpha: 0, y: -18, duration: 0.8, ease: 'none' }, config.exitAt);
        if (shade) tl.to(shade, { opacity: 0, duration: 1.5, ease: 'none' }, config.exitAt);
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

      const refreshAfterAssets = () => requestAnimationFrame(() => ScrollTrigger.refresh());
      let active = true;
      const refreshWhileActive = () => {
        if (active) refreshAfterAssets();
      };
      const pendingImages = [...document.images].filter((image) => !image.complete);
      pendingImages.forEach((image) => {
        image.addEventListener('load', refreshWhileActive, { once: true });
        image.addEventListener('error', refreshWhileActive, { once: true });
      });
      document.fonts?.ready.then(refreshWhileActive);

      return () => {
        active = false;
        removeHoverListeners();
        pendingImages.forEach((image) => {
          image.removeEventListener('load', refreshWhileActive);
          image.removeEventListener('error', refreshWhileActive);
        });
        context.revert();
      };
    });
    const googleTrack = document.querySelector('.story-track-google');
    const googleBackground = document.querySelector('.story-google .story-background');
    let expansionDelay;
    let expansionTween;
    let resetTween;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scheduleBackgroundExpansion = () => {
      expansionDelay?.kill();
      resetTween?.kill();
      expansionDelay = gsap.delayedCall(2, () => {
        expansionTween = gsap.to(googleBackground, {
          width: '80vw', height: '80svh', duration: 1.6,
          ease: 'power2.in', overwrite: 'auto',
        });
      });
    };
    const backgroundTrigger = googleTrack && googleBackground && !reducedMotion
      ? ScrollTrigger.create({
        id: 'google-background-expansion',
        trigger: googleTrack,
        start: 'top 80%',
        end: 'bottom top',
        onEnter: scheduleBackgroundExpansion,
        onEnterBack: scheduleBackgroundExpansion,
        onLeaveBack: () => {
          expansionDelay?.kill();
          expansionTween?.kill();
          resetTween = gsap.to(googleBackground, {
            width: '60vw', height: '60svh', duration: 0.35,
            ease: 'power1.out', overwrite: 'auto',
          });
        },
      })
      : null;
    return () => {
      backgroundTrigger?.kill();
      expansionDelay?.kill();
      expansionTween?.kill();
      resetTween?.kill();
      media.revert();
    };
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.utils.toArray('.story').forEach((section) => {
          if (section.id === 'experian') return;
          const copy = section.querySelector('.story-copy');
          if (!copy) return;
          gsap.fromTo(copy, { autoAlpha: 0, y: 16 }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          });
        });
      });
      return () => context.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="intro-screen" id="home">
          <div className="intro-inner">
            <p className="intro-name reveal">Sanu Mondal</p>
            <h1 className="intro-title reveal">
              <span className="intro-title-desktop">I turn complex business<br />workflows into products<br />people use every day.</span>
              <span className="intro-title-mobile">I turn complex<br />business workflows<br />into products<br />people use every day.</span>
            </h1>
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
