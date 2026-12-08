const FIG = 'https://www.figma.com/design/';

// Case studies. `links` entries are [label, url, className?]; `story` entries are [heading, body].
export const PROJECTS = [
  {
    id: 'monopause', mat: '#e9d9cf', name: 'Monopause', kind: 'Personal project · iOS app', year: '2026',
    one: 'A gentle pause between you and the endless feed.', img: 'img/mp-cover.webp',
    links: [['View in Figma', FIG + '1u5l3yvHx51OEvY5FGkgz8/Monopause?node-id=3-4']],
    lede: 'Monopause is an anti-doomscroll app. After 30 minutes on a feed, a short check-in asks how you really are, then sends you to a timed journal if you are bored, or a breathing break if you are overstimulated.',
    meta: [['Role', 'Concept, research, UX/UI, illustration'], ['Timeline', 'Oct 2026 – ongoing'], ['Team', 'Solo'], ['Tools', 'Figma, hand-drawn illustration'], ['Platform', 'iOS first, Android later']],
    visual: 'cover',
    story: [
      ['The problem', <p>Screen-time limits just lock you out, so people dismiss them. I wanted an interruption that asks why you are scrolling and offers something better to do with those minutes.</p>],
      ['What I designed', <ul><li>A check-in quiz triggered after 30 minutes of use, cut from 20 to 10 questions, with a tiebreak for mixed answers</li><li>Two routes: timed journalling for boredom, guided breathing for overstimulation</li><li>Points for journal length and exercise time, a quiz history, and rewards</li><li>A monochrome system in light and dark, with my own hand-drawn illustrations as the main icons</li></ul>],
      ['Decisions', <><p>The app is monochrome on purpose: no notification red, no reward-slot colours and nothing that pulls you back in. The Done button in Journal unlocks only when the timer ends, so the pause actually happens.</p><p>I named it Monopause rather than Monosafe because the pause is the product.</p></>],
    ],
  },
  {
    id: 'bidmaxxer', mat: '#f0cf8f', name: 'BidMaxxer', kind: 'Course project · Web app', year: '2026',
    one: 'Plan your degree. Win your bids.', img: 'img/bm-landing.webp',
    links: [['Visit live site', 'https://bidmaxxer.vercel.app/', 'pri'], ['View in Figma', FIG + 'M4Nlp808sidE3y1sUHzBI7/bidmaxxer?node-id=2-3'], ['View slide deck (Canva)', 'https://canva.link/luec5olfr5kvw84']],
    lede: 'BidMaxxer is a collaborative degree and bidding planner for SMU students: map eight semesters, take a track quiz, test BOSS bids against past medians, and co-bid with friends in shared rooms.',
    meta: [['Role', 'Frontend lead: persona, prototype, full Figma frontend, build, logo'], ['Timeline', 'Aug – Nov 2026, launched after ~7 weeks'], ['Team', '6 (3 frontend, 3 backend)'], ['Tools', 'Figma, Mobbin MCP, Vue.js, Tailwind, Claude Code'], ['Course', 'IS216 Web Application Development II']],
    visual: 'desk', shots: ['img/bm-boss.webp', 'img/bm-quiz.webp'],
    story: [
      ['The pivot', <p>In Week 6, SMU announced its own Course Planner. In Week 8, I led a rescope, which the team vetted: the official tool is single-player and has no track exploration, so we doubled down on collaboration and track exploration.</p>],
      ['What I did', <ul><li>Made the persona and the low-fidelity prototype</li><li>Benchmarked student productivity apps on Mobbin for the rebrand</li><li>Prototyped all 19 screens in Figma and built them in Vue.js and Tailwind using Claude Code</li><li>Helped refine the business rules: prerequisites, plan limits, LOA and exchange terms</li></ul>],
      ['What shipped', <p>We shipped a track quiz that explains its match (“Why Business Analytics?”), a What-If planner, a BOSS bidding timetable with drag-to-swap sections, collab rooms with slot votes, and a Google Calendar export. Faculty reviewed the frontend for clarity and ease of use.</p>],
    ],
  },
  {
    id: 'connectsphere', mat: '#b9d5cf', name: 'ConnectSphere', kind: 'Course project · Web app', year: '2026',
    one: 'Event requests and venue management for five roles.', img: 'img/cs-light.webp',
    links: [['View in Figma', FIG + 'PpSLNWECjmrIWIeKzygaXg/spm-connectsphere-design?node-id=0-1']],
    lede: 'ConnectSphere is an event request and venue management system where organisers, coordinators, venue staff, tech support and attendees each get their own view of the same event.',
    meta: [['Role', 'Product Owner (Scrum), design spec, AI-assisted prototyping'], ['Timeline', 'Aug – Nov 2026'], ['Team', '5 · Scrum with a Scrum Master and 3 developers'], ['Tools', 'Jira, Figma, shadcn/ui'], ['Course', 'IS212 Software Project Management']],
    visual: 'desk', shots: ['img/cs-dark.webp'],
    story: [
      ['Owning the backlog', <p>As Product Owner, I wrote the user stories and acceptance criteria, kept the Jira backlog in order, gathered requirements from customers and developers, and tracked impediments across sprints such as “Review &amp; Venues”.</p>],
      ['Designing the system', <p>I led AI-assisted frontend prototyping on shadcn/ui and wrote the project’s design specification (colour, type, components) so the whole team built to one theme in light and dark modes, on desktop and mobile.</p>],
      ['What it covers', <ul><li>Organiser dashboard and event request form</li><li>Coordinator review queue and event workspace</li><li>Venue search, multi-venue booking, buffers and holds</li><li>Equipment, safety checks, notifications and attendee registration</li></ul>],
    ],
  },
  {
    id: 'coursemate', mat: '#d7cde6', name: 'Coursemate', kind: 'Course project · Web app', year: '2026',
    one: 'Find a study buddy who is free when you are.', img: 'img/cm-dash.webp',
    links: [['View in Figma', FIG + 'nqqREmG2hFxe30w81hKJj5/oop-coursemate-me-fi?node-id=0-1'], ['View slide deck (Canva)', 'https://canva.link/l5cadz1odtcfs3w']],
    lede: 'Coursemate is a study-buddy matcher that ranks classmates by course, availability, study mode and goals, then lets you send requests, form study groups and rate peers.',
    meta: [['Role', 'Frontend: UI design, React build, slide deck and documentation'], ['Timeline', '2026'], ['Team', '7 (2 frontend, 5 backend)'], ['Tools', 'Figma, React, Canva · Java backend'], ['Course', 'IS442 Object-Oriented Programming']],
    visual: 'desk', shots: ['img/cm-matches.webp'],
    story: [
      ['The idea', <p>Study groups usually form by chance. Coursemate matches you on what actually makes a group work: the same module, overlapping free time, and the same goal, whether exam prep or project discussion.</p>],
      ['What I did', <ul><li>Designed the student and admin flows in Figma: onboarding, dashboard, ranked matches, requests, study groups, peer rating and matching configuration</li><li>As one of two frontend developers, built the interface in React against the team’s Java backend</li><li>Designed the full slide deck in Canva and documented the system architecture and business context</li></ul>],
      ['A detail I like', <p>Every match explains itself in one plain line, such as “free the same two evenings you are”, so the score never feels like a black box.</p>],
    ],
  },
  {
    id: 'voltmate', mat: '#e8bdb6', name: 'Voltmate', kind: 'Internship assessment · VolNexus', year: '2026',
    one: 'Teal for doing, yellow for noticing, red for stopping.', img: 'img/vt-spec.webp',
    links: [['Open in Google Drive', 'https://drive.google.com/drive/folders/1HQfCcGbY81jFeWOh4sL_twcetwNbnbnq']],
    lede: 'This was my design assessment for the VolNexus internship: a persona, user flows and a mobile design system for Volterra Driver Intelligence, an EV-charging app for busy drivers in Hanoi who need to find and hold a charger between meetings.',
    meta: [['Role', 'Persona, happy and hard paths, design system, rationale'], ['Timeline', 'Sep 2026'], ['Context', 'Internship assessment, which led to my role at VolNexus'], ['Tools', 'Figma, HTML spec sheet, Phosphor icons'], ['Platform', 'iOS and Android']],
    visual: 'desk', shots: [],
    story: [
      ['Who it is for', <p>Alan is in his 40s, works in upper management and charges his car between client meetings. “Show me one that works for my car, and hold it for me.” I mapped his happy path and a hard path where all five MVP roadblocks hit on the same day.</p>],
      ['Three principles', <ul><li><b>Glanceable:</b> colour always means something, and live figures use a monospaced face so they never jitter</li><li><b>Few taps:</b> reserve from a bottom sheet with one teal action</li><li><b>Never a dead end:</b> every empty, busy or faulty state offers a next step</li></ul>],
      ['Designed to hold up', <p>Every token is live in an interactive spec sheet, in light and dark modes, and checked against WCAG 2.2 AA. The system uses 48-point tap targets, supports 200% text scaling and exports its tokens for React Native and Flutter.</p>],
    ],
  },
  {
    id: 'volnexus', mat: '#c9d3ae', name: 'VolNexus Design System', kind: 'Internship · Design system', year: '2026',
    one: 'An AI-ready design system measured from the live site.', img: 'img/vn-ds.webp',
    links: [],
    lede: 'At VolNexus, I reviewed the website’s UI and UX, then turned what I found into a documented, AI-ready design system for volnexus.vn and the Nexus OS product surfaces.',
    meta: [['Role', 'Product Intern (UI/UX)'], ['Timeline', 'Dec 2026 – now'], ['Team', 'With the CPO'], ['Tools', 'Computed-style audit, tokens.json, HTML'], ['Coverage', '15 foundations · 24 components · 2 themes']],
    visual: 'desk', shots: [],
    story: [
      ['Measured, not guessed', <p>Every value marked “Measured” was read from computed styles on the live site. Anything the site lacks is marked “Proposed” and built only from existing tokens, so people and AI tools can see where real decisions end.</p>],
      ['Made for AI tools', <p>The system uses semantic tokens only, with names that match one-to-one across Figma, CSS and tokens.json. It also has one guardrail: flag missing guidance, and never invent values. It includes a downloadable tokens.json file and generated CSS.</p>],
      ['Accessibility flags', <p>A live contrast audit recalculates in both themes. It showed that white text on the brand teal has a contrast ratio of 3.0:1, which fails AA, and that light-theme input borders are too faint. Each issue comes with a proposed fix.</p>],
    ],
  },
];

