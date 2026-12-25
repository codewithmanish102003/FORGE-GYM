export const MEDIA = {
  heroImage: '/images/hero-gym.jpg',
  trainingFloor: '/images/training-floor.jpg',
  strengthTraining: '/images/strength-training.jpg',
  personalTraining: '/images/personal-training.jpg',
  groupClasses: '/images/group-classes.jpg',
  trainingHero: '/images/training-hero.jpg',
  aboutHero: '/images/about-hero.jpg',
  programsStrength: '/images/programs-strength.jpg',
  programsPersonal: '/images/programs-personal.jpg',
  programsGroup: '/images/programs-group.jpg',
};

export const SITE = {
  brandTop: 'FORGE',
  brandBottom: 'ATHLETIC HOUSE',
  tagline:
    'Built for real strength, lasting energy, and people who show up ready to grow — one focused session at a time.',
  copyright: '© Forge Athletic House',
  footerSignoff: 'Train with intent. Move with confidence.',
  whatsappNumber: '919876543210', // Replace with your gym's WhatsApp number (country code + digits)
  whatsappMessage:
    "Hi Forge Athletic House! I'd love to know more about memberships and trial sessions.",
  location: 'Mon – Sun · 6:00 AM – 10:00 PM',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/', icon: 'home' as const },
  { label: 'Programs', to: '/training', icon: 'dumbbell' as const },
  { label: 'Our House', to: '/about', icon: 'info' as const },
  { label: 'Membership', to: '/membership', icon: 'card' as const },
  { label: 'Join Our Team', to: '/team', icon: 'users' as const },
  { label: 'Book a Visit', to: '/enquiry', icon: 'message' as const },
];

export const FOOTER_LINKS = [
  { label: 'Programs', to: '/training' },
  { label: 'Our House', to: '/about' },
  { label: 'Membership', to: '/membership' },
  { label: 'Join Our Team', to: '/team' },
  { label: 'Book a Visit', to: '/enquiry' },
];

export const HERO_STATS = [
  { value: '12+', label: 'Certified Coaches' },
  { value: '450+', label: 'Active Members' },
  { value: '6AM–10PM', label: 'Daily Floor Access' },
  { value: '3', label: 'Focused Tracks' },
];

export const PROGRAM_TABS = [
  {
    id: 'strength',
    number: '01',
    icon: 'dumbbell' as const,
    tabLabel: 'Strength Floor',
    eyebrow: 'Structured Progression',
    title: 'STRENGTH TRAINING',
    tagline: 'Master compound lifts, build lean power, and track every milestone.',
    description:
      'Calibrated barbells, open power racks, and smart progressive blocks designed so you always know what to lift, why it matters, and how to move safely.',
    image: MEDIA.strengthTraining,
    pageImage: MEDIA.programsStrength,
    schedule: 'Open all day · Coached hours 6–10 AM & 5–9 PM',
    level: 'All experience levels',
    highlights: [
      'Custom 8-week strength blocks updated every cycle',
      'Live technique cues from coaches on the floor',
      'Zero overcrowding with capped peak-hour capacity',
    ],
    cta: 'Start strength training',
    to: '/enquiry',
  },
  {
    id: 'personal',
    number: '02',
    icon: 'heart' as const,
    tabLabel: '1-on-1 Coaching',
    eyebrow: 'Tailored To You',
    title: 'PERSONAL TRAINING',
    tagline: 'Private coaching engineered around your body, goals, and calendar.',
    description:
      'Work directly with a dedicated coach who maps your mobility, strength baselines, nutrition habits, and weekly recovery so progress never stalls.',
    image: MEDIA.personalTraining,
    pageImage: MEDIA.programsPersonal,
    schedule: 'Flexible slots · Morning, midday & evening',
    level: 'Beginner to competitive',
    highlights: [
      'Full movement screen & baseline goal audit on day one',
      'Weekly check-ins, form reviews & habit accountability',
      'Adaptable sessions when travel or work gets busy',
    ],
    cta: 'Book a coach consult',
    to: '/enquiry',
  },
  {
    id: 'group',
    number: '03',
    icon: 'users' as const,
    tabLabel: 'Team Sessions',
    eyebrow: 'Energy & Focus',
    title: 'GROUP CLASSES',
    tagline: 'Small-group conditioning that pushes your pace without losing quality.',
    description:
      'Capped at 12 athletes per room so coaches actually watch your reps. Expect smart warm-ups, serious work capacity, and a room that lifts you up.',
    image: MEDIA.groupClasses,
    pageImage: MEDIA.programsGroup,
    schedule: '6 daily classes · Mon–Sat + Sunday flow',
    level: 'Scalable for every fitness level',
    highlights: [
      'Capped at 12 members for real hands-on coaching',
      'Alternating strength, engine & mobility focus',
      'Supportive crew energy with zero ego or intimidation',
    ],
    cta: 'Try a group session',
    to: '/enquiry',
  },
];

