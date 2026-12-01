import { getMediaForStory } from './media'
import {
  aboutImages,
  mediaBackedProject,
  portfolioOwner,
  sectionOrder,
  sharedLinks,
  sharedMetrics,
  sharedNavigation,
} from './shared'
import type {
  CapabilityStory,
  ExperienceStory,
  PortfolioPage,
  ProjectStory,
} from './types'

const mediaIdsFor = (storyId: string) => getMediaForStory(storyId).map(({ id }) => id)

const softwareExperience = [
  {
    id: 'tek',
    period: 'Sep 2026 - Present',
    title: 'Physical AI & Robotics Software Engineering Intern',
    company: 'TEK Chile',
    summary:
      'Build perception, control, and simulation software across the Dobot robot arms TEK distributes in Chile, including a CR5S roll packing cell, and for a Dobot Rover X1 inspection robot.',
    contribution:
      'Built the cell control app (Raspberry Pi, tablet UI, TCP/IP and Modbus) where one plan drives both the 3D preview and the arm, an Isaac Sim twin of the workcell, YOLO26 roll counting and box-corner vision, and a browser controller and mixed-reality prototype for the rover.',
    outcome:
      'The rover patrols the office on its own, reading status lamps and raising alarms: 18 real runs with no contact, video raised from 5 to about 20 fps, and a 0.48 s emergency stop.',
    technologies: [
      'Python',
      'TypeScript',
      'YOLO26',
      'Isaac Sim',
      'Robot Arms',
      'Modbus',
      'Raspberry Pi',
      'Mixed Reality',
    ],
    mediaIds: mediaIdsFor('tek'),
  },
  {
    id: 'dictuc',
    period: 'Sep 2026 - Present',
    title: 'Multiplatform Full Stack Software Engineer, XR Lab',
    company: 'DICTUC, Pontificia Universidad Católica de Chile',
    summary:
      'Build XR and AR research software with Prof. Leonel Merino: the Unity tool for ANID project 13250116, Enhancing Collaboration in Extended Reality, and Waves AR, an iPhone and iPad app that teaches ocean waves.',
    contribution:
      'Three participants in HTC Vive Focus Vision headsets solve a shared Jenga task while a native headset app (89.5 fps, passthrough, hand and eye tracking) records gaze, motion, and task events; a web panel runs all headsets from a PC or phone. For Waves AR I wrote a Metal FFT ocean that runs over real coastal video at 60 fps on iPhone.',
    outcome:
      'Headset data kept on MindWare BioLab time within a few milliseconds, with no turns lost when Wi-Fi drops, so researchers can study emotion and collaboration in XR. A wireless dev loop cut an AR tweak from about 8 minutes to seconds.',
    technologies: [
      'Unity',
      'OpenXR',
      'Eye Tracking',
      'Physiological Sensing',
      'Swift',
      'ARKit',
      'RealityKit',
      'Metal',
    ],
    mediaIds: mediaIdsFor('dictuc'),
  },
  {
    id: 'sc26',
    period: 'Nov 2026',
    title: 'Early Career Program',
    company: 'SC26 Supercomputing Conference, Chicago',
    summary:
      'Selected for the SC26 Early Career Program at McCormick Place in Chicago, the world’s largest supercomputing conference, run by the IEEE Computer Society and ACM.',
    contribution:
      'Joined the Early Career cohort with a mentor, and attended the Anima Anandkumar keynote on neural operators and the HPC Unites plenary, where Satoshi Matsuoka noted that most AI for science compute still goes to simulation.',
    outcome:
      'Studied a full robot learning pipeline at the Dell Technologies booth, from VR teleoperation to fine tuning NVIDIA GR00T and deploying on Jetson Thor, close to the robot cell work at DICTUC.',
    technologies: ['HPC', 'Supercomputing', 'AI for Science', 'Robot Learning', 'Neural Operators'],
    mediaIds: mediaIdsFor('sc26'),
  },
  {
    id: 'gridworks',
    period: '2026',
    title: 'Lead Engineer, Alerting Platform Migration',
    company: 'GridWorks',
    summary:
      'Led the end-to-end rebuild of an industrial alerting platform with modular services and a safer migration path.',
    contribution:
      'Shaped ingestion, rules, escalation, operator tooling, and rollout controls around operational parity.',
    outcome:
      'A staged modernization that replaced legacy automation while preserving live workflows.',
    technologies: ['Next.js', 'Node.js', 'Railway', 'MQTT', 'PostgreSQL'],
    mediaIds: mediaIdsFor('gridworks'),
  },
  {
    id: 'siggraph',
    period: 'Jul 2026',
    title: 'Student Volunteer',
    company: 'ACM SIGGRAPH 2026, Los Angeles',
    summary:
      'Selected as a Student Volunteer for SIGGRAPH 2026 in Los Angeles, July 19–23, the conference on computer graphics and interactive techniques.',
    contribution:
      'Supported the conference while attending talks from Wētā FX, Industrial Light & Magic, Criterion Games and Meta, an NVIDIA hands-on lab on ray-tracing applications, Papers Fast Forward, Real-Time Live! and the Electronic Theater.',
    outcome:
      'Visited Treyarch in Playa Vista through the volunteer program and talked with its engineers about rendering, engine work, tools for artists and production pipelines.',
    technologies: ['Computer Graphics', 'Ray Tracing', 'Real-Time Rendering', 'VFX', 'XR'],
    mediaIds: mediaIdsFor('siggraph'),
  },
  {
    id: 'dily',
    period: 'Sep 2025 - Sep 2026',
    title: 'Full Stack Developer',
    company: 'Dily',
    summary:
      'Built fintech and lending software end to end with clear domain boundaries and testable product flows.',
    contribution:
      'Worked across TypeScript and Node.js services, Angular delivery, and lending-domain design in a production monorepo.',
    outcome:
      'Product changes landed through DDD and hexagonal boundaries that kept core lending behavior maintainable.',
    technologies: ['TypeScript', 'Node.js', 'Express', 'Angular', 'Nx', 'MySQL', 'PostgreSQL', 'AWS'],
    mediaIds: mediaIdsFor('dily'),
  },
  {
    id: 'flair',
    period: 'Dec 2024 - Jul 2025',
    title: 'Software Engineer',
    company: 'Flair',
    summary:
      'Built production services, enterprise UI, and time-series workflows for commercial-building energy optimization.',
    contribution:
      'Worked across Python services, Vue interfaces, AWS infrastructure, and high-frequency sensor data.',
    outcome:
      'Helped ship platform capabilities tied to measured HVAC efficiency gains of up to 50%.',
    technologies: ['Python', 'Vue.js', 'AWS', 'InfluxDB', 'DynamoDB'],
    mediaIds: mediaIdsFor('flair'),
    link: { label: 'Visit Flair', href: 'https://goflair.cl/', external: true },
  },
  {
    id: 'notreDame',
    period: 'Jan 2024 - Mar 2024',
    title: 'AI Systems Developer',
    company: 'Drone Response, University of Notre Dame',
    summary:
      'Implemented mission-planning logic for autonomous drone coordination in emergency-response research.',
    contribution:
      'Combined routing algorithms, MQTT messaging, and OpenAI-assisted decision support with the project’s Angular and Java systems.',
    outcome:
      'Delivered planning logic in an international NASA- and NSF-backed research environment.',
    technologies: ['Python', 'Algorithms', 'MQTT', 'OpenAI API', 'Angular', 'Java Spring'],
    mediaIds: mediaIdsFor('notreDame'),
    link: { label: 'Visit Drone Response', href: 'https://droneresponse.ai/', external: true },
  },
  {
    id: 'politiktok',
    period: 'Jul 2023 - Jul 2025',
    title: 'Data Science Researcher',
    company: 'Politiktok, Pontificia Universidad Católica de Chile',
    summary:
      'Built large-scale political-content research infrastructure with GPU-backed machine-learning and data workflows.',
    contribution:
      'Turned research questions into repeatable Python, PyTorch, CUDA, NLP, and PostgreSQL processing systems.',
    outcome: 'Processed more than 100,000 records and improved research-pipeline performance by 10x.',
    technologies: ['Python', 'PyTorch', 'CUDA', 'NLP', 'PostgreSQL', 'Data Pipelines'],
    mediaIds: mediaIdsFor('politiktok'),
    link: { label: 'Visit Politiktok', href: 'https://politiktok.cl/', external: true },
  },
  {
    id: 'teaching',
    period: 'Mar 2023 - Present',
    title: 'Advanced Teaching Assistant & Technical Instructor',
    company: 'Pontificia Universidad Católica de Chile & Escuela Militar de Chile',
    summary:
      'Design and teach applied programming while supporting advanced computer-science courses and technical learners.',
    contribution:
      'Teach Python and AI applications and mentor work in operating systems, networks, high-performance computing, and extended reality.',
    outcome:
      'Earned the Advanced Teaching Assistant distinction across more than 14 teaching and mentoring roles.',
    technologies: ['Python', 'Software Testing', 'Operating Systems', 'HPC', 'Technical Communication'],
    mediaIds: mediaIdsFor('teaching'),
  },
  {
    id: 'geoscience',
    period: 'Jan 2023 - Jul 2024',
    title: 'Simulation Engineer',
    company: 'Pontificia Universidad Católica de Chile',
    summary:
      'Developed GPU-accelerated scientific software for tectonic-plate modeling and seismic-risk analysis.',
    contribution:
      'Built Python and CUDA simulation workflows for predictive analysis and large scientific datasets.',
    outcome: 'Optimized parallel algorithms to achieve a 15x performance improvement.',
    technologies: ['Python', 'CUDA', 'Optimization', 'Data Pipelines', 'Simulation'],
    mediaIds: mediaIdsFor('geoscience'),
  },
] satisfies ExperienceStory[]

