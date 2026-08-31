'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import Image from 'next/image';
import {
  siAirbnb,
  siApple,
  siAutodeskrevit,
  siBosch,
  siGoogle,
  siHiltonhotelsandresorts,
  siHouzz,
  siIkea,
  siMarriott,
  siPhilipshue,
  siPinterest,
  siPolestar,
  siSketchup,
  type SimpleIcon,
} from 'simple-icons';

const rooms = [
  {
    id: 'living',
    src: '/images/pryzmid-living.webp',
    label: 'Olive Residence',
    type: 'Living Room',
    veil: 'rgb(27 33 20 / 25%)',
  },
  {
    id: 'dining',
    src: '/images/pryzmid-dining.webp',
    label: 'Stone House',
    type: 'Dining & Lounge',
    veil: 'rgb(26 31 19 / 30%)',
  },
  {
    id: 'courtyard',
    src: '/images/pryzmid-courtyard.webp',
    label: 'Courtyard House',
    type: 'Conversation Room',
    veil: 'rgb(24 30 18 / 32%)',
  },
] as const;

const wordmark = [...'PRYZMID'];
const orbitText = 'PRYZMID • NEXT SPACE • ';

const projects = [
  {
    id: 'olive',
    number: '01',
    title: 'Olive Residence',
    type: 'Residential Interior',
    location: 'Singapore',
    intention: 'A living room shaped around stillness.',
    materials: 'Moss velvet · Dark walnut · Honed limestone',
    altImage: '/images/pryzmid-olive-alt.webp',
    detailImage: '/images/pryzmid-olive-detail.webp',
    alt: 'Olive Residence living room with moss seating and dark walnut joinery',
    detailAlt: 'Olive upholstery, walnut and limestone material composition',
  },
  {
    id: 'stone',
    number: '02',
    title: 'Stone House',
    type: 'Residential Interior',
    location: 'Bukit Timah',
    intention: 'Dining spaces built for long conversations.',
    materials: 'Travertine · Walnut · Olive leather',
    altImage: '/images/pryzmid-stone-alt.webp',
    detailImage: '/images/pryzmid-stone-detail.webp',
    alt: 'Stone House dining room with travertine table and olive banquette',
    detailAlt: 'Travertine, walnut and olive leather material junction',
  },
  {
    id: 'courtyard',
    number: '03',
    title: 'Courtyard House',
    type: 'Residential Interior',
    location: 'Holland Village',
    intention: 'Natural light used as the primary material.',
    materials: 'Mineral plaster · Dark bronze · Charcoal stone',
    altImage: '/images/pryzmid-courtyard-alt.webp',
    detailImage: '/images/pryzmid-courtyard-detail.webp',
    alt: 'Courtyard House sunken conversation room framed by a mature tree',
    detailAlt: 'Mineral plaster, bronze fins and olive leather in courtyard light',
  },
] as const;

const testimonials = [
  {
    id: 'tan',
    number: '01',
    name: 'Elena & Marcus Tan',
    role: 'Homeowners',
    project: 'Olive Residence',
    quote:
      'PRYZMID didn’t decorate our house. They understood how our evenings actually unfold, then gave that rhythm a physical form.',
    image: '/images/pryzmid-review-tan.webp',
    alt: 'Fictional homeowner couple relaxing together in an olive and walnut living room',
    layout: 'wide',
  },
  {
    id: 'rahman',
    number: '02',
    name: 'Nadia Rahman',
    role: 'Homeowner',
    project: 'Stone House',
    quote:
      'Every choice felt deliberate, but never precious. The rooms are calm enough for two people and generous enough for twenty.',
    image: '/images/pryzmid-review-rahman.webp',
    alt: 'Fictional homeowner seated beside a travertine dining table in a walnut interior',
    layout: 'portrait',
  },
  {
    id: 'koh',
    number: '03',
    name: 'Adrian Koh',
    role: 'Homeowner',
    project: 'Courtyard House',
    quote:
      'The biggest change was not visual. We move differently, gather longer, and use spaces we had ignored for years.',
    image: '/images/pryzmid-review-koh.webp',
    alt: 'Fictional homeowner relaxing in a sunken courtyard conversation room',
    layout: 'inverse',
  },
] as const;

const services = [
  {
    id: 'architecture',
    number: '01',
    title: 'Interior Architecture',
    scope: 'Planning · Joinery · Lighting',
    description:
      'Plans are composed around movement, daylight, and the rituals that make a room yours.',
    image: '/images/pryzmid-courtyard-alt.webp',
    alt: 'Courtyard interior demonstrating spatial planning, natural light, and integrated joinery',
  },
  {
    id: 'material',
    number: '02',
    title: 'Material & Furniture Direction',
    scope: 'Sourcing · Bespoke · Styling',
    description:
      'Stone, timber, textiles, and custom pieces are edited into one quiet material language.',
    image: '/images/pryzmid-olive-detail.webp',
    alt: 'Close material study of olive upholstery, dark walnut, and honed limestone',
  },
  {
    id: 'installation',
    number: '03',
    title: 'Final Installation',
    scope: 'Procurement · Site styling · Handover',
    description:
      'Every object is placed, adjusted, and handed over as one completely resolved atmosphere.',
    image: '/images/pryzmid-stone-alt.webp',
    alt: 'Finished dining interior with travertine, walnut, and carefully placed furnishings',
  },
] as const;

const processSteps = [
  {
    id: 'line',
    number: '01',
    title: 'Drawing',
    state: 'First line',
    description: 'Measured plans, movement studies, and the first spatial intention.',
    headline: ['Drawn first.', 'Lived in later.'],
  },
  {
    id: 'becoming',
    number: '02',
    title: 'Becoming',
    state: 'Room resolving',
    description: 'Line, mass, material, and light resolve as one continuous room.',
    headline: ['Material finds form.', 'Atmosphere follows.'],
  },
  {
    id: 'room',
    number: '03',
    title: 'Room',
    state: 'Lived interior',
    description: 'Materials, furniture, and atmosphere resolve into one lived interior.',
    headline: ['The drawing', 'becomes a room.'],
  },
] as const;

const processFrameSources = Array.from(
  { length: 80 },
  (_, index) => `/images/process-frames/frame-${String(index + 1).padStart(3, '0')}.webp`,
);

type Client = {
  name: string;
  category: string;
  icon: SimpleIcon;
  headline: readonly [string, string, string];
  image: string;
  detailImage: string;
  workTitle: string;
  workScope: string;
  location: string;
  year: string;
};

