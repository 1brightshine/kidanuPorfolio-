export type ProjectCategory =
  | 'All'
  | 'Aerodynamics & UAVs'
  | 'Space & Propulsion'
  | 'Structures & Modeling';

export type ProjectStage =
  | 'Completed Academic Design'
  | 'Ongoing Research & Development'
  | 'Academic Simulation Study'
  | 'Analytical & Numerical Study'
  | 'Academic Propulsion Investigation'
  | 'Conceptual Design & Prototype';

export interface AerospaceProject {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  stage: ProjectStage;
  tools: string[];
  image: string;
  imageAlt: string;
  summary: string;
  engineeringOverview: string;
  objectives: string[];
  focusAreas: string[];
  methodology: string[];
  deliverables: string[];
  liveUrl?: string;
  liveLabel?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  period: string;
  role: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface LeadershipRole {
  id: string;
  role: string;
  organization: string;
  scope: string;
  description: string;
}

export interface AchievementCategory {
  id: string;
  category: string;
  items: {
    title: string;
    issuerOrContext: string;
    note: string;
  }[];
}

export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  diagramType:
    | 'airfoil'
    | 'cfd'
    | 'sustainable'
    | 'vtol'
    | 'propulsion'
    | 'orbital'
    | 'mdo';
}

export type GalleryCategory =
  | 'All'
  | 'Flight & Aviation'
  | 'Space Science'
  | 'Propulsion & Hardware'
  | 'Innovation & Camps';