const softwareProjects = [
  mediaBackedProject({
    id: 'tek-physical-ai',
    slug: 'tek-physical-ai-robotics',
    title: 'Physical AI for a packing cell and an inspection rover',
    eyebrow: 'TEK Chile',
    role: 'Physical AI & Robotics Software Engineering Intern',
    period: 'Sep 2026 - Present',
    status: 'Ongoing',
    summary:
      'Perception, control, and simulation software for the Dobot robot arms TEK distributes in Chile. The main builds are a CR5S roll packing cell and a Dobot Rover X1 that patrols and inspects the office.',
    problem:
      'A packing cell needed an operator-safe way to plan and run grip cycles, and a mobile robot needed to find status panels, read them, and raise alarms without hitting anything.',
    technicalChallenge:
      'Keeping what the operator previews identical to what the arm executes, and running vision and autonomy on a Raspberry Pi with tight memory and latency budgets.',
    contribution:
      'I built the cell control app (Raspberry Pi, tablet UI, TCP/IP and Modbus) where one plan drives both the 3D preview and the arm, an Isaac Sim twin of the workcell, YOLO26 roll counting and box-corner vision, a browser rover controller with server-side safety, and a Quest 3 mixed-reality prototype.',
    outcome:
      'The rover completed 18 real patrol runs with no contact, returning within 3 to 36 cm of its start; video rose from 5 to about 20 fps, Pi latency fell from 125 to about 25 ms, and the emergency stop acts in 0.48 s.',
    technologies: ['Python', 'TypeScript', 'YOLO26', 'Isaac Sim', 'Modbus', 'Raspberry Pi', 'Godot', 'Quest 3'],
    mediaIds: mediaIdsFor('tek'),
  }),
  mediaBackedProject({
    id: 'dictuc-xr-ar-research',
    slug: 'dictuc-xr-ar-research',
    title: 'XR collaboration study and Waves AR',
    eyebrow: 'DICTUC · Pontificia Universidad Católica de Chile',
    role: 'Multiplatform Full Stack Software Engineer, XR Lab',
    period: 'Sep 2026 - Present',
    status: 'Ongoing research',
    summary:
      'A three-headset mixed-reality study tool for ANID project 13250116, and Waves AR, an iPhone and iPad app that teaches ocean waves on the coast.',
    problem:
      'Researchers studying emotion and collaboration need gaze, motion, and task events from three headsets on the same clock as MindWare physiological recordings, with nothing lost mid-session.',
    technicalChallenge:
      'Millisecond clock agreement across four PCs and three headsets on Wi-Fi, and a real-time ocean on a phone that holds 60 fps over real video.',
    contribution:
      'I moved the study app to a native VIVE Focus Vision build (89.5 fps, passthrough, hand and eye tracking), built a web panel that runs every headset from a PC or phone, and wrote the Metal FFT ocean, learning modules, and wireless dev loop for Waves AR.',
    outcome:
      'Headset events land on BioLab time within a few milliseconds with no turns lost on Wi-Fi drops, and an AR tweak went from about 8 minutes of build and install to 4 to 7 seconds.',
    technologies: ['Unity', 'OpenXR', 'Eye Tracking', 'MindWare BioLab', 'Swift', 'ARKit', 'RealityKit', 'Metal'],
    mediaIds: mediaIdsFor('dictuc'),
  }),
  mediaBackedProject({
    id: 'dily-fintech-systems',
    slug: 'dily-fintech-systems',
    title: 'Domain-driven lending systems',
    eyebrow: 'Dily',
    role: 'Full Stack Developer',
    period: 'Sep 2025 - Sep 2026',
    status: 'Completed production role',
    summary: 'End-to-end fintech delivery around maintainable lending-domain boundaries.',
    problem:
      'Fast-moving lending flows need product flexibility without coupling core business rules to delivery details.',
    contribution:
      'I built TypeScript and Node.js services and Angular product flows using DDD and hexagonal architecture.',
    outcome: 'A testable product architecture that supports change across backend and frontend delivery.',
    technologies: ['TypeScript', 'Node.js', 'Angular', 'Nx', 'PostgreSQL', 'DDD'],
    mediaIds: mediaIdsFor('dily'),
  }),
  mediaBackedProject({
    id: 'gridworks-alerting-platform',
    slug: 'gridworks-alerting-platform',
    title: 'Industrial alerting platform migration',
    eyebrow: 'GridWorks',
    role: 'Lead Engineer',
    period: '2026',
    status: 'Completed production migration',
    summary:
      'An industrial alerting migration designed around operational parity, modular services, and safer rollout controls.',
    problem:
      'Legacy alerting workflows needed to move without losing ingestion, rules, escalation, and operator behavior.',
    contribution:
      'I led the rebuild across alert lifecycle, escalation, ingestion logic, and production operator tooling.',
    outcome:
      'A controlled modernization that preserved live workflows while replacing legacy automation.',
    technologies: ['Next.js', 'Node.js', 'Railway', 'MQTT', 'PostgreSQL'],
    mediaIds: mediaIdsFor('gridworks'),
  }),
  mediaBackedProject({
    id: 'notre-dame-drone-response',
    slug: 'notre-dame-drone-response',
    title: 'Autonomous drone mission planning',
    eyebrow: 'Drone Response · University of Notre Dame',
    role: 'AI Systems Developer',
    period: 'Jan 2024 - Mar 2024',
    status: 'Completed research engagement',
    summary:
      'Smart Mission Planner logic for autonomous drone coordination in an emergency-response setting.',
    problem:
      'Emergency-response planning required route and resource-allocation logic under operational constraints.',
    contribution:
      'I implemented optimization, MQTT messaging, and OpenAI-assisted decision support for mission planning.',
    outcome: 'Delivered working planning logic in a NASA- and NSF-backed research environment.',
    technologies: ['Python', 'Algorithms', 'MQTT', 'OpenAI API', 'Angular', 'Java Spring'],
    mediaIds: mediaIdsFor('notreDame'),
    link: { label: 'Visit Drone Response', href: 'https://droneresponse.ai/', external: true },
  }),
  mediaBackedProject({
    id: 'flair-energy-systems',
    slug: 'flair-energy-systems',
    title: 'Commercial-building energy systems',
    eyebrow: 'Flair',
    role: 'Software Engineer',
    period: 'Dec 2024 - Jul 2025',
    status: 'Completed production role',
    summary: 'Production software for building controls, sensor data, and HVAC optimization.',
    problem:
      'Commercial-building operations need reliable controls and time-series visibility across connected devices.',
    contribution:
      'I shipped production services, enterprise UI, and high-frequency sensor-data workflows.',
    outcome: 'Contributed to platform capabilities tied to HVAC energy reductions of up to 50%.',
    technologies: ['Python', 'Vue.js', 'AWS', 'InfluxDB', 'DynamoDB'],
    mediaIds: mediaIdsFor('flair'),
    link: { label: 'Visit Flair', href: 'https://goflair.cl/', external: true },
  }),
  mediaBackedProject({
    id: 'politiktok-research-infrastructure',
    slug: 'politiktok-research-infrastructure',
    title: 'Politiktok research infrastructure',
    eyebrow: 'Pontificia Universidad Católica de Chile',
    role: 'Data Science Researcher',
    period: 'Jul 2023 - Jul 2025',
    status: 'Completed research, published in Springer',
    summary:
      'Research infrastructure for repeatable political-media analysis across large datasets.',
    problem:
      'Funded research needed reliable software to process more than 100,000 records reproducibly.',
    contribution:
      'I built dataset-processing and GPU-backed machine-learning workflows with research-facing tools.',
    outcome: 'Processed 100,000+ records and improved research-pipeline performance by 10x.',
    technologies: ['Python', 'PyTorch', 'CUDA', 'NLP', 'PostgreSQL', 'Data Engineering'],
    mediaIds: mediaIdsFor('politiktok'),
    link: { label: 'Visit Politiktok', href: 'https://politiktok.cl/', external: true },
  }),
  mediaBackedProject({
    id: 'geoscience-simulation',
    slug: 'cuda-geoscience-simulation',
    title: 'CUDA geoscience simulation',
    eyebrow: 'Pontificia Universidad Católica de Chile',
    role: 'Simulation Engineer',
    period: 'Jan 2023 - Jul 2024',
    status: 'Completed research project',
    summary: 'GPU-accelerated scientific software for tectonic-plate modeling.',
    problem:
      'Large scientific datasets and computationally intensive simulations needed efficient parallel processing.',
    contribution:
      'I developed Python and CUDA workflows for predictive analysis, terrain models, and plate geometry.',
    outcome: 'Achieved a 15x performance improvement in the scientific-computing workload.',
    technologies: ['Python', 'CUDA', 'Optimization', 'Data Pipelines', 'Simulation'],
    mediaIds: mediaIdsFor('geoscience'),
  }),
] satisfies ProjectStory[]

