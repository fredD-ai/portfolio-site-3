// Every visible string lives here. Placeholders Fred must replace are marked `placeholder`.
//
// Assumptions / placeholders:
//   - site.linkedin is a bare linkedin.com link until Fred supplies his profile URL.
//   - site.formEndpoint is empty: the "Give me one task" form falls back to a prefilled email.
//     Sign up at formspree.io or web3forms.com and paste the endpoint here to receive submissions.
//   - The night log is an example night (the times are illustrative; the systems are real).

export const site = {
  name: 'Fred D.',
  brand: 'fredimate',
  role: 'Automation specialist',
  place: 'Philippines',
  url: 'https://www.fredimate.com',
  title: 'Fred D. | Automations that run while you sleep',
  description:
    'Fred builds and runs the automation behind service businesses and agencies: lead capture, booking, follow-up texts, calendar sync and AI assistants.',
  email: 'fredcheenee19@gmail.com',
  booking: 'https://calendly.com/fredcheenee19/new-meeting',
  notion: 'https://www.notion.so/Explore-My-Skills-1c0a08f522ca80f1bc92c7edc5d6cf4b',
  linkedin: 'https://www.linkedin.com', // placeholder
  formEndpoint: '', // placeholder: a Formspree or Web3Forms endpoint
  manilaOffsetMinutes: 8 * 60, // Manila is UTC+8 all year
};

export const hero = {
  headline: 'I build automations that run while you sleep.',
  sub: 'Lead capture, booking, follow-up texts, calendar sync and AI assistants for service businesses and agencies. Built once, watched every night.',
  primary: 'Give me one task',
  secondary: 'Book a call',
  yourTime: 'your time',
  manila: 'in Manila, where I am',
};

export type Chapter = {
  hour: number; // 24h + (hours past midnight add 24): 19.23 = 7:14 PM, 27.2 = 3:12 AM
  title: string;
  text: string;
  service: string;
  lines: { hour: number; text: string }[];
};

// One example night for one client. The times are made up; the systems are the ones in the case studies.
export const night = {
  heading: 'One night, one client.',
  note: 'An example night. The times are made up, the systems are real and running.',
  chapters: <Chapter[]>[
    {
      hour: 19.233,
      title: 'A lead fills in your form.',
      text: 'The first text goes out in nine seconds, from your own number, in your own words. She replies. The system offers three open slots.',
      service: 'Lead capture and instant reply',
      lines: [
        { hour: 19.233, text: 'New lead received' },
        { hour: 19.236, text: 'Welcome text sent' },
        { hour: 19.35, text: 'Reply received, three slots offered' },
      ],
    },
    {
      hour: 21.033,
      title: 'She picks a time.',
      text: 'Your calendar, your CRM and the confirmation on her phone all say the same thing. Nothing was typed twice.',
      service: 'Booking and two-way calendar sync',
      lines: [
        { hour: 21.033, text: 'Booking made' },
        { hour: 21.034, text: 'Calendar and CRM updated' },
        { hour: 21.05, text: 'Confirmation text sent' },
      ],
    },
    {
      hour: 23.8,
      title: 'A question comes in at midnight.',
      text: 'The assistant answers from your own notes, in your tone. When the question is one only you should answer, it says so and parks it for the morning.',
      service: 'AI assistant with limits',
      lines: [
        { hour: 23.8, text: 'Question answered by the assistant' },
        { hour: 23.817, text: 'Follow-up parked for a human at 8 AM' },
      ],
    },
    {
      hour: 27.2,
      title: 'A calendar connection drops.',
      text: 'The hourly sweep notices, reconnects it, and writes it down. Nobody is woken up, and nothing goes quiet for a week.',
      service: 'Monitoring and repair',
      lines: [
        { hour: 27.2, text: 'Calendar link lost' },
        { hour: 27.21, text: 'Reconnected on the next sweep' },
        { hour: 27.22, text: 'Logged. No alert needed.' },
      ],
    },
    {
      hour: 30.667,
      title: 'Reminders go out for today.',
      text: 'Every appointment gets a nudge with the address and a way to move it. The ones that move are rebooked, not lost.',
      service: 'Reminders and rescheduling',
      lines: [
        { hour: 30.667, text: 'Reminders sent for today' },
        { hour: 30.9, text: 'One reschedule handled' },
      ],
    },
  ],
  morning: {
    hour: 32,
    title: 'You open your laptop.',
    text: 'Everything that happened is in one place, with a time next to it.',
  },
};