export interface GalleryItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  context: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const PERSONAL_PROFILE = {
  name: 'Kidanu Awoke',
  title:
    'Aerospace Engineering Student | Aerodynamics & CFD Enthusiast | UAV Design & Aerospace Research',
  headline: 'Engineering the Future of Flight.',
  heroSupportingText:
    'I am Kidanu Awoke, a final-year Aerospace Engineering student passionate about aircraft design, aerodynamics, computational simulations, and emerging aerospace technologies.',
  institution: 'Bahir Dar University, Ethiopia',
  degree: 'Bachelor of Science in Aerospace Engineering',
  academicStatus: 'Aerospace Engineering | Class of 2027',
  expectedGraduation: 'June 2027',
  cgpa: '3.54 / 4.00',
  location: 'Ethiopia',
  objective:
    'To contribute to aerospace engineering through aircraft design, aerodynamic analysis, propulsion systems, UAV development, computational simulations, and innovative aerospace research.',
  portraitImage: '/src/assets/images/kidanu_awoke_portrait_1795723696276.jpg',
  heroAeroImage: '/src/assets/images/hero_aero_cfd_1795723697233.jpg',
  cvFilePath: '/assets/aistudio/Kidanu_Awoke_CV_2de0e9b9.pdf',
  links: {
    github: 'https://github.com/1brightshine',
    linkedin: 'https://www.linkedin.com/in/kidanu-awoke-55b503351/',
    email: 'kidanuawoke44@gmail.com',
    telephone: '+251985182105',
  },
  aboutNarrative: [
    'I am a final-year Aerospace Engineering student at Bahir Dar University, Ethiopia, with a strong interest in the science and engineering behind flight. My academic journey has developed my interest in aerodynamics, propulsion, structural analysis, computational fluid dynamics, and aerospace vehicle design.',
    'Through academic projects, engineering challenges, and practical software applications, I have developed experience in transforming engineering concepts into technical designs, simulations, and prototypes.',
    'I am particularly interested in aircraft aerodynamic optimization, UAV development, aerospace systems, and computational engineering research.',
    'My long-term ambition is to contribute to the advancement of aerospace technology through research, innovation, and engineering practice.',
  ],
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'flight-line-team',
    index: '01',
    title: 'Flight Line Maintenance & Aircraft Walkaround',
    category: 'Flight & Aviation',
    context: 'Abyssinian Flight Services · August 2026',
    caption:
      'Alongside aviation maintenance engineers on the flight line next to a Diamond DA40 aircraft during my Flight Operations & Maintenance internship.',
    image: '/src/assets/images/aero_life_tarmac_team_enhanced_1795783478788.jpg',
    imageAlt:
      'Kidanu Awoke with aviation maintenance engineers beside a Diamond aircraft on the airfield tarmac',
  },
  {
    id: 'turbofan-intake-study',
    index: '02',
    title: 'High-Bypass Turbofan Fan Blade & Intake Exhibit',
    category: 'Propulsion & Hardware',
    context: 'Aviation & Propulsion Study · February 2026',
    caption:
      'Inspecting the fan blade geometry and intake architecture of a commercial high-bypass turbofan engine display.',
    image: '/src/assets/images/aero_life_turbofan_enhanced_1795783477520.jpg',
    imageAlt:
      'Kidanu Awoke standing in front of a large commercial turbofan jet engine intake',
  },
  {
    id: 'cockpit-canopy-inspection',
    index: '03',
    title: 'Aircraft Cockpit & Canopy Familiarization',
    category: 'Flight & Aviation',
    context: 'Abyssinian Flight Services · August 2026',
    caption:
      'Hands-on cockpit, avionics, and airframe familiarization inside an Abyssinian Flight Services Diamond aircraft (ET-AX) on the ramp.',
    image: '/src/assets/images/aero_life_cockpit_enhanced_1795783479549.jpg',
    imageAlt:
      'Kidanu Awoke seated in the open cockpit doorway of an Abyssinian Flight Services Diamond aircraft',
  },
  {
    id: 'yuris-night-ethiopia',
    index: '04',
    title: "Yuri's Night Ethiopia 2026 Space Gathering",
    category: 'Space Science',
    context: 'Space Community & Outreach · April 2026',
    caption:
      "Participating in Yuri's Night Ethiopia 2026 alongside space enthusiasts, researchers, and emerging aerospace innovators.",
    image: '/src/assets/images/aero_life_yuris_night_enhanced_1795783480341.jpg',
    imageAlt:
      "Kidanu Awoke at the Yuri's Night Ethiopia 2026 space event backdrop",
  },
  {
    id: 'airfield-apron-fleet',
    index: '05',
    title: 'Airfield Ramp Operations & Turboprop Fleet',
    category: 'Flight & Aviation',
    context: 'Flight Operations Internship · July 2026',
    caption:
      'On the active airfield apron during pre-flight inspection and fleet airworthiness shadowing surrounded by regional turboprop and piston aircraft.',
    image: '/src/assets/images/aero_life_apron_vest_enhanced_1795783478861.jpg',
    imageAlt:
      'Kidanu Awoke wearing a high-visibility safety vest on the airfield tarmac with parked aircraft behind him',
  },
  {
    id: 'insa-innovation-camp',
    index: '06',
    title: 'INSA Innovation & National Tech Cohort',
    category: 'Innovation & Camps',
    context: 'INSA Summer Camp · October 2025',
    caption:
      'Connecting with fellow student innovators during the INSA cohort and National Cyber Security Month showcase following the drone-based locust deterrence project.',
    image: '/src/assets/images/aero_life_insa_enhanced_1795783476856.jpg',
    imageAlt:
      'Kidanu Awoke and a teammate smiling in official white polo shirts at the INSA event',
  },
  {
    id: 'science-globe-landmark',
    index: '07',
    title: 'Science & Space Research Quarter',
    category: 'Space Science',
    context: 'Academic & Research Life · February 2026',
    caption:
      'Outside the Addis Ababa science and knowledge complex during my Space Science and Geospatial Institute (SSGI) internship period.',
    image: '/src/assets/images/aero_life_globe_enhanced_1795783481217.jpg',
    imageAlt:
      'Kidanu Awoke standing in front of a metallic globe sculpture in Addis Ababa',
  },
  {
    id: 'field-safety-harness',
    index: '08',
    title: 'Practical Field Rigging & Safety Readiness',
    category: 'Innovation & Camps',
    context: 'Hands-On Engineering & Outdoor Training · Feb 2026',
    caption:
      'Equipped with protective helmet and harness during practical field engineering and team-building activities.',
    image: '/src/assets/images/aero_life_field_gear_enhanced_1795783478151.jpg',
    imageAlt:
      'Kidanu Awoke wearing a safety helmet and yellow harness during a practical field activity',
  },
];