const softwareCapabilities = [
  {
    id: 'product-platforms',
    title: 'Product and platform engineering',
    summary: 'Backend, frontend, and domain design for software that must keep changing safely.',
    items: ['TypeScript', 'Python', 'React', 'Node.js', 'Angular', 'Next.js'],
    proofStoryIds: ['dily-fintech-systems', 'gridworks-alerting-platform'],
  },
  {
    id: 'ai-data-research',
    title: 'AI, data, and research infrastructure',
    summary: 'Repeatable data and machine-learning systems that support real research questions.',
    items: ['PyTorch', 'NLP', 'PostgreSQL', 'Data pipelines', 'OpenAI API'],
    proofStoryIds: ['politiktok-research-infrastructure', 'notre-dame-drone-response'],
  },
  {
    id: 'simulation-gpu',
    title: 'Simulation, GPU, and scientific computing',
    summary: 'Parallel computing and spatial models for demanding scientific workloads.',
    items: ['CUDA', 'Optimization', 'Simulation', 'Scientific visualization'],
    proofStoryIds: ['geoscience-simulation'],
  },
  {
    id: 'production-autonomy',
    title: 'Production, autonomy, and connected systems',
    summary: 'Operational software that connects devices, operators, and automated decisions.',
    items: ['DDD', 'Hexagonal Architecture', 'AWS', 'Railway', 'MQTT'],
    proofStoryIds: ['gridworks-alerting-platform', 'notre-dame-drone-response'],
  },
] satisfies CapabilityStory[]