export type Project = {
  slug: string;
  figure: string;
  figureLabel: string;
  title: string;
  client: string;
  problem: string;
  built: string;
  result: string;
  tools: string[];
  seed: number;
  /** what Fred did, where others built part of the system */
  role?: string;
  /** an example night of this system running, shown in the case sheet */
  night: { time: string; text: string }[];
  placeholder?: boolean;
};

export const work = {
  heading: 'Built on nights like these.',
  sub: 'Three systems I built and still run. Client names kept private.',
  more: 'More on Notion',
  projects: <Project[]>[
    {
      slug: 'migration',
      figure: '40+',
      figureLabel: 'client accounts moved',
      title: 'Moved a whole agency off GoHighLevel onto its own dashboard',
      client: 'Marketing agency, 40+ client accounts',
      problem:
        'Every client lived in GoHighLevel: calendars, texts, bookings, chatbots. It was slow, expensive and impossible to watch across 40 accounts at once.',
      built:
        'A migration path that flips one client at a time: readiness checks, calendar mirroring, a flip script, and a two-day watch after each move so nothing goes quiet.',
      result: 'One client at a time, no missed bookings during the move, and every account visible on one screen.',
      tools: ['Supabase', 'Next.js', 'n8n', 'GoHighLevel API'],
      seed: 2.4,
      role: "The dashboard's core was built by the agency's founder. I built the move onto it, one client at a time, and I run it day to day.",
      night: [
        { time: '10:30 PM', text: 'Readiness check on the next account' },
        { time: '11:10 PM', text: 'Calendars mirrored, no open slot missing' },
        { time: '11:40 PM', text: 'Account flipped, first booking lands on the new side' },
        { time: 'Day 2', text: 'Watch closes, account signed off' },
      ],
    },
    {
      slug: 'calendar-sync',
      figure: '2-way',
      figureLabel: 'calendar sync with an audit trail',
      title: 'Two-way sync between a booking engine and Google Calendar',
      client: 'Custom booking system',
      problem:
        'Clinics book in their own Google Calendar, patients book online, and the two drifted. Double bookings and ghost events followed.',
      built:
        'A sync engine with an audit trail for every event, automatic repair when the two sides disagree, and alerts when a calendar stops answering.',
      result: 'Both calendars agree, moves and cancellations flow both ways, and problems show up before the clinic notices.',
      tools: ['Google Calendar API', 'Supabase', 'TypeScript'],
      seed: 5.1,
      night: [
        { time: '1:48 AM', text: 'Patient moves her appointment online' },
        { time: '1:48 AM', text: "Clinic's Google Calendar updated, audit row written" },
        { time: '4:00 AM', text: 'Drift check across every calendar, nothing to repair' },
      ],
    },
    {
      slug: 'monitoring',
      figure: '24/7',
      figureLabel: 'every account checked',
      title: 'Health monitoring that catches dead automations',
      client: 'Every client account',
      problem: 'An automation can die silently for days. The client only finds out when the leads stop showing up.',
      built:
        'A sweep across every account that checks leads, appointments, texts and webhook runs, then posts only new problems to Slack so nobody tunes it out.',
      result: 'Issues get caught the same day instead of the same week, and the team knows exactly which account is broken.',
      tools: ['n8n', 'Make', 'Slack', 'Supabase'],
      seed: 8.7,
      night: [
        { time: '1:00 AM', text: 'Sweep across every account' },
        { time: '1:02 AM', text: 'One lead form silent since 9 PM' },
        { time: '1:02 AM', text: 'Posted to Slack once, not every hour' },
        { time: '8:05 AM', text: 'Fixed before the clinic opens' },
      ],
    },
  ],
};