export const EXPERTISE_CATEGORIES = [
  {
    id: 'aerospace',
    index: '01',
    title: 'Aerospace Engineering',
    subtitle: 'Core theoretical foundations in flight physics, vehicle architecture, and propulsion.',
    items: [
      {
        name: 'Aerodynamics',
        detail: 'Subsonic flow behavior, airfoil analysis, boundary layer theory, and wind tunnel testing principles.',
      },
      {
        name: 'Aircraft Design',
        detail: 'Conceptual sizing, mission configuration, stability considerations, and integrated vehicle layout.',
      },
      {
        name: 'Propulsion Systems',
        detail: 'Solid rocket motor fundamentals, thrust-profile analysis, and electric rotor/pusher integration.',
      },
      {
        name: 'Flight Mechanics',
        detail: 'Performance estimation, longitudinal and lateral stability, and transition flight regimes.',
      },
      {
        name: 'Aerospace Structures',
        detail: 'Thin-walled multicell wing box mechanics, shear flow distribution, and load path design.',
      },
      {
        name: 'Fluid Dynamics',
        detail: 'Compressible and incompressible flow fundamentals, flow conditioning, and internal duct design.',
      },
    ],
  },
  {
    id: 'computational',
    index: '02',
    title: 'Computational Engineering',
    subtitle: 'Numerical modeling, simulation workflows, and physics-driven design verification.',
    items: [
      {
        name: 'Computational Fluid Dynamics (CFD)',
        detail: 'Mesh generation, boundary condition setup, and aerodynamic flow-field investigation.',
      },
      {
        name: 'Numerical Methods',
        detail: 'Discretization techniques, iterative solvers, and analytical-to-numerical verification.',
      },
      {
        name: 'MATLAB Simulation',
        detail: 'Scripting engineering models, parametric studies, and orbital or propulsion calculations.',
      },
      {
        name: 'Structural Analysis',
        detail: 'Finite element modeling of aerospace load-bearing assemblies under torsion and bending.',
      },
      {
        name: 'Engineering Optimization',
        detail: 'Iterative refinement of aerodynamic geometry, grain geometry, and structural efficiency.',
      },
    ],
  },
  {
    id: 'software',
    index: '03',
    title: 'Engineering Software',
    subtitle: 'Industry-standard CAD, FEA, CFD, and mission simulation environments.',
    items: [
      {
        name: 'SolidWorks',
        detail: 'Parametric 3D part modeling, complex aerospace assemblies, and technical drawings.',
      },
      {
        name: 'ANSYS Fluent',
        detail: 'Fluid flow simulation, aerodynamic validation, and external flow evaluation.',
      },
      {
        name: 'ANSYS Mechanical',
        detail: 'Finite element structural simulation for torsion, stress, and deformation studies.',
      },
      {
        name: 'CATIA V5',
        detail: 'Aerospace surface modeling and structural component design workflows.',
      },
      {
        name: 'MATLAB',
        detail: 'Numerical computing, data visualization, and engineering system modeling.',
      },
      {
        name: 'OpenRocket',
        detail: 'Model rocket aerodynamic stability, propulsion profiling, and trajectory estimation.',
      },
    ],
  },
];