const clients: readonly Client[] = [
  {
    name: 'IKEA',
    category: 'Furniture',
    icon: siIkea,
    headline: ['Homes made human.', 'Ideas made useful.', 'Life made easier.'],
    image: '/images/pryzmid-living.webp',
    detailImage: '/images/pryzmid-olive-detail.webp',
    workTitle: 'Everyday Living Study',
    workScope: 'Living system · Furniture direction',
    location: 'Älmhult / Global',
    year: '2026',
  },
  {
    name: 'Airbnb',
    category: 'Hospitality',
    icon: siAirbnb,
    headline: ['Designed for arrival.', 'Built for belonging.', 'Remembered like home.'],
    image: '/images/pryzmid-courtyard.webp',
    detailImage: '/images/pryzmid-courtyard-detail.webp',
    workTitle: 'Courtyard Guest House',
    workScope: 'Arrival sequence · Shared space',
    location: 'San Francisco / Global',
    year: '2026',
  },
  {
    name: 'Hilton Hotels & Resorts',
    category: 'Hospitality',
    icon: siHiltonhotelsandresorts,
    headline: ['Designed for stays.', 'Built around people.', 'Remembered afterward.'],
    image: '/images/pryzmid-stone-alt.webp',
    detailImage: '/images/pryzmid-stone-detail.webp',
    workTitle: 'Stone House Suite',
    workScope: 'Hospitality interior · Material study',
    location: 'Global',
    year: '2026',
  },
  {
    name: 'Marriott',
    category: 'Hospitality',
    icon: siMarriott,
    headline: ['Arrival with intent.', 'Comfort with character.', 'Service in every detail.'],
    image: '/images/pryzmid-dining.webp',
    detailImage: '/images/pryzmid-stone-detail.webp',
    workTitle: 'Long-Stay Dining Room',
    workScope: 'Hospitality lounge · Dining',
    location: 'Global',
    year: '2026',
  },
  {
    name: 'Houzz',
    category: 'Design Platform',
    icon: siHouzz,
    headline: ['Ideas find form.', 'Rooms find purpose.', 'Homes find their voice.'],
    image: '/images/pryzmid-olive-alt.webp',
    detailImage: '/images/pryzmid-olive-detail.webp',
    workTitle: 'Olive Residence',
    workScope: 'Residential concept · Styling',
    location: 'Palo Alto / Global',
    year: '2026',
  },
  {
    name: 'SketchUp',
    category: 'Spatial Tools',
    icon: siSketchup,
    headline: ['Space before surface.', 'Proportion before polish.', 'Clarity before build.'],
    image: '/images/pryzmid-courtyard-alt.webp',
    detailImage: '/images/pryzmid-process-sketch.webp',
    workTitle: 'Courtyard Spatial Model',
    workScope: 'Massing · Light · Circulation',
    location: 'Boulder / Global',
    year: '2026',
  },
  {
    name: 'Autodesk Revit',
    category: 'Spatial Tools',
    icon: siAutodeskrevit,
    headline: ['Systems become space.', 'Details become certain.', 'Building becomes home.'],
    image: '/images/pryzmid-stone-detail.webp',
    detailImage: '/images/pryzmid-process-plaster.webp',
    workTitle: 'Stone House Documentation',
    workScope: 'Joinery · Coordination · Build',
    location: 'San Francisco / Global',
    year: '2026',
  },
  {
    name: 'Philips Hue',
    category: 'Lighting',
    icon: siPhilipshue,
    headline: ['Light sets rhythm.', 'Color shapes mood.', 'Evenings come alive.'],
    image: '/images/pryzmid-olive-detail.webp',
    detailImage: '/images/pryzmid-living.webp',
    workTitle: 'Evening Light Study',
    workScope: 'Ambient lighting · Scene design',
    location: 'Eindhoven / Global',
    year: '2026',
  },
  {
    name: 'Bosch',
    category: 'Home Systems',
    icon: siBosch,
    headline: ['Performance made quiet.', 'Technology made natural.', 'Living made simple.'],
    image: '/images/pryzmid-stone-alt.webp',
    detailImage: '/images/pryzmid-stone-detail.webp',
    workTitle: 'Integrated Kitchen Study',
    workScope: 'Appliance planning · Joinery',
    location: 'Gerlingen / Global',
    year: '2026',
  },
  {
    name: 'Polestar',
    category: 'Mobility',
    icon: siPolestar,
    headline: ['Form moves forward.', 'Material meets motion.', 'Precision feels calm.'],
    image: '/images/pryzmid-courtyard-detail.webp',
    detailImage: '/images/pryzmid-courtyard-alt.webp',
    workTitle: 'Material Lounge',
    workScope: 'Brand space · Material language',
    location: 'Gothenburg / Global',
    year: '2026',
  },
  {
    name: 'Apple',
    category: 'Technology',
    icon: siApple,
    headline: ['Less, but considered.', 'Technology made tactile.', 'Detail without noise.'],
    image: '/images/pryzmid-living.webp',
    detailImage: '/images/pryzmid-olive-detail.webp',
    workTitle: 'Quiet Technology Room',
    workScope: 'Integrated media · Object placement',
    location: 'Cupertino / Global',
    year: '2026',
  },
  {
    name: 'Pinterest',
    category: 'Visual Culture',
    icon: siPinterest,
    headline: ['Imagination collected.', 'References refined.', 'Atmospheres realized.'],
    image: '/images/pryzmid-olive-alt.webp',
    detailImage: '/images/pryzmid-process-final.webp',
    workTitle: 'Reference to Residence',
    workScope: 'Visual research · Interior direction',
    location: 'San Francisco / Global',
    year: '2026',
  },
];

const wrapClientIndex = (index: number) =>
  ((index % clients.length) + clients.length) % clients.length;

const getClientDistance = (index: number, activeIndex: number) => {
  const half = clients.length / 2;
  return ((index - activeIndex + half + clients.length) % clients.length) - half;
};

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      {[0, 45, 90, 135].map((angle) => (
        <span
          className="logo-mark__line"
          style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
          key={angle}
        />
      ))}
      <span className="logo-mark__core" />
    </span>
  );
}

function ClientLogoLockup({ client }: { client: Client }) {
  return (
    <>
      <span className="clients-logo__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <path d={client.icon.path} />
        </svg>
      </span>
      <span className="clients-logo__copy">
        <span className="clients-band__name">{client.name}</span>
        <span className="clients-band__category">{client.category}</span>
      </span>
    </>
  );
}