export const worth = {
  heading: 'What is the repetitive work costing you?',
  sub: 'Move the sliders. The numbers are yours, the formula is underneath.',
  sliders: {
    people: { label: 'People doing repetitive work', min: 1, max: 20, step: 1, value: 3 },
    hours: { label: 'Hours each one spends per week', min: 1, max: 40, step: 1, value: 6 },
    cost: { label: 'Cost per hour', min: 10, max: 150, step: 5, value: 25, prefix: '$' },
    share: { label: 'Share you could automate', min: 10, max: 90, step: 5, value: 60, suffix: '%' },
  },
  outHours: 'hours a year',
  outNights: 'nights of sleep',
  outValue: 'a year, at your hourly cost',
  note: 'Estimate only: people × hours per week × 52 × the share you picked, × cost per hour. Building and running costs are not in it. We go through those on the call.',
};

export const about = {
  heading: "Hi, I'm Fred.",
  bio: [
    "I'm an automation specialist based in the Philippines. I started by fixing the repetitive work that was eating a small team's week, and found I cared less about saving time than about building systems that keep working when nobody is watching.",
    'Today I run the automation behind a marketing agency with more than 40 client accounts: lead capture, booking, calendar sync, AI chat and monitoring. I also take on projects for other service businesses and agencies that need the same thing, done once and done right.',
  ],
  badgeAlt: "Fred's ID badge: Fred D., Automation Specialist. Drag it around, tap it to flip.",
  how: [
    { title: 'Audit first', text: 'I do not automate a broken process. I fix the process, then automate it.' },
    { title: 'Built to fail safely', text: 'Every workflow logs what it did and tells someone when it cannot finish.' },
    { title: 'Measured in outcomes', text: 'Hours saved, leads answered, bookings kept. Not how clever the build is.' },
  ],
  toolsLabel: 'Tools I work in every day',
  tools: ['n8n', 'Make', 'GoHighLevel', 'Supabase', 'Next.js', 'Telnyx', 'Stripe', 'Google Calendar', 'Slack', 'Claude', 'OpenAI'],
};

export const reviews = {
  heading: 'What clients say',
  items: [
    {
      name: 'Sunny',
      role: 'Marketing Lead, MSP CAMP',
      text: "Fred handled a series of landing page builds for our campaigns. We needed custom layouts for each one, and he turned them around quicker than expected. It's rare to find someone who doesn't need constant revisions on the design details.",
    },
    {
      name: 'Taher',
      role: 'Operations, MSP CAMP',
      text: 'Fred set up our entire backend in GoHighLevel: forms, triggers, and the underlying automation. He actually suggested a different data structure than we planned, which ended up being much cleaner for reporting. Great technical partner.',
    },
  ],
};

export const task = {
  stamp: '8:01 AM',
  heading: 'Give me one task.',
  sub: "Tell me the thing that keeps coming back. I'll reply with a one-page plan for how it could run on its own, usually within two days.",
  name: 'Your name',
  email: 'Your email',
  text: 'What task keeps coming back?',
  textHint: 'For example: chasing leads who went quiet, moving bookings between two calendars, sending the same report every Monday.',
  submit: 'Send me the plan',
  or: 'or',
  call: 'book a 30-minute call',
  sending: 'Sending',
  thanksTitle: (name: string) => `Thank you, ${name || 'there'}.`,
  thanksText: 'Your task is in. I read every one myself and reply within two days.',
  mailtoText: 'Your mail app has the message ready. Hit send and I will reply within two days.',
  error: 'That did not go through. Email me instead:',
};

export const footer = {
  big: 'Good morning.',
  manila: (time: string) => `It's ${time} in Manila. I'm probably awake.`,
  links: [
    { label: 'Email', href: `mailto:${site.email}` },
    { label: 'Book a call', href: site.booking },
    { label: 'Notion portfolio', href: site.notion },
    { label: 'LinkedIn', href: site.linkedin, placeholder: true },
  ],
  small: `${site.name} Automation specialist, ${site.place}.`,
  colophon: 'Set in Cabinet Grotesk and Switzer. Built with React, GSAP and OGL.',
};

export const nav = [
  { id: 'night', label: 'Night' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'task', label: 'Contact' },
];

export const glPalette = ['#0a0d18', '#1b2140', '#ffb547'] as [string, string, string];