export const AEROSPACE_PROJECTS: AerospaceProject[] = [
  {
    id: 'wind-tunnel-design',
    index: '01',
    title: 'Design and Development of a Wind Tunnel',
    shortTitle: 'Subsonic Open-Circuit Wind Tunnel',
    category: 'Aerodynamics & UAVs',
    stage: 'Completed Academic Design',
    tools: ['SolidWorks'],
    image: '/src/assets/images/project_wind_tunnel_1795723697780.jpg',
    imageAlt: 'Laboratory open-circuit subsonic wind tunnel with settling chamber, contraction cone, and transparent test section',
    summary:
      'Designed a low-cost open-circuit subsonic wind tunnel for academic aerodynamic experimentation. Developed the tunnel geometry using SolidWorks, incorporating a settling chamber, flow-conditioning section, transparent test section, and fan section.',
    engineeringOverview:
      'Academic aerodynamic instruction requires accessible experimental apparatus capable of producing uniform, low-turbulence airflow across a visible test region. This project focused on the mechanical architecture and aerodynamic layout of a cost-conscious, open-circuit subsonic wind tunnel tailored for university laboratory use.',
    objectives: [
      'Establish a complete open-circuit subsonic wind tunnel layout suitable for academic laboratory budgets.',
      'Integrate flow-conditioning geometry upstream of the test region to promote uniform freestream flow.',
      'Provide clear optical visibility within the test section for model mounting and flow observation.',
    ],
    focusAreas: [
      'Wind tunnel architecture',
      'Flow conditioning',
      'Experimental aerodynamics',
      'Mechanical design',
    ],
    methodology: [
      'Structured the flow path sequentially across the settling chamber, contraction region, transparent test section, diffuser, and fan drive section.',
      'Created full parametric 3D CAD geometry and sub-assembly interfaces in SolidWorks to support fabrication planning and modular assembly.',
      'Aligned component interfaces to accommodate accessible materials and university workshop manufacturing capabilities.',
    ],
    deliverables: [
      'Full SolidWorks 3D assembly model of the open-circuit subsonic wind tunnel.',
      'Section-by-section mechanical layout documentation covering settling, conditioning, test, and fan modules.',
    ],
  },
  {
    id: 'hybrid-vtol-uav',
    index: '02',
    title: 'Hybrid VTOL UAV Design',
    shortTitle: 'Quadplane Hybrid VTOL Architecture',
    category: 'Aerodynamics & UAVs',
    stage: 'Ongoing Research & Development',
    tools: ['Aircraft Conceptual Design', 'Aerodynamic Analysis'],
    image: '/src/assets/images/project_vtol_uav_1795723699135.jpg',
    imageAlt: 'Carbon-fiber quadplane hybrid VTOL unmanned aerial vehicle with vertical lift motors and forward cruise propeller',
    summary:
      'Developing a quadplane hybrid UAV architecture featuring four vertical lift motors and one forward cruise motor. The project explores a flexible research platform for aerial imaging, environmental sensing, atmospheric research, and aerodynamic experimentation.',
    engineeringOverview:
      'Fixed-wing aircraft offer superior cruise efficiency while multirotors provide runway-independent takeoff and landing. This ongoing design study investigates a quadplane hybrid configuration combining four dedicated vertical lift rotors with a single forward-flight cruise propulsion unit to serve multi-mission academic and environmental sensing roles.',
    objectives: [
      'Define a balanced quadplane airframe layout capable of vertical takeoff/landing and efficient forward wing-borne flight.',
      'Accommodate modular research payloads for aerial imaging, environmental sensing, and atmospheric measurement.',
      'Evaluate aerodynamic trade-offs associated with lift-boom integration during cruise flight.',
    ],
    focusAreas: [
      'VTOL configuration',
      'Aircraft conceptual design',
      'Aerodynamic performance',
      'Research payload integration',
    ],
    methodology: [
      'Conducting ongoing conceptual sizing and airframe layout studies around a five-motor (4+1) quadplane architecture.',
      'Structuring fuselage internal volume and mounting provisions for interchangeable atmospheric and imaging payloads.',
      'Investigating wing planform, empennage placement, and boom drag mitigation strategies.',
    ],
    deliverables: [
      'Ongoing conceptual airframe configuration and mission-architecture documentation.',
      'Payload integration framework for environmental and aerodynamic research trials.',
    ],
  },
  {
    id: 'cubesat-orbit-analysis',
    index: '03',
    title: '3U CubeSat Orbit Design and Lifetime Analysis',
    shortTitle: '3U CubeSat LEO Mission & Lifetime',
    category: 'Space & Propulsion',
    stage: 'Academic Simulation Study',
    tools: ['NASA GMAT', 'CubeSat Digital Twin Web App'],
    image: '/src/assets/images/project_cubesat_orbit_1795723698723.jpg',
    imageAlt: '3U CubeSat nanosatellite in Low Earth Orbit above Earth atmospheric limb',
    liveUrl: 'https://cubesat-digitaltwin.vercel.app/',
    liveLabel: 'CubeSat Digital Twin Web App',
    summary:
      "An orbital mission design and simulation project using NASA's General Mission Analysis Tool (GMAT), paired with an interactive CubeSat Digital Twin web application built during my internship to visualize orbital selection, perturbations, atmospheric drag, and orbital lifetime.",
    engineeringOverview:
      'Small satellite missions in Low Earth Orbit (LEO) are strongly governed by orbital perturbations and upper-atmospheric drag, which dictate both mission utility and end-of-life deorbit compliance. Combining NASA GMAT propagation with an interactive CubeSat Digital Twin web application developed for my internship project, this work investigates orbital trajectories and lifetime behavior for a 3U CubeSat.',
    objectives: [
      'Configure realistic LEO propagation models for a 3U CubeSat mass-to-area profile in NASA GMAT.',
      'Examine the influence of Earth oblateness (J2 perturbation) on orbital element evolution.',
      'Evaluate how initial altitude and atmospheric drag assumptions govern orbital decay and mission lifetime.',
      'Build an interactive CubeSat Digital Twin web interface to make orbital design and lifetime insights accessible.',
    ],
    focusAreas: [
      'Orbital mechanics',
      'LEO mission design',
      'J2 perturbation',
      'Atmospheric drag',
      'Orbital lifetime analysis',
      'Digital twin visualization',
    ],
    methodology: [
      'Built orbital propagation scenarios within NASA GMAT incorporating high-fidelity force models.',
      'Isolated gravitational zonal harmonics (J2) and atmospheric drag models to observe long-term semi-major axis and eccentricity behavior.',
      'Developed and deployed the interactive CubeSat Digital Twin web application for the internship project to visualize mission parameters.',
    ],
    deliverables: [
      'NASA GMAT mission scripts and orbital propagation configurations.',
      'Comparative orbital lifetime and perturbation analysis for 3U CubeSat LEO planning.',
      'Deployed CubeSat Digital Twin internship web application (https://cubesat-digitaltwin.vercel.app/).',
    ],
  },
  {
    id: 'multicell-wing-box',
    index: '04',
    title: 'Multicell Wing Box Torsional Analysis',
    shortTitle: 'Three-Cell Wing Box Torsion & FEA',
    category: 'Structures & Modeling',
    stage: 'Analytical & Numerical Study',
    tools: ['ANSYS Mechanical'],
    image: '/src/assets/images/project_wingbox_fea_1795723698456.jpg',
    imageAlt: 'Three-cell aircraft wing box structural finite element mesh and stress distribution visualization',
    summary:
      'Analytical and numerical investigation of the torsional behavior of a three-cell aircraft wing box. Includes structural modeling, multicell torsion calculations, and numerical verification.',
    engineeringOverview:
      'Aircraft wing structures carry primary aerodynamic torsion through thin-walled closed cells formed by upper/lower skins, spars, and internal webs. This investigation pairs classical Bredt-Batho multicell torsion theory with three-dimensional finite element analysis in ANSYS Mechanical to examine shear flow distribution and twist behavior.',
    objectives: [
      'Formulate analytical shear flow and rate-of-twist equations for a three-cell thin-walled wing box cross-section.',
      'Construct a representative finite element model of the multicell structure in ANSYS Mechanical.',
      'Cross-verify theoretical shear flow distributions and torsional stiffness against numerical FEA solutions.',
    ],
    focusAreas: [
      'Aerospace structures',
      'Multicell torsion',
      'Shear flow analysis',
      'Finite element analysis',
    ],
    methodology: [
      'Derived closed-cell compatibility and equilibrium equations for the three-cell cross-section under applied torque.',
      'Modeled thin-walled skin and web geometry, boundary constraints, and torsional loading conditions in ANSYS Mechanical.',
      'Compared analytical torsional response trends with finite element stress and twist outputs.',
    ],
    deliverables: [
      'Analytical multicell torsion calculation sheet and shear flow derivation.',
      'ANSYS Mechanical finite element model and structural verification report.',
    ],
  },
  {
    id: 'solid-rocket-motor',
    index: '05',
    title: 'Solid Rocket Motor Design and Optimization',
    shortTitle: 'Solid Rocket Motor & Grain Geometry',
    category: 'Space & Propulsion',
    stage: 'Academic Propulsion Investigation',
    tools: ['OpenRocket', 'Propulsion Analysis'],
    image: '/src/assets/images/project_rocket_motor_1795723699835.jpg',
    imageAlt: 'Cutaway visualization of a solid rocket motor casing, star propellant grain, and supersonic nozzle plume',
    summary:
      'Academic investigation into solid rocket motor design, grain geometry, thrust-profile optimization, and model rocket prototyping.',
    engineeringOverview:
      'Solid propellant grain cross-sectional geometry directly dictates burning surface area evolution and resulting thrust-time curves. This academic study examines solid rocket motor fundamentals—linking internal ballistics, grain geometry shaping, nozzle sizing principles, and model rocket integration.',
    objectives: [
      'Analyze the relationship between internal grain geometry and progressive, neutral, or regressive thrust profiles.',
      'Explore nozzle geometry and chamber operating considerations within academic safety and material bounds.',
      'Integrate motor thrust characteristics into model rocket airframe stability and prototyping studies.',
    ],
    focusAreas: [
      'Rocket propulsion',
      'Grain geometry',
      'Thrust performance',
      'Engineering analysis',
    ],
    methodology: [
      'Evaluated parametric grain geometries to shape target burn-area progression and thrust profiles.',
      'Connected propulsion parameters with model rocket vehicle mass, center of pressure, and center of gravity tracking.',
      'Documented safe academic prototyping principles and structural casing considerations.',
    ],
    deliverables: [
      'Grain geometry and thrust-profile comparative analysis.',
      'Model rocket propulsion integration and aerodynamic stability documentation.',
    ],
  },
  {
    id: 'locust-repelling-drone',
    index: '06',
    title: 'Drone Design for Locust Swarm Repelling',
    shortTitle: 'Acoustic Agricultural Swarm UAV',
    category: 'Aerodynamics & UAVs',
    stage: 'Conceptual Design & Prototype',
    tools: ['SolidWorks', 'ANSYS Fluent'],
    image: '/src/assets/images/project_locust_drone_1795723700746.jpg',
    imageAlt: 'Multirotor agricultural UAV drone with directional acoustic emitter pod flying over Ethiopian farmland',
    summary:
      'Led a multidisciplinary project exploring a drone-based concept using sound waves to repel locust swarms. Contributed to 3D modeling, aerodynamic evaluation, and prototype development.',
    engineeringOverview:
      'Initiated during the INSA Summer Camp, this multidisciplinary engineering concept addressed agricultural crop protection challenges by pairing an unmanned aerial platform with directional acoustic deterrence. Serving as Project Leader, I coordinated technical subsystems while contributing directly to CAD airframe modeling, ANSYS Fluent aerodynamic evaluation, and early prototype work.',
    objectives: [
      'Design a UAV airframe capable of carrying a directional acoustic payload safely over agricultural terrain.',
      'Evaluate external airflow and rotor-airframe aerodynamic interactions around the payload housing.',
      'Coordinate multidisciplinary team members across mechanical design, payload electronics, and prototyping.',
    ],
    focusAreas: [
      'UAV engineering',
      'Agricultural technology',
      'Aerodynamic validation',
      'Multidisciplinary engineering',
    ],
    methodology: [
      'Modeled the multirotor airframe, payload mounting structure, and protective housing in SolidWorks.',
      'Conducted external aerodynamic flow evaluation of the drone body and acoustic pod using ANSYS Fluent.',
      'Led system integration planning and early prototype assembly milestones with team peers.',
    ],
    deliverables: [
      '3D SolidWorks CAD assembly and payload integration concept.',
      'ANSYS Fluent aerodynamic evaluation and multidisciplinary project prototype.',
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'afs-placement',
    organization: 'Abyssinian Flight Services & Aviation Academy',
    period: 'July 1 – September 15, 2026',
    role: 'Flight Operations & Maintenance Intern',
    location: 'Ethiopia',
    summary:
      'Applied academic placement focused on aircraft maintenance procedures, fleet airworthiness inspection, weight and balance calculations, and operational flight planning.',
    highlights: [
      'Shadowed aircraft maintenance procedures and inspected airframe, propulsion, and avionics systems for fleet airworthiness.',
      'Assisted flight operations teams with pre-flight inspections, weight and balance calculations, and flight planning tasks.',
    ],
  },
  {
    id: 'ecaa-2026',
    organization: 'Ethiopian Civil Aviation Authority (ECAA)',
    period: 'June 1 – June 30, 2026',
    role: 'Aviation Safety & Regulatory Intern',
    location: 'Ethiopia',
    summary:
      'Institutional attachment examining civil aviation safety regulations, airworthiness directives, air navigation services monitoring, and certification compliance.',
    highlights: [
      'Reviewed airworthiness directives and safety regulations governing civil aircraft operations and airspace management.',
      'Observed oversight audits, air navigation services monitoring, and certification compliance procedures.',
    ],
  },
  {
    id: 'gssi-2026',
    organization: 'Space Science and Geospatial Institute (SSGI)',
    period: 'February 1 – May 15, 2026',
    role: 'Aerospace Engineering Intern',
    location: 'Ethiopia',
    summary:
      'Space mission simulation internship modeling 3U CubeSat Low Earth Orbit lifetime, decay trajectories, and orbital parameter sensitivity in NASA GMAT.',
    highlights: [
      'Modeled 3U CubeSat orbital lifetime and decay trajectories in GMAT, analyzing atmospheric drag and solar flux impacts.',
      'Conducted sensitivity analyses on initial altitudes and ballistic coefficients to evaluate mission lifespan predictions.',
    ],
  },
  {
    id: 'insa-2025',
    organization: 'Information Network Security Administration (INSA Summer Camp)',
    period: 'August – September 2025',
    role: 'Project Leader – Drone-Based Locust Repelling Concept',
    location: 'Ethiopia',
    summary:
      'Led a multidisciplinary student engineering team designing and prototyping a UAV concept for chemical-free locust deterrence using sound waves.',
    highlights: [
      'Designed 3D airframe and payload models in SolidWorks and evaluated aerodynamic performance using ANSYS Fluent.',
      'Delivered an early prototype and received certificates of participation and appreciation.',
    ],
  },
];

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    id: 'sic-president',
    role: 'President',
    organization: 'Student Innovation Center, Bahir Dar University',
    scope: 'Sep 15, 2026 – Present',
    description:
      'Lead student-driven engineering innovation initiatives, coordinate interdisciplinary project teams, mentor emerging student builders, and foster an applied research and prototyping culture across campus.',
  },
  {
    id: 'saa-officer',
    role: 'Research and Educational Activities Officer',
    organization: 'Student Aerospace Association',
    scope: 'Sep 15, 2024 – Oct 2025',
    description:
      'Organize research competitions, technical seminars, CFD/CAD peer learning sessions, and aerospace design challenges connecting students across aerodynamics, propulsion, and space systems.',
  },
  {
    id: 'elic-vice',
    role: 'Vice-Leader',
    organization: 'English Language Improvement Club (ELIC), Bahir Dar University',
    scope: 'Oct 2024 – Present',
    description:
      'Coordinate English practice sessions, support center operations, and co-lead structured workshops strengthening academic writing and technical presentation clarity.',
  },
];