export default function Home() {
  const [activeRoom, setActiveRoom] = useState(0);
  const [previousRoom, setPreviousRoom] = useState<number | null>(null);
  const [heroAutoplayPaused, setHeroAutoplayPaused] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [activeProject, setActiveProject] = useState(0);
  const [activeClient, setActiveClient] = useState(2);
  const [previousClient, setPreviousClient] = useState<number | null>(null);
  const [previewClient, setPreviewClient] = useState<number | null>(null);
  const [clientDragUnits, setClientDragUnits] = useState(0);
  const [clientDragging, setClientDragging] = useState(false);
  const [clientsEngaged, setClientsEngaged] = useState(false);
  const [clientsFocused, setClientsFocused] = useState(false);
  const [clientSpacing, setClientSpacing] = useState(258);
  const [activeService, setActiveService] = useState(0);
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [processFramesFailed, setProcessFramesFailed] = useState(false);
  const [clientsPaused, setClientsPaused] = useState(false);
  const [clientsInView, setClientsInView] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const projectsRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const clientsRef = useRef<HTMLElement>(null);
  const clientSurfaceRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const processCanvasRef = useRef<HTMLCanvasElement>(null);
  const contactDialogRef = useRef<HTMLDialogElement>(null);
  const contactFirstFieldRef = useRef<HTMLInputElement>(null);
  const contactTriggerRef = useRef<HTMLElement | null>(null);
  const activeProjectRef = useRef(0);
  const activeProcessStepRef = useRef(0);
  const clientTransitionTimerRef = useRef(0);
  const clientPointerRef = useRef({
    pointerId: -1,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    units: 0,
    didDrag: false,
  });

  const room = rooms[activeRoom];
  const nextRoom = (activeRoom + 1) % rooms.length;

  const showNextRoom = () => {
    setPreviousRoom(activeRoom);
    setActiveRoom(nextRoom);
  };

  const preloadNextRoom = () => {
    const image = new window.Image();
    image.src = rooms[nextRoom].src;
  };

  const openContact = () => {
    contactTriggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setContactOpen(true);
  };

  const closeContact = () => setContactOpen(false);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? 'Not specified').trim();
    const subject = `Project enquiry — ${value('name')}`;
    const body = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      `Project location: ${value('location')}`,
      `Space: ${value('space')}`,
      `Timing: ${value('timeline')}`,
      '',
      'What should this room become?',
      value('vision'),
    ].join('\n');

    window.location.href = `mailto:hello@pryzmid.studio?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    closeContact();
  };

  useEffect(() => {
    if (!contactOpen) {
      return;
    }

    const dialog = contactDialogRef.current;

    if (!dialog) {
      return;
    }

    const trigger = contactTriggerRef.current;
    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => contactFirstFieldRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }

      trigger?.focus();
    };
  }, [contactOpen]);

  const selectClient = useCallback(
    (index: number) => {
      const nextIndex = wrapClientIndex(index);

      if (nextIndex === activeClient) {
        return;
      }

      window.clearTimeout(clientTransitionTimerRef.current);
      setPreviousClient(activeClient);
      setActiveClient(nextIndex);
      setPreviewClient(null);
      clientTransitionTimerRef.current = window.setTimeout(
        () => setPreviousClient(null),
        1250,
      );
    },
    [activeClient],
  );

  useEffect(() => {
    const section = heroRef.current;

    if (!section || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = heroRef.current;

    if (!section) {
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let isEnabled = false;

    const renderHeroExit = () => {
      frame = 0;

      if (!isEnabled) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height * 0.6);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      section.style.setProperty('--hero-exit', progress.toFixed(4));
    };

    const requestHeroExitRender = () => {
      if (!frame && isEnabled) {
        frame = window.requestAnimationFrame(renderHeroExit);
      }
    };

    const syncHeroExitMode = () => {
      isEnabled = !reducedMotionQuery.matches;

      if (isEnabled) {
        requestHeroExitRender();
      } else {
        window.cancelAnimationFrame(frame);
        frame = 0;
        section.style.removeProperty('--hero-exit');
      }
    };

    syncHeroExitMode();
    window.addEventListener('scroll', requestHeroExitRender, { passive: true });
    window.addEventListener('resize', requestHeroExitRender);
    reducedMotionQuery.addEventListener('change', syncHeroExitMode);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestHeroExitRender);
      window.removeEventListener('resize', requestHeroExitRender);
      reducedMotionQuery.removeEventListener('change', syncHeroExitMode);
      section.style.removeProperty('--hero-exit');
    };
  }, []);

  useEffect(() => {
    const syncVisibility = () => setDocumentVisible(!document.hidden);

    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  useEffect(() => {
    let frame = 0;

    const scrollToCurrentHash = () => {
      const targetId = window.location.hash.slice(1);

      if (!targetId) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
        });
      });
    };

    scrollToCurrentHash();
    window.addEventListener('hashchange', scrollToCurrentHash);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', scrollToCurrentHash);
    };
  }, []);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timeout = 0;

    const scheduleAdvance = () => {
      window.clearTimeout(timeout);

      if (
        heroAutoplayPaused ||
        !heroInView ||
        !documentVisible ||
        reducedMotionQuery.matches
      ) {
        return;
      }

      timeout = window.setTimeout(() => {
        setPreviousRoom(activeRoom);
        setActiveRoom(nextRoom);
      }, 6500);
    };

    scheduleAdvance();
    reducedMotionQuery.addEventListener('change', scheduleAdvance);

    return () => {
      window.clearTimeout(timeout);
      reducedMotionQuery.removeEventListener('change', scheduleAdvance);
    };
  }, [activeRoom, nextRoom, heroAutoplayPaused, heroInView, documentVisible]);

  useEffect(() => {
    const section = projectsRef.current;

    if (!section) {
      return;
    }

    const desktopQuery = window.matchMedia('(min-width: 901px)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let isVisible = false;
    let isEnabled = false;

    const renderJourney = () => {
      frame = 0;

      if (!isEnabled || !isVisible) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      const chapterPosition = Math.min(
        projects.length - Number.EPSILON,
        progress * projects.length,
      );
      const nextProject = Math.min(projects.length - 1, Math.floor(chapterPosition));
      const localProgress = chapterPosition - nextProject;

      section.style.setProperty('--journey-progress', progress.toFixed(4));
      section.style.setProperty('--chapter-progress', localProgress.toFixed(4));

      if (activeProjectRef.current !== nextProject) {
        activeProjectRef.current = nextProject;
        setActiveProject(nextProject);
      }
    };

    const requestRender = () => {
      if (!frame && isEnabled && isVisible) {
        frame = window.requestAnimationFrame(renderJourney);
      }
    };

    const syncMode = () => {
      isEnabled = desktopQuery.matches && !reducedMotionQuery.matches;

      if (isEnabled) {
        requestRender();
      } else {
        window.cancelAnimationFrame(frame);
        frame = 0;
        section.style.removeProperty('--journey-progress');
        section.style.removeProperty('--chapter-progress');
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        requestRender();
      },
      { rootMargin: '35% 0px' },
    );

    observer.observe(section);
    syncMode();
    window.addEventListener('scroll', requestRender, { passive: true });
    window.addEventListener('resize', requestRender);
    desktopQuery.addEventListener('change', syncMode);
    reducedMotionQuery.addEventListener('change', syncMode);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestRender);
      window.removeEventListener('resize', requestRender);
      desktopQuery.removeEventListener('change', syncMode);
      reducedMotionQuery.removeEventListener('change', syncMode);
    };
  }, []);

  useEffect(() => {
    const section = clientsRef.current;

    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setClientsInView(entry.isIntersecting),
      { rootMargin: '12% 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncSpacing = () => {
      const isDesktop = window.matchMedia('(min-width: 901px)').matches;
      setClientSpacing(
        isDesktop
          ? Math.max(286, Math.min(346, window.innerWidth * 0.235))
          : Math.max(176, Math.min(220, window.innerWidth * 0.49)),
      );
    };

    syncSpacing();
    window.addEventListener('resize', syncSpacing);
    return () => window.removeEventListener('resize', syncSpacing);
  }, []);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timeout = 0;

    const scheduleAdvance = () => {
      window.clearTimeout(timeout);

      if (
        clientsPaused ||
        !clientsInView ||
        clientsEngaged ||
        clientsFocused ||
        clientDragging ||
        !documentVisible ||
        reducedMotionQuery.matches
      ) {
        return;
      }

      timeout = window.setTimeout(() => selectClient(activeClient + 1), 4100);
    };

    scheduleAdvance();
    reducedMotionQuery.addEventListener('change', scheduleAdvance);

    return () => {
      window.clearTimeout(timeout);
      reducedMotionQuery.removeEventListener('change', scheduleAdvance);
    };
  }, [
    activeClient,
    clientsPaused,
    clientsInView,
    clientsEngaged,
    clientsFocused,
    clientDragging,
    documentVisible,
    selectClient,
  ]);

  useEffect(
    () => () => window.clearTimeout(clientTransitionTimerRef.current),
    [],
  );

  useEffect(() => {
    const section = reviewsRef.current;

    if (!section) {
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reducedMotionQuery.matches || !('IntersectionObserver' in window)) {
      return;
    }

    const entries = Array.from(section.querySelectorAll<HTMLElement>('.review-entry'));
    section.classList.add('is-enhanced');

    const observer = new IntersectionObserver(
      (observations) => {
        observations.forEach((observation) => {
          if (!observation.isIntersecting) {
            return;
          }

          observation.target.classList.add('is-visible');
          observer.unobserve(observation.target);
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    );

    entries.forEach((entry) => observer.observe(entry));

    return () => {
      observer.disconnect();
      section.classList.remove('is-enhanced');
    };
  }, []);

  useEffect(() => {
    const section = servicesRef.current;

    if (!section || !('IntersectionObserver' in window)) {
      return;
    }

    const desktopQuery = window.matchMedia('(min-width: 901px)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | null = null;

    const syncObserver = () => {
      observer?.disconnect();
      observer = null;

      if (!desktopQuery.matches || reducedMotionQuery.matches) {
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          const centeredEntry = entries.find((entry) => entry.isIntersecting);

          if (!centeredEntry) {
            return;
          }

          const index = Number((centeredEntry.target as HTMLElement).dataset.serviceIndex);

          if (Number.isInteger(index)) {
            setActiveService(index);
          }
        },
        { threshold: 0.01, rootMargin: '-43% 0px -43% 0px' },
      );

      section
        .querySelectorAll<HTMLElement>('.service-row')
        .forEach((row) => observer?.observe(row));
    };

    syncObserver();
    desktopQuery.addEventListener('change', syncObserver);
    reducedMotionQuery.addEventListener('change', syncObserver);

    return () => {
      observer?.disconnect();
      desktopQuery.removeEventListener('change', syncObserver);
      reducedMotionQuery.removeEventListener('change', syncObserver);
    };
  }, []);

  useEffect(() => {
    const section = processRef.current;
    const canvas = processCanvasRef.current;
    const runway = section?.querySelector<HTMLElement>('.process-story__runway');
    const context = canvas?.getContext('2d');

    if (!section || !canvas || !runway || !context) {
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const frameImages = new Array<HTMLImageElement | undefined>(processFrameSources.length);
    const loadedFrames = new Uint8Array(processFrameSources.length);
    let frame = 0;
    let isVisible = false;
    let isEnabled = false;
    let targetFrame = 0;
    let hasRequestedFrames = false;
    let failedFrames = 0;
    let isDestroyed = false;

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';

    const drawClosestFrame = () => {
      let drawableIndex = loadedFrames[targetFrame] ? targetFrame : -1;

      for (let offset = 1; drawableIndex < 0 && offset < processFrameSources.length; offset += 1) {
        const before = targetFrame - offset;
        const after = targetFrame + offset;

        if (before >= 0 && loadedFrames[before]) {
          drawableIndex = before;
        } else if (after < processFrameSources.length && loadedFrames[after]) {
          drawableIndex = after;
        }
      }

      const image = drawableIndex >= 0 ? frameImages[drawableIndex] : undefined;

      if (image) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
      }
    };

    const loadProcessFrames = () => {
      if (hasRequestedFrames) {
        return;
      }

      hasRequestedFrames = true;

      processFrameSources.forEach((source, index) => {
        const image = new window.Image();
        image.decoding = 'async';
        frameImages[index] = image;

        image.onload = () => {
          if (isDestroyed) {
            return;
          }

          loadedFrames[index] = 1;

          if (index === targetFrame || index === 0) {
            requestProcessRender();
          }
        };

        image.onerror = () => {
          failedFrames += 1;

          if (!isDestroyed && failedFrames === processFrameSources.length) {
            setProcessFramesFailed(true);
          }
        };

        image.src = source;
      });
    };

    const renderProcess = () => {
      frame = 0;

      if (!isEnabled || !isVisible) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, runway.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      const nextStep = progress < 0.18 ? 0 : progress < 0.82 ? 1 : 2;

      section.style.setProperty('--process-progress', progress.toFixed(4));
      targetFrame = Math.round(progress * (processFrameSources.length - 1));
      drawClosestFrame();

      if (activeProcessStepRef.current !== nextStep) {
        activeProcessStepRef.current = nextStep;
        setActiveProcessStep(nextStep);
      }
    };

    const requestProcessRender = () => {
      if (!frame && isEnabled && isVisible) {
        frame = window.requestAnimationFrame(renderProcess);
      }
    };

    const syncProcessMode = () => {
      isEnabled = !reducedMotionQuery.matches;
      section.classList.toggle('is-enhanced', isEnabled);

      if (isEnabled) {
        requestProcessRender();
      } else {
        window.cancelAnimationFrame(frame);
        frame = 0;
        section.style.removeProperty('--process-progress');

        if (reducedMotionQuery.matches) {
          activeProcessStepRef.current = processSteps.length - 1;
          setActiveProcessStep(processSteps.length - 1);
        }
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;

        if (isVisible) {
          loadProcessFrames();
        }

        requestProcessRender();
      },
      { rootMargin: '35% 0px' },
    );

    observer.observe(section);
    syncProcessMode();
    window.addEventListener('scroll', requestProcessRender, { passive: true });
    window.addEventListener('resize', requestProcessRender);
    reducedMotionQuery.addEventListener('change', syncProcessMode);

    return () => {
      isDestroyed = true;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestProcessRender);
      window.removeEventListener('resize', requestProcessRender);
      reducedMotionQuery.removeEventListener('change', syncProcessMode);
      frameImages.forEach((image) => {
        if (image) {
          image.onload = null;
          image.onerror = null;
        }
      });
      section.classList.remove('is-enhanced');
    };
  }, []);

  const selectProject = (index: number) => {
    const section = projectsRef.current;
    const isDesktop = window.matchMedia('(min-width: 901px)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!section || !isDesktop || reduceMotion) {
      activeProjectRef.current = index;
      setActiveProject(index);
      return;
    }

    const travel = Math.max(1, section.offsetHeight - window.innerHeight);
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const targetProgress = (index + 0.5) / projects.length;

    window.scrollTo({
      top: sectionTop + travel * targetProgress,
      behavior: 'smooth',
    });
  };

  const selectProcessStep = (index: number) => {
    const section = processRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    activeProcessStepRef.current = index;
    setActiveProcessStep(index);

    if (!section || reduceMotion) {
      return;
    }

    const runway = section.querySelector<HTMLElement>('.process-story__runway');
    const travel = Math.max(1, (runway?.offsetHeight ?? section.offsetHeight) - window.innerHeight);
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const targetProgress = [0.02, 0.5, 0.98][index] ?? 0;

    window.scrollTo({
      top: sectionTop + travel * targetProgress,
      behavior: 'smooth',
    });
  };

  const handleClientPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const finePointer = window.matchMedia(
      '(min-width: 901px) and (hover: hover) and (pointer: fine)',
    ).matches;

    if (event.button !== 0 || !finePointer) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    clientPointerRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: window.performance.now(),
      velocity: 0,
      units: 0,
      didDrag: false,
    };
    setClientDragging(true);
    setPreviewClient(null);
  };

  const handleClientPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pointer = clientPointerRef.current;

    if (pointer.pointerId !== event.pointerId) {
      return;
    }

    event.preventDefault();
    const now = window.performance.now();
    const delta = event.clientX - pointer.startX;
    const units = Math.max(-3.25, Math.min(3.25, delta / clientSpacing));

    pointer.velocity = (event.clientX - pointer.lastX) / Math.max(1, now - pointer.lastTime);
    pointer.lastX = event.clientX;
    pointer.lastTime = now;
    pointer.units = units;
    pointer.didDrag ||= Math.abs(delta) > 5;
    setClientDragUnits(units);

    if (Math.abs(units) > 0.06) {
      setPreviewClient(wrapClientIndex(activeClient + (units < 0 ? 1 : -1)));
    } else {
      setPreviewClient(null);
    }
  };

  const finishClientDrag = (event: ReactPointerEvent<HTMLDivElement>, cancelled = false) => {
    const pointer = clientPointerRef.current;

    if (pointer.pointerId !== event.pointerId) {
      return;
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const projectedUnits = Math.max(
      -3,
      Math.min(3, pointer.units + (pointer.velocity * 220) / clientSpacing),
    );
    let steps = -Math.round(projectedUnits);

    if (!steps && Math.abs(pointer.units) > 0.28) {
      steps = pointer.units < 0 ? 1 : -1;
    }

    setClientDragging(false);
    setClientDragUnits(0);
    setPreviewClient(null);
    pointer.pointerId = -1;

    if (!cancelled && pointer.didDrag && steps) {
      selectClient(activeClient + steps);
    }
  };

  const getClientLogoStyle = (index: number, row: 'top' | 'bottom') => {
    const distance = getClientDistance(index, activeClient);
    const position =
      row === 'top'
        ? distance + clientDragUnits
        : -distance - clientDragUnits + 0.56;
    const distanceFromCenter = Math.abs(position);
    const isActive = index === activeClient;
    const isPreview = index === previewClient;
    const opacity = isActive || isPreview
      ? 1
      : Math.max(0.42, 0.72 - distanceFromCenter * 0.09);
    const scale = isPreview ? 1.04 : isActive ? 1.02 : 1;

    return {
      transform: `translate3d(calc(-50% + ${(position * clientSpacing).toFixed(2)}px), -50%, 0) scale(${scale})`,
      opacity,
      zIndex: Math.max(1, 20 - Math.round(distanceFromCenter)),
    } satisfies CSSProperties;
  };

  const project = projects[activeProject];
  const selectedClient = clients[activeClient];
  const headlinePreview = previewClient === null ? selectedClient : clients[previewClient];
  const dragProgress = Math.min(1, Math.abs(clientDragUnits));

  return (
    <>
    <main>
      <section
        className={`hero${heroAutoplayPaused || !heroInView || !documentVisible ? ' is-autoplay-paused' : ''}`}
        id="home"
        ref={heroRef}
      >
      <div className="hero-media" aria-hidden="true">
        {previousRoom !== null && (
          <Image
            className="hero-media__image is-previous"
            src={rooms[previousRoom].src}
            alt=""
            fill
            sizes="100vw"
            data-room={rooms[previousRoom].id}
          />
        )}
        <Image
          className="hero-media__image is-active"
          src={room.src}
          alt=""
          fill
          sizes="100vw"
          priority={activeRoom === 0}
          data-room={room.id}
          onAnimationEnd={() => setPreviousRoom(null)}
          key={room.src}
        />
      </div>
      <div
        className="hero-scrim"
        style={{ backgroundColor: room.veil }}
        aria-hidden="true"
      />

      <header className="site-header">
        <a className="brand-link" href="#home" aria-label="PRYZMID home">
          <LogoMark />
        </a>

        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#reviews">Reviews</a>
          <a href="#projects">Projects</a>
          <a href="#clients">Clients</a>
        </nav>

        <button
          className="contact-link"
          type="button"
          onClick={openContact}
          aria-haspopup="dialog"
        >
          Contact Us
        </button>
      </header>

      <section className="hero-content" aria-labelledby="pryzmid-title">
        <h1 className="wordmark" id="pryzmid-title" aria-label="PRYZMID">
          {wordmark.map((letter, index) => (
            <span
              className="wordmark__letter"
              aria-hidden="true"
              key={`${letter}-${index}`}
              style={{ '--letter-index': index } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </h1>

        <div className="hero-details">
          <p className="hero-details__type">
            Interior Design Studio
          </p>
          <p className="hero-details__position" id="approach">
            Spaces with soul.
            <br />
            Rooms with resolve.
          </p>
        </div>

        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#reviews">Reviews</a>
          <a href="#projects">Projects</a>
          <a href="#clients">Clients</a>
        </nav>
      </section>

      <div className="room-context" role="status" aria-live="polite" aria-atomic="true">
        <span className="room-context__index">
          {String(activeRoom + 1).padStart(2, '0')} — {String(rooms.length).padStart(2, '0')}
        </span>
        <span className="room-context__copy" key={room.id}>
          <span className="room-context__label">{room.label}</span>
          <span className="room-context__type">{room.type}</span>
        </span>
      </div>

      <button
        className="hero-autoplay-toggle"
        type="button"
        data-paused={heroAutoplayPaused}
        aria-pressed={heroAutoplayPaused}
        aria-label={heroAutoplayPaused ? 'Resume automatic room rotation' : 'Pause automatic room rotation'}
        onClick={() => setHeroAutoplayPaused((paused) => !paused)}
      >
        <span className="hero-autoplay-toggle__icon" aria-hidden="true" />
        {heroAutoplayPaused ? 'Play auto' : 'Pause auto'}
      </button>

      <button
        className="space-dial"
        type="button"
        onClick={showNextRoom}
        onMouseEnter={preloadNextRoom}
        onFocus={preloadNextRoom}
        aria-label={`Show next interior. Current: ${room.label}, ${room.type}`}
      >
        <span className="space-dial__orbit" aria-hidden="true">
          {[...orbitText].map((character, index) => (
            <span
              className="space-dial__character"
              style={{ transform: `rotate(${index * (360 / orbitText.length)}deg) translateY(calc(-1 * var(--dial-radius)))` }}
              key={`${character}-${index}`}
            >
              {character}
            </span>
          ))}
        </span>
        <span className="space-dial__center" aria-hidden="true">
          <span className="space-dial__action">Next</span>
          <span className="space-dial__count">
            {String(activeRoom + 1).padStart(2, '0')}
            <span>/</span>
            {String(rooms.length).padStart(2, '0')}
          </span>
        </span>
      </button>
      </section>

      <section
        className="services-studio"
        id="services"
        ref={servicesRef}
        aria-labelledby="services-heading"
      >
        <header className="services-studio__header">
          <p className="services-studio__eyebrow">Capabilities</p>
          <h2 id="services-heading">
            Built from rhythm.
            <span>Finished in feeling.</span>
          </h2>
          <p className="services-studio__intro">
            From the first measured line to the final object, one studio holds the whole room.
          </p>
        </header>

        <ol className="services-ledger">
          {services.map((service, index) => {
            const isActive = activeService === index;

            return (
              <li
                className={`service-row${isActive ? ' is-active' : ''}`}
                data-service-index={index}
                key={service.id}
              >
                <button
                  className="service-row__control"
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`Preview ${service.title}`}
                  onMouseEnter={() => setActiveService(index)}
                  onFocus={() => setActiveService(index)}
                  onClick={() => setActiveService(index)}
                >
                  <span className="service-row__number" aria-hidden="true">
                    {service.number}
                  </span>
                  <span className="service-row__title">{service.title}</span>
                  <span className="service-row__media">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 27vw"
                    />
                  </span>
                  <span className="service-row__details">
                    <span className="service-row__scope">{service.scope}</span>
                    <span className="service-row__description">{service.description}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <footer className="services-studio__footer">
          <p>Full-service residential interiors · Singapore and beyond</p>
          <a href="#projects">
            <span>See the work</span>
            <i aria-hidden="true" />
          </a>
        </footer>
      </section>

      <section
        className="projects-journey"
        id="projects"
        ref={projectsRef}
        aria-labelledby="projects-heading"
      >
        <h2 className="sr-only" id="projects-heading">
          Selected Projects
        </h2>

        <div className="projects-sticky">
          <div className="projects-stage__media" aria-hidden="true">
            {projects.map((item, index) => (
              <Image
                className={`projects-stage__image${activeProject === index ? ' is-active' : ''}`}
                src={item.altImage}
                alt=""
                fill
                sizes="69vw"
                data-project={item.id}
                key={item.id}
              />
            ))}
            <span className="projects-stage__veil" />
          </div>

          <div className="projects-stage__header" aria-hidden="true">
            <span>Selected Projects</span>
            <span>Three rooms, three intentions</span>
          </div>

          <div className="projects-stage__content" role="status" aria-live="polite" aria-atomic="true">
            <p className="projects-stage__eyebrow">
              <span>{project.number}</span>
              {project.type} · {project.location}
            </p>
            <h3 className="projects-stage__title" aria-label={project.title}>
              {project.title.split(' ').map((part) => (
                <span aria-hidden="true" key={part}>
                  {part}
                </span>
              ))}
            </h3>
            <p className="projects-stage__intention">{project.intention}</p>
            <p className="projects-stage__materials">{project.materials}</p>
          </div>

          <div className="projects-stage__detail" aria-hidden="true">
            {projects.map((item, index) => (
              <Image
                className={`projects-stage__detail-image${activeProject === index ? ' is-active' : ''}`}
                src={item.detailImage}
                alt=""
                fill
                sizes="18vw"
                key={item.detailImage}
              />
            ))}
          </div>

          <nav className="projects-stage__controls" aria-label="Choose a project">
            {projects.map((item, index) => (
              <button
                className={activeProject === index ? 'is-active' : ''}
                type="button"
                onClick={() => selectProject(index)}
                aria-current={activeProject === index ? 'true' : undefined}
                aria-label={`Show ${item.title}`}
                key={item.id}
              >
                <span>{item.number}</span>
                <span>{item.title}</span>
              </button>
            ))}
          </nav>

          <div className="projects-stage__meter" aria-hidden="true">
            <span style={{ width: `${((activeProject + 1) / projects.length) * 100}%` }} />
          </div>
        </div>

        <div className="projects-mobile">
          <header className="projects-mobile__header">
            <p>Selected Projects</p>
            <p>Three rooms, three intentions</p>
          </header>

          {projects.map((item) => (
            <article className="projects-mobile__project" key={item.id}>
              <div className="projects-mobile__main-image">
                <Image src={item.altImage} alt={item.alt} fill sizes="100vw" />
              </div>
              <div className="projects-mobile__detail-image">
                <Image src={item.detailImage} alt={item.detailAlt} fill sizes="58vw" />
              </div>
              <p className="projects-mobile__eyebrow">
                {item.number} · {item.type} · {item.location}
              </p>
              <h3>{item.title}</h3>
              <p className="projects-mobile__intention">{item.intention}</p>
              <p className="projects-mobile__materials">{item.materials}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`clients-field${clientsPaused ? ' is-paused' : ''}${clientDragging ? ' is-dragging' : ''}`}
        id="clients"
        ref={clientsRef}
        aria-labelledby="clients-heading"
      >
        <div className="clients-field__sticky">
          <header className="clients-field__header">
            <h2 id="clients-heading">Selected Clients</h2>
            <div className="clients-field__header-actions">
              <p>Concept roster · No affiliation</p>
              <button
                className="clients-field__pause"
                type="button"
                aria-pressed={clientsPaused}
                onClick={() => setClientsPaused((paused) => !paused)}
              >
                <span className="clients-field__pause-icon" aria-hidden="true" />
                {clientsPaused ? 'Play index' : 'Pause index'}
              </button>
            </div>
          </header>

          <div
            className="clients-field__mechanism"
            ref={clientSurfaceRef}
            onMouseEnter={() => setClientsEngaged(true)}
            onMouseLeave={() => {
              setClientsEngaged(false);
              if (!clientDragging) {
                setPreviewClient(null);
              }
            }}
            onFocusCapture={() => setClientsFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setClientsFocused(false);
                setPreviewClient(null);
              }
            }}
            onPointerDown={handleClientPointerDown}
            onPointerMove={handleClientPointerMove}
            onPointerUp={(event) => finishClientDrag(event)}
            onPointerCancel={(event) => finishClientDrag(event, true)}
          >
            <div className="clients-field__background" aria-hidden="true">
              {previousClient !== null && (
                <Image
                  className="clients-field__background-image is-previous"
                  src={clients[previousClient].image}
                  alt=""
                  fill
                  sizes="100vw"
                  key={`client-previous-${previousClient}`}
                />
              )}
              <Image
                className="clients-field__background-image is-active"
                src={selectedClient.image}
                alt=""
                fill
                sizes="100vw"
                key={`client-active-${activeClient}`}
              />
              <span className="clients-field__background-veil" />
            </div>

            <figure
              className="clients-work"
              aria-label={`${selectedClient.workTitle}, fictional concept work for ${selectedClient.name}`}
              key={`client-work-${activeClient}`}
            >
              <div className="clients-work__main">
                {previousClient !== null && (
                  <Image
                    className="clients-work__image is-previous"
                    src={clients[previousClient].image}
                    alt=""
                    fill
                    sizes="38vw"
                  />
                )}
                <Image
                  className="clients-work__image is-active"
                  src={selectedClient.image}
                  alt={`${selectedClient.workTitle}, fictional PRYZMID concept interior`}
                  fill
                  sizes="38vw"
                />
                <span className="clients-work__tone" aria-hidden="true" />
              </div>

              <div className="clients-work__detail" aria-hidden="true">
                <Image
                  className="clients-work__detail-image"
                  src={selectedClient.detailImage}
                  alt=""
                  fill
                  sizes="12vw"
                />
              </div>

              <figcaption className="clients-work__caption">
                <span>
                  Concept work / {String(activeClient + 1).padStart(2, '0')}
                </span>
                <strong>{selectedClient.workTitle}</strong>
                <span>{selectedClient.workScope}</span>
              </figcaption>
            </figure>

            <div className="clients-rail clients-rail--top" aria-label="Choose a concept client">
              {clients.map((client, index) => {
                const isActive = activeClient === index;
                const isPreview = previewClient === index;

                return (
                  <button
                    className={`clients-logo${isActive ? ' is-active' : ''}${isPreview ? ' is-preview' : ''}`}
                    type="button"
                    style={getClientLogoStyle(index, 'top')}
                    aria-pressed={isActive}
                    aria-label={`${client.name}, ${client.category}`}
                    onMouseEnter={() => {
                      if (!clientDragging) setPreviewClient(index);
                    }}
                    onMouseLeave={() => {
                      if (!clientDragging && previewClient === index) setPreviewClient(null);
                    }}
                    onFocus={() => setPreviewClient(index)}
                    onBlur={() => setPreviewClient(null)}
                    onClick={() => {
                      if (clientPointerRef.current.didDrag) {
                        clientPointerRef.current.didDrag = false;
                        return;
                      }
                      selectClient(index);
                    }}
                    key={`top-${client.name}`}
                  >
                    <ClientLogoLockup client={client} />
                    <span className="clients-logo__active-dot" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className="clients-field__statement" aria-live="polite" aria-atomic="true">
              {clientDragging && previewClient !== null ? (
                <p className="clients-headline clients-headline--drag">
                  {selectedClient.headline.map((line, index) => {
                    const phase = Math.max(
                      0,
                      Math.min(1, (dragProgress - index * 0.07) / (1 - index * 0.07)),
                    );

                    return (
                      <span className="clients-headline__line" key={line}>
                        <span style={{ transform: `translate3d(0, ${phase * -100}%, 0)` }}>
                          {line}
                        </span>
                        <span
                          className="is-next"
                          style={{ transform: `translate3d(0, ${(1 - phase) * 100}%, 0)` }}
                        >
                          {headlinePreview.headline[index]}
                        </span>
                      </span>
                    );
                  })}
                </p>
              ) : (
                <>
                  {previousClient !== null && (
                    <p className="clients-headline is-outgoing" aria-hidden="true">
                      {clients[previousClient].headline.map((line, index) => (
                        <span className="clients-headline__line" key={line}>
                          <span style={{ animationDelay: `${index * 70}ms` }}>{line}</span>
                        </span>
                      ))}
                    </p>
                  )}
                  <p
                    className={`clients-headline${previousClient !== null ? ' is-incoming' : ''}`}
                    key={`headline-${activeClient}`}
                  >
                    {selectedClient.headline.map((line, index) => (
                      <span className="clients-headline__line" key={line}>
                        <span style={{ animationDelay: `${100 + index * 70}ms` }}>{line}</span>
                      </span>
                    ))}
                  </p>
                </>
              )}
            </div>

            <aside
              className="clients-field__selection"
              role="status"
              aria-live="polite"
              aria-atomic="true"
              key={`client-meta-${activeClient}`}
            >
              <span className="clients-field__ordinal" aria-hidden="true">
                {previousClient !== null && (
                  <span className="is-previous">
                    {String(previousClient + 1).padStart(2, '0')}
                  </span>
                )}
                <span className="is-current">
                  {String(activeClient + 1).padStart(2, '0')}
                </span>
              </span>
              <span className="clients-field__meta-copy">
                <span>{selectedClient.category}</span>
                <strong>{selectedClient.name}</strong>
              </span>
              <span className="clients-field__location">
                {selectedClient.location} / {selectedClient.year}
              </span>
            </aside>

            <div className="clients-rail clients-rail--bottom" aria-hidden="true">
              {clients.map((client, index) => (
                <div
                  className={`clients-logo${activeClient === index ? ' is-active' : ''}`}
                  style={getClientLogoStyle(index, 'bottom')}
                  key={`bottom-${client.name}`}
                >
                  <ClientLogoLockup client={client} />
                  <span className="clients-logo__active-dot" />
                </div>
              ))}
            </div>

            <p className="clients-field__drag-cue" aria-hidden="true">
              <span>←</span> Drag <span>→</span>
            </p>
          </div>

          <p className="clients-field__disclaimer">
            Concept project only. Brand marks belong to their respective owners; no affiliation,
            endorsement, or client relationship is implied.
          </p>
        </div>
      </section>

      <section
        className="reviews-field"
        id="reviews"
        ref={reviewsRef}
        aria-labelledby="reviews-heading"
      >
        <header className="reviews-field__header">
          <div className="reviews-field__title">
            <p>Customer Reviews · 03</p>
            <h2 id="reviews-heading">
              What remains
              <span>after handover.</span>
            </h2>
          </div>
          <div className="reviews-field__aside">
            <div
              className="reviews-field__rating"
              role="img"
              aria-label="Concept rating: 4.9 out of 5 from more than 200 Google reviews"
            >
              <svg
                className="reviews-field__google-mark"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d={siGoogle.path} />
              </svg>
              <span className="reviews-field__score" aria-hidden="true">
                <strong>4.9</strong>
                <span className="reviews-field__stars">
                  {Array.from({ length: 5 }, (_, index) => (
                    <i className="reviews-field__star" key={index} />
                  ))}
                </span>
              </span>
              <span className="reviews-field__review-count" aria-hidden="true">
                <strong>200+</strong>
                <span>Google reviews</span>
              </span>
            </div>
            <p className="reviews-field__disclosure">
              Fictional concept testimonials, rating, and portraits created for this mock portfolio.
            </p>
          </div>
        </header>

        <div className="reviews-field__collection">
          {testimonials.map((testimonial) => (
            <article
              className={`review-entry review-entry--${testimonial.layout}`}
              key={testimonial.id}
            >
              <p className="review-entry__index" aria-hidden="true">
                {testimonial.number} / 03
              </p>

              <figure className="review-entry__portrait">
                <div className="review-entry__image">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.alt}
                    fill
                    sizes={testimonial.layout === 'portrait' ? '34vw' : '64vw'}
                  />
                </div>
                <figcaption>{testimonial.project}</figcaption>
              </figure>

              <blockquote>
                <p>“{testimonial.quote}”</p>
                <footer>
                  <cite>{testimonial.name}</cite>
                  <span>
                    {testimonial.role} · {testimonial.project}
                  </span>
                </footer>
              </blockquote>
            </article>
          ))}
        </div>

        <footer className="reviews-field__footer">
          <p>Three households. Three ways of living.</p>
          <a href="#process">See the transformation</a>
        </footer>
      </section>

      <section
        className="process-story"
        id="process"
        ref={processRef}
        aria-labelledby="process-heading"
      >
        <div className="process-story__runway">
          <div className="process-story__sticky">
            <div className="process-story__stage">
              <header className="process-story__masthead">
                <p className="process-story__current" role="status" aria-live="polite" aria-atomic="true">
                  <span>
                    {processSteps[activeProcessStep].number} — {processSteps[activeProcessStep].title}
                  </span>
                  <strong>{processSteps[activeProcessStep].state}</strong>
                </p>
                <p className="process-story__scroll">Scroll to build ↓</p>
              </header>

              <figure
                className={`process-story__figure${processFramesFailed ? ' has-media-failed' : ''}`}
              >
                <Image
                  className="process-story__fallback process-story__fallback--sketch"
                  src="/images/pryzmid-process-video-sketch-v2.png"
                  alt=""
                  fill
                  sizes="(max-width: 900px) 90vw, 86vw"
                  aria-hidden="true"
                />
                <Image
                  className="process-story__fallback process-story__fallback--finish"
                  src="/images/pryzmid-process-video-finish-v2.png"
                  alt=""
                  fill
                  sizes="(max-width: 900px) 90vw, 86vw"
                  aria-hidden="true"
                />
                <canvas
                  className="process-story__canvas"
                  ref={processCanvasRef}
                  width="1280"
                  height="720"
                  aria-hidden="true"
                />
                <figcaption className="sr-only">
                  Scroll through one fixed-camera PRYZMID room as an architectural sketch resolves into a finished olive interior.
                </figcaption>
              </figure>

              <div className="process-story__narrative">
                <h2 id="process-heading" key={`process-heading-${activeProcessStep}`}>
                  {processSteps[activeProcessStep].headline[0]}
                  <span>{processSteps[activeProcessStep].headline[1]}</span>
                </h2>
                <p>Drawing → Becoming → Room</p>
              </div>

              <nav className="process-story__controls" aria-label="Choose a process stage">
                {processSteps.map((step, index) => (
                  <button
                    className={activeProcessStep === index ? 'is-active' : ''}
                    type="button"
                    aria-current={activeProcessStep === index ? 'step' : undefined}
                    aria-label={`${step.number} ${step.title}: ${step.state}`}
                    onClick={() => selectProcessStep(index)}
                    key={step.id}
                  >
                    <span>{step.number}</span>
                    <span>{step.title}</span>
                  </button>
                ))}
              </nav>

              <div className="process-story__progress" aria-hidden="true">
                <span />
              </div>
            </div>
          </div>
        </div>

      </section>
    </main>

    <footer className="site-footer" id="contact" aria-labelledby="footer-heading">
      <div className="site-footer__masthead">
        <a className="site-footer__brand" href="#home" aria-label="PRYZMID, back to top">
          <LogoMark />
          <span>Interior Design Studio</span>
        </a>

        <p>
          Singapore<br />
          Working internationally
        </p>

        <p>
          Selected residential commissions<br />
          Now considering 2026 projects
        </p>
      </div>

      <div className="site-footer__invitation">
        <p className="site-footer__eyebrow">New enquiries</p>
        <h2 id="footer-heading">
          Have a room
          <span>worth resolving?</span>
        </h2>
        <button
          className="site-footer__cta"
          type="button"
          onClick={openContact}
          aria-haspopup="dialog"
        >
          <span>Start a project</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>

      <div className="site-footer__directory">
        <section aria-labelledby="footer-contact-heading">
          <p id="footer-contact-heading">Contact</p>
          <a href="mailto:hello@pryzmid.studio?subject=Project%20inquiry">
            hello@pryzmid.studio
          </a>
        </section>

        <nav aria-label="Footer navigation">
          <p>Navigate</p>
          <div>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#clients">Clients</a>
            <a href="#reviews">Reviews</a>
            <a href="#process">Process</a>
          </div>
        </nav>

        <section aria-labelledby="footer-practice-heading">
          <p id="footer-practice-heading">Practice</p>
          <div>
            <span>Homes with character</span>
            <span>Spaces with memory</span>
            <span>Details that endure</span>
          </div>
        </section>
      </div>

      <div className="site-footer__base">
        <p>© 2026 PRYZMID Studio</p>
        <p>Interiors, objects and atmosphere</p>
        <a href="#home">Back to top ↑</a>
      </div>

      <a className="site-footer__wordmark" href="#home" aria-label="PRYZMID, back to top">
        {wordmark.map((letter, index) => (
          <span aria-hidden="true" key={`footer-${letter}-${index}`}>
            {letter}
          </span>
        ))}
      </a>
    </footer>

    <dialog
      className="contact-modal"
      ref={contactDialogRef}
      aria-labelledby="contact-modal-heading"
      aria-describedby="contact-modal-description"
      onCancel={(event) => {
        event.preventDefault();
        closeContact();
      }}
      onClose={() => setContactOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeContact();
        }
      }}
    >
      <section className="contact-glass" aria-label="Project enquiry">
        <header className="contact-glass__topbar">
          <div className="contact-glass__brand" aria-label="PRYZMID">
            <LogoMark />
            <span>PRYZMID</span>
          </div>
          <p>New commissions / 2026</p>
          <button type="button" onClick={closeContact} aria-label="Close project enquiry">
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="contact-glass__intro">
          <p>Project enquiry</p>
          <h2 id="contact-modal-heading">Let’s shape the room.</h2>
          <p id="contact-modal-description">
            Tell us where you are and what the space needs to become.
          </p>
        </div>

        <form className="contact-glass__form" onSubmit={handleContactSubmit}>
          <div className="contact-glass__two-up">
            <label>
              <span>Name</span>
              <input
                ref={contactFirstFieldRef}
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </label>
            <label>
              <span>Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="name@email.com"
                required
              />
            </label>
          </div>

          <div className="contact-glass__two-up">
            <label>
              <span>Location</span>
              <input
                type="text"
                name="location"
                autoComplete="address-level2"
                placeholder="City / Country"
                required
              />
            </label>
            <label>
              <span>Space</span>
              <select name="space" defaultValue="" required>
                <option value="" disabled>Choose type</option>
                <option value="Entire home">Entire home</option>
                <option value="Living spaces">Living spaces</option>
                <option value="Private rooms">Private rooms</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </div>

          <label>
            <span>Desired start</span>
            <select name="timeline" defaultValue="" required>
              <option value="" disabled>Choose a timeframe</option>
              <option value="Within 3 months">Within 3 months</option>
              <option value="3–6 months">3–6 months</option>
              <option value="6–12 months">6–12 months</option>
              <option value="Still exploring">Still exploring</option>
            </select>
          </label>

          <label>
            <span>The feeling</span>
            <textarea
              name="vision"
              rows={3}
              placeholder="What should this room feel like?"
              required
            />
          </label>

          <footer className="contact-glass__actions">
            <a href="mailto:hello@pryzmid.studio?subject=Project%20inquiry">
              Email directly
            </a>
            <button type="submit">
              <span>Prepare enquiry</span>
              <span aria-hidden="true">↗</span>
            </button>
          </footer>
        </form>
      </section>
    </dialog>
    </>
  );
}