export const HOME_PILLARS = [
  {
    number: '01',
    title: 'BOOK A WALKTHROUGH',
    description:
      'Drop us a quick note or tap WhatsApp. Come see the floor, meet a coach, and get a feel for the room.',
  },
  {
    number: '02',
    title: 'MAP YOUR BASELINE',
    description:
      'We listen to your goals, schedule, and training history — then recommend the clearest track to start.',
  },
  {
    number: '03',
    title: 'BUILD MOMENTUM',
    description:
      'Show up consistently with real guidance, measurable wins, and a routine built to stick for years.',
  },
];

export const MEMBERSHIP_FAQS = [
  {
    question: 'Can I book a trial session before committing?',
    answer:
      'Yes. We encourage every new member to step onto the floor first. Book a quick visit via our enquiry form or WhatsApp and we will line up a guided walkthrough or complimentary trial session.',
  },
  {
    question: 'Do I need to be experienced with barbells?',
    answer:
      'Not at all. Every program scales to your starting point. Our coaches teach clean mechanics from day one so beginners build confidence fast and experienced lifters refine their numbers.',
  },
  {
    question: 'How are membership options structured?',
    answer:
      'We offer flexible monthly tracks for independent floor access, small-group team sessions, and dedicated 1-on-1 coaching. Reach out and we will share transparent pricing tailored to how often you plan to train.',
  },
  {
    question: 'Are peak hours crowded?',
    answer:
      'No. We deliberately cap active membership so you never have to wait in line for a rack, bench, or barbell — even during early morning and after-work hours.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Aarav Mehta',
    initials: 'AM',
    track: 'Strength Training · 9 months',
    quote:
      'First gym where I have never had to wait for a squat rack. The coaching cues are sharp, the room stays calm even at 7 AM, and my numbers have climbed every single cycle.',
    rating: 5,
  },
  {
    name: 'Priya Nair',
    initials: 'PN',
    track: '1-on-1 Coaching · 6 months',
    quote:
      'I walked in nervous about touching a barbell. Within weeks my coach built a routine around my desk job and knee history — I feel stronger and way more energetic now.',
    rating: 5,
  },
  {
    name: 'Rohan Kapoor',
    initials: 'RK',
    track: 'Group Classes · 1 year',
    quote:
      'Capped at 12 makes a massive difference. You get real feedback on every rep, zero ego, and a morning crew that genuinely keeps you showing up on hard days.',
    rating: 5,
  },
];

export const TEAM_PERKS = [
  {
    number: '01',
    title: 'COACH, DON’T SELL',
    description:
      'Your time goes into real programming and coaching on the floor — zero cold calling or pushy sales quotas.',
  },
  {
    number: '02',
    title: 'ROOM TO GROW',
    description:
      'Regular workshops, mentorship from senior strength coaches, and an annual education stipend toward certifications.',
  },
  {
    number: '03',
    title: 'SMALL-GROUP IMPACT',
    description:
      'Capped classes and dedicated 1-on-1 blocks mean you actually know every member and watch real progress unfold.',
  },
];

export const OPEN_ROLES = [
  {
    id: 'strength-coach',
    category: 'Coaching' as const,
    title: 'Strength & Conditioning Coach',
    type: 'Full-time · On-site',
    schedule: 'Morning or Evening Shift',
    perk: 'Fixed Salary + Education Stipend',
    summary:
      'Lead small-group conditioning classes (max 12 athletes), deliver live cues on the open strength floor, and help members follow structured 8-week blocks.',
    requirements: [
      'Recognised strength or personal training certification (CSCS, ACE, NASM, or equivalent)',
      '2+ years coaching compound barbell & kettlebell mechanics',
      'Calm, clear communicator who thrives with beginners and experienced lifters alike',
    ],
  },
  {
    id: 'personal-trainer',
    category: 'Coaching' as const,
    title: '1-on-1 Personal Trainer',
    type: 'Part-time / Full-time',
    schedule: 'Flexible Client Blocks',
    perk: 'High Revenue Share + Active Roster',
    summary:
      'Own a dedicated roster of private coaching clients — conducting movement screens, building progressive plans, and driving long-term habit consistency.',
    requirements: [
      'Strong foundation in assessment, mobility & hypertrophy/strength programming',
      'Genuine empathy, reliability, and high attention to client detail',
      'Existing client experience preferred, but passion for coaching matters most',
    ],
  },
  {
    id: 'community-host',
    category: 'Hospitality' as const,
    title: 'Front Desk & Community Host',
    type: 'Part-time · On-site',
    schedule: '6:00 AM – 11:00 AM or 5:00 PM – 10:00 PM',
    perk: 'Full Free Membership + Growth Path',
    summary:
      'Be the welcoming first impression of Forge Athletic House — greet members, host walkthrough tours, coordinate trial slots, and keep the space immaculate.',
    requirements: [
      'Warm, organized, and genuinely excited about fitness & hospitality',
      'Comfortable managing schedules, WhatsApp enquiries & member check-ins',
      'No coaching certificate required — just great energy and dependability',
    ],
  },
];