// Side work: [name, type, details]
export const SIDE_WORK = [
  ['IDP Ideation Bot', '2026', 'This is a Telegram bot that scrapes stories from The Straits Times by theme and uses Claude to suggest app ideas. I built it for an Interaction Design & Prototyping class, where 80 students across two sections used it, and the instructor adopted it for project proposals.'],
  ['DirectGPT replication', '2026', 'I ran a within-subjects replication of the CHI ’24 DirectGPT study with 12 SMU students, comparing direct manipulation with a chat interface.'],
  ['Café de Paris', 'Coursework', 'This is a booking platform for an art-studio café, built from 14 microservices.'],
  ['Ouhverhaul', 'UX research', 'This project combined UX research with 47 respondents and a heuristic evaluation.'],
  ['BagelMix', 'Product', 'This is a framework for quantifying user pain, developed with Coffee Meets Bagel’s Head of Product.'],
  ['CareerNavigator', 'Hackathon', 'This project won an Honourable Mention at PyCon Singapore.'],
  ['Quality engineering, Accenture', 'Internship', 'I did SAP Fiori and SAP GUI testing, as well as user acceptance testing (UAT), for a government healthcare billing system.'],
];

export const LINKEDIN = 'https://www.linkedin.com/in/vigneshsndarara123/';
export const EMAIL = 'vignesh.s.2024@computing.smu.edu.sg';