// People and places: the four milestones, SC26, SIGGRAPH and Treyarch, the Dily team, then the rest.
const profileMediaIds = mediaIdsFor('profile')
const aboutMediaIds = [
  ...profileMediaIds.slice(0, 4),
  'sc26-sign',
  'sc26-cohort',
  'siggraph-sign',
  'treyarch-portrait',
  'dily1',
  'treyarch-group',
  ...profileMediaIds.slice(4),
]

// In the order the Software page presents its sections, so the active link follows the scroll.
const softwareNavigationOrder = ['About', 'Work', 'Research', 'Experience', 'Capabilities', 'Contact']

// Research keeps the short #research anchor; the other sections are prefixed.
const softwareNavigation = softwareNavigationOrder.flatMap((label) => {
  if (label === 'Research') return [{ label, href: '#research' }]
  const item = sharedNavigation.find((candidate) => candidate.label === label)
  return item ? [{ ...item, href: `#software-${item.href.slice(1)}` }] : []
})

export const softwarePortfolio = {
  mode: 'software',
  path: '/',
  meta: {
    title: 'José Carter Arriagada — Production Technology, Tools & Simulation',
    socialTitle: 'José Carter — Production Technology, Tools & Simulation',
    description:
      'Software engineer building production tools, simulation systems, workflow automation, real-time 3D applications, and data-intensive platforms.',
    socialDescription:
      'Software engineering across production tooling, simulation, real-time 3D, distributed systems, and scientific visualization.',
    canonical: 'https://josecarter.dev/',
    themeColor: '#f2f0eb',
    socialImage: 'https://josecarter.dev/og-jose-carter.png',
    socialImageAlt:
      "José Carter's portfolio for production technology, tools, simulation, and real-time 3D",
    twitterCard: 'summary_large_image',
  },
  navigation: softwareNavigation,
  sections: sectionOrder,
  hero: {
    name: portfolioOwner.name,
    eyebrow: 'Software Engineering · AI · Data · Autonomy',
    title: 'Building reliable AI, data, and autonomous systems.',
    summary:
      'I build production software across physical AI and robotics, XR, data infrastructure, and scientific computing.',
    location: portfolioOwner.location,
    primaryCta: { label: 'View Work', href: '#software-work' },
    secondaryCta: sharedLinks.cv,
  },
  metrics: sharedMetrics,
  about: {
    heading: 'Engineering across production and research',
    paragraphs: [
      'I am a software engineer based in Santiago, Chile. My work spans physical AI and robotics, XR systems, production backend and frontend systems, GPU-backed research infrastructure, scientific simulation, and autonomous mission planning.',
      'Today I build robotic perception, control, and simulation at TEK Chile, and XR and AR research software at DICTUC. Before that, across Dily, GridWorks, Flair, Notre Dame, Politiktok, and PUC, I worked on fintech, industrial alerting, energy optimization, political-media research, drone coordination, and geoscience simulation.',
      'I am especially interested in applying AI to satellite data, simulation, and aerospace problems.',
    ],
    mediaIds: aboutMediaIds,
    images: aboutImages(aboutMediaIds),
  },
  experience: softwareExperience,
  projects: softwareProjects,
  capabilities: softwareCapabilities,
  contact: {
    heading: 'Let’s build something reliable.',
    body:
      'For software engineering, AI systems, data infrastructure, scientific computing, or autonomous-systems work, email me or find me online.',
    subject: 'Software engineering project',
    links: [sharedLinks.email, sharedLinks.github, sharedLinks.linkedIn],
  },
} satisfies PortfolioPage