export const ACHIEVEMENTS_AND_CREDENTIALS: AchievementCategory[] = [
  {
    id: 'certificates',
    category: 'Academic & Technical Certificates',
    items: [
      {
        title: 'Autonomous Aerospace Systems',
        issuerOrContext: 'Coursera',
        note: 'Verified technical coursework covering autonomous aerospace flight and control fundamentals.',
      },
      {
        title: 'ANSYS Fluent: Zero to Hero & Drone Building and Development',
        issuerOrContext: 'Udemy',
        note: 'Practical training in computational fluid dynamics workflows and unmanned aerial vehicle development.',
      },
    ],
  },
  {
    id: 'competitions',
    category: 'Competitions & Innovation',
    items: [
      {
        title: 'NASA Space Apps Challenge — Participation',
        issuerOrContext: 'NASA Space Apps Challenge',
        note: 'Collaborative space and Earth science problem-solving participation.',
      },
      {
        title: 'INSA Summer Camp — Aerospace Engineering & UAV Development',
        issuerOrContext: 'Information Network Security Administration (Aug – Sep 2025)',
        note: 'Delivered drone-based locust deterrence prototype; awarded certificates of participation and appreciation.',
      },
    ],
  },
  {
    id: 'training',
    category: 'Institutional & Professional Development',
    items: [
      {
        title: 'BDU Engineering Programs & ELIC Center Development',
        issuerOrContext: 'Bahir Dar University · ELIC Center',
        note: 'Active engagement in university engineering programs and structured technical communication training.',
      },
      {
        title: 'Orbital Mission Propagation with NASA GMAT',
        issuerOrContext: 'Space Science and Geospatial Institute (SSGI)',
        note: 'Focused on LEO orbital selection, J2 perturbations, solar flux, and atmospheric drag lifetime modeling.',
      },
    ],
  },
  {
    id: 'research',
    category: 'Research Activities',
    items: [
      {
        title: 'Undergraduate Aerospace Research & Conceptual Vehicle Studies',
        issuerOrContext: 'Hybrid VTOL UAV · 3U CubeSat Digital Twin · Multicell Wing Box Torsion',
        note: 'Applied academic investigation bridging analytical theory, SolidWorks CAD, and computational simulation.',
      },
    ],
  },
  {
    id: 'scholarships',
    category: 'Academic Standing',
    items: [
      {
        title: 'Bachelor of Science in Aerospace Engineering — CGPA 3.54 / 4.00',
        issuerOrContext: 'Bahir Dar University, Ethiopia (Expected Graduation: June 2027)',
        note: 'Core coursework in Aerodynamics, Fluid Mechanics, Aerospace Propulsion, Structural Analysis, CFD, and Numerical Methods.',
      },
    ],
  },
];

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    id: 'aero-opt',
    title: 'Aircraft Aerodynamic Optimization',
    description:
      'Refining wing planforms, airfoil sections, and airframe-propulsion integration to reduce induced and parasitic drag across flight regimes.',
    diagramType: 'airfoil',
  },
  {
    id: 'cfd',
    title: 'Computational Fluid Dynamics',
    description:
      'High-resolution numerical flow simulation, turbulence modeling, and experimental wind tunnel correlation for complex aerospace geometries.',
    diagramType: 'cfd',
  },
  {
    id: 'sustainable-aviation',
    title: 'Sustainable Aviation',
    description:
      'Exploring high-efficiency aerodynamic configurations, distributed electric propulsion, and low-emission flight architectures for future air mobility.',
    diagramType: 'sustainable',
  },
  {
    id: 'uav-vtol',
    title: 'UAV and VTOL Systems',
    description:
      'Designing hybrid quadplane and multi-mission unmanned aerial platforms for environmental monitoring, atmospheric research, and precision agriculture.',
    diagramType: 'vtol',
  },
  {
    id: 'propulsion',
    title: 'Aerospace Propulsion',
    description:
      'Investigating solid rocket internal ballistics, grain geometry optimization, nozzle performance, and integrated UAV propulsion systems.',
    diagramType: 'propulsion',
  },
  {
    id: 'orbital-mechanics',
    title: 'Orbital Mechanics and Space Systems',
    description:
      'Analyzing Low Earth Orbit mission design, gravitational perturbations, atmospheric drag decay, and CubeSat systems engineering.',
    diagramType: 'orbital',
  },
  {
    id: 'mdo',
    title: 'Multidisciplinary Aerospace Design',
    description:
      'Coupling aerodynamics, structural finite element analysis, propulsion, and flight mechanics into cohesive system-level aerospace design.',
    diagramType: 'mdo',
  },
];
