import React, { useEffect, useRef, useState } from 'react';
import { WindowProps } from '@/components/WindowManagement/WindowCompositor';
import styles from './AboutView.module.css';
import { BaseApplicationManager } from '../ApplicationManager';
import { useTranslation } from 'next-i18next';
import { TFunction } from 'i18next';
import { ProjectAnimatronicHead, ProjectWoodenRecordPlayer, ProjectFlameThrowerGlove, ProjectRockPaperScissorsHand, ProjectTTrexRobot, ProjectArtworks, ProjectPottery } from './Projects';
import getPublicPath from '@/lib/getPublicPath';
import { ScreenResolution } from '@/apis/Screen/ScreenService';

type SubView = (
  'home' |
  'about' |
  'experience' |
  'projects' |
  'research' |
  'project-animatronic-head' |
  'project-record-player' |
  'project-flame-thrower' |
  'project-rock-paper-scissors' |
  'project-t-trex-robot' |
  'project-pottery' |
  'project-artworks' |
  'contact'
);

type AnimatronicHeadVersion = 'v1' | 'v2' | 'v3';

export type SubViewParams = {
  needsMobileView: boolean,
  manager: BaseApplicationManager,
  changeParent: (view: SubView) => void,
  translate: TFunction,
  language: string
}

function Contact(props: { manager: BaseApplicationManager, language: string }) {
  function openContactApp() {
    props.manager.open('/Applications/Contact.app');
  }

  function englishContent() {
    return (<>
      <p>If you have any questions or comments, please contact me via the <a onClick={() => openContactApp()} href='#contact'>contact application</a> or shoot me an email at <a href="mailto:hayleybloch@college.harvard.edu">hayleybloch@college.harvard.edu</a></p>
    </>);
  }


  return englishContent();
}


function HomeSubView(params: SubViewParams) {
  const t = params.translate;

  const mobileClass = params.needsMobileView ? styles['mobile'] : '';

  return (<>
    <div className={styles['subpage-home']}>
      <h1 className={styles['home-title']}>Hayley Bloch</h1>
      <h3 className={styles['home-subtitle']}>Harvard Student Class of 2027, Fabrication Enthusiast</h3>

      <div className={styles['home-button-container']}>
        <button className={`${styles['home-button']} system-button ${mobileClass}`} onClick={() => params.changeParent('about')}>{t("about.navigation.about")}</button>
        <button className={`${styles['home-button']} system-button ${mobileClass}`} onClick={() => params.changeParent('experience')}>{t("about.navigation.experience")}</button>
        <button className={`${styles['home-button']} system-button ${mobileClass}`} onClick={() => params.changeParent('projects')}>{t("about.navigation.projects")}</button>
        <button className={`${styles['home-button']} system-button ${mobileClass}`} onClick={() => params.changeParent('research')}>MIT Research</button>
        <button className={`${styles['home-button']} system-button ${mobileClass}`} onClick={() => params.changeParent('contact')}>{t("about.navigation.contact")}</button>
      </div>
    </div>
  </>)
}

export function SubViewNavigation(params: SubViewParams) {
  const t = params.translate;

  const mobileClass = params.needsMobileView ? styles['mobile'] : '';

  return (<>
    <div className={styles['navigation']}>
      <div>
        <span className={styles['logo-part']}>Hayley</span>
        <span className={styles['logo-part']}>Bloch</span>
      </div>

      <div className={`${styles['navigation-button-container']} ${mobileClass}`}>
        <button className='system-button' onClick={() => params.changeParent('home')}>{t("about.navigation.home")}</button>
        <button className='system-button' onClick={() => params.changeParent('about')}>{t("about.navigation.about")}</button>
        <button className='system-button' onClick={() => params.changeParent('experience')}>{t("about.navigation.experience")}</button>
        <button className='system-button' onClick={() => params.changeParent('projects')}>{t("about.navigation.projects")}</button>
        <button className='system-button' onClick={() => params.changeParent('research')}>MIT Research</button>
        <button className='system-button' onClick={() => params.changeParent('contact')}>{t("about.navigation.contact")}</button>
      </div>
    </div>
  </>)
}

function AboutSubView(params: SubViewParams) {
  function openContactApp() {
    params.manager.open('/Applications/Contact.app');
  }

  function ImageOfMyself(props: { language: string }) {

    return (<>
      <div className={styles['image-container']}>
        <img draggable={false} src={getPublicPath('/images/photo-of-me-min.jpg')} alt="Image of myself" />
      </div>
    </>);
  }



  function RenderEnglishContent() {
    return (
      <div>
        <h1 className={styles['page-h1']}>Welcome</h1>

        <p>
          I'm Hayley Bloch, a Harvard student and undergraduate researcher at MIT exploring mechanical engineering, creative fabrication, and robotics.
        </p>

        <p>Thanks for taking the time to explore my portfolio. I hope you enjoy it as much I did enjoy developing it. If you have any questions or comments, please contact me via the <a onClick={() => openContactApp()} href='#contact'>contact application</a> or shoot me an email at <a href="mailto:hayleybloch@college.harvard.edu">hayleybloch@college.harvard.edu</a></p>

        <p>
          <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/resume.pdf`} download className="system-button" style={{display: 'inline-block', padding: '8px 16px', marginTop: '10px'}}>
            Download Resume
          </a>
        </p>

        <h2>About Me</h2>
        <div className={styles['about-me-section']}>
          <div className={styles['about-me-text']}>
            <p>
              I work at the intersection of mechanical engineering, creative fabrication,
              and entrepreneurship. At Harvard, I’ve built wearable devices,
              robotic systems, and interactive art while working in makerspaces and
              helping run programs that connect students with design, fabrication,
              and emerging technology. I enjoy moving between mechanics,
              electronics, and interaction design, always thinking about how people
              actually experience the things they use.
            </p>
            <p>
              My work is rooted in physical computing and mechatronics, combining
              CAD and digital fabrication with embedded systems and software.
              Alongside building, I’ve spent time managing shared fabrication
              spaces and supporting other makers as they turn ideas into working
              systems. That balance between making and community has shaped how I
              approach engineering as both a technical and creative practice.
            </p>
            <p>
              I’m especially drawn to projects that blur the line between function
              and expression. Whether I’m reimagining how we interact with music,
              designing gesture-driven wearables, or building machines that respond
              to human motion, my focus is on making technology feel tangible,
              legible, and human.
            </p>
          </div>
          <div className={styles['about-me-image']}>
            <ImageOfMyself language='en'/>
          </div>
        </div>
        <h2>Interests</h2>
        <p>
          Outside the studio, I’m drawn to practices that slow me down and
          ground my work. I spend time with ceramics and sculpture, where the
          process is physical, patient, and imperfect in a way that deeply
          influences how I think about making.
        </p>
        <p>
          Movement is another constant in my life. Soccer has long been an
          anchor for teamwork and momentum, while spin classes offer a
          rhythmic, meditative reset through music and repetition. Sound plays
          a big role for me as well, especially techno and the culture
          surrounding it in Berlin, where atmosphere, endurance, and
          collective energy shape the experience.
        </p>
        <p>
          Fashion and performance are another creative outlet, particularly
          through my role as Executive Producer for Eleganza, Harvard’s largest
          student-run production, where creativity becomes something shared
          and lived. I also love traveling and immersing myself in new places
          and cultures, experiences that continually feed back into how I
          approach design, engineering, and creative work.
        </p>
      </div>
    );
  }

  return (<>
    <div data-subpage className={`${styles['subpage']} ${params.needsMobileView ? styles['mobile-subpage'] : ''}`}>
      { SubViewNavigation(params) }
      <div data-subpage-content className={styles['subpage-content']}>
        { RenderEnglishContent() }
      </div>
    </div>
  </>);
}

function ExperienceSubView(params: SubViewParams) {
  const t = params.translate;

  function englishContent() {
    const cba = (
      <>
        <p>
          Since January 2026, I've been conducting research at MIT's Center for Bits and Atoms,
          exploring new approaches to mechanical design, robotics, and intelligent motion systems.
          My work spans hardware development, computer vision, and machine learning, with a focus
          on making robotic systems more adaptable and autonomous.
        </p>

        <p>
          My initial research focused on advancing <strong>coreXYZ</strong>, an open-source motion
          system that enables three-dimensional movement using three fixed motors. I worked on
          improving the existing prototype and exploring belt-driven alternatives to cable systems,
          with the goal of making the mechanism easier to replicate and more accessible to the maker
          community.
        </p>

        <p>
          More recently, my research has focused on <strong>machine learning for machines</strong>,
          investigating how AI agents can independently discover the kinematics of unfamiliar robotic
          systems. I'm developing methods that combine computer vision, spatial reasoning, and
          automated experimentation to enable robots to understand their own mechanical
          configurations and learn how to control them without predefined models.
        </p>

        <h3>Technologies and tools</h3>
        <p>
          Robotics, mechanical design, rapid prototyping, computer vision, machine learning,
          Python, motion control, kinematic modeling, open-source hardware development
        </p>
      </>
    );

    const makerStudio = (
      <>
        <p>
          In June 2025, I joined the Harvard Innovation Labs i-Lab team as the sole
          Teaching Assistant at the Maker Studio. I provide training, mentorship, and technical
          support for students building across digital fabrication and prototyping,
          with a strong emphasis on safe equipment use and practical iteration.
        </p>

        <p>
          Day to day, I help students troubleshoot and move projects forward across
          CAD, electronics, PCB design, 3D printing, and fabrication workflows.
        </p>

        <h3>Technologies and tools</h3>
        <p>
          Fusion 360, KiCad, SLA and FDM printing, soldering and electronics work,
          PCB prototyping, digital fabrication workflows
        </p>
      </>
    );

    const lpce = (
      <>
        <p>
          From January to October 2025, I supported entrepreneurship initiatives
          across Harvard as a Fellow with the Lemann Program on Creativity and
          Entrepreneurship (LPCE). My work spanned communications and production,
          including website and social media management, newsletter production,
          event communications, mentor relations, and support for key programs.
        </p>

        <h3>Technologies and tools</h3>
        <p>Figma, Canva, Google Workspace, Mailchimp, HTML/CSS for newsletters</p>
      </>
    );

    const halo = (
      <>
        <p>
          In April and May 2025, I worked at Halo as a Hardware Engineer focused on
          Product and Operations. I led hardware development and helped shape
          operational strategy for an early-stage wearable tech startup using facial
          recognition, collaborating closely with the founders to build prototypes,
          define product direction, and scale systems.
        </p>

        <h3>Technologies and tools</h3>
        <p>
          Rapid prototyping, hardware iteration, product development, operations
          systems, cross-functional collaboration
        </p>
      </>
    );

    const goBabyGo = (
      <>
        <p>
          From August 2022 to August 2023, I was a Project Designer with the Go Baby
          Go Powered Mobility Program. I collaborated with families to design and
          retrofit ride-on toy cars for children with mobility impairments, creating
          tailored mobility solutions that support independence and confidence.
        </p>

        <h3>Technologies and tools</h3>
        <p>Mechanical adaptation, user-centered design, prototyping, fabrication</p>
      </>
    );

    const research = (
      <>
        <p>
          From December 2021 to May 2023, I was a Research Intern at the University
          of North Texas in Professor Steven Jiang’s Mechanical Engineering lab. I
          designed and tested 3D-modeled helicoidal structures to evaluate enhanced
          support capabilities, bridging CAD modeling with experimental iteration.
        </p>

        <h3>Technologies and tools</h3>
        <p>CAD modeling, prototyping, test planning, mechanical evaluation</p>
      </>
    );

    const cleaverBrooks = (
      <>
        <p>
          During Summers 2020 and 2021, I worked as a Summer Mechanical Engineering
          Intern at Cleaver-Brooks. I used Autodesk Inventor to design and model
          boiler rooms and parts, and I also designed a custom removable truck
          liftgate to improve ergonomic efficiency.
        </p>

        <h3>Technologies and tools</h3>
        <p>Autodesk Inventor, mechanical design, modeling, fabrication support</p>
      </>
    );

    return { cba, makerStudio, lpce, halo, goBabyGo, research, cleaverBrooks };
  }

  const content = englishContent();

  return (
    <>
      <div data-subpage className={`${styles["subpage"]} ${params.needsMobileView ? styles['mobile-subpage'] : ''}`}>
        {SubViewNavigation(params)}
        <div data-subpage-content className={`${styles["subpage-content"]} ${styles["experience-content"]}`}>
          <h1 className={styles["page-h1"]}>{t("about.navigation.experience")}</h1>

          <h2>January 2026 – Present, Visiting Student Researcher, Center for Bits and Atoms, MIT Media Lab</h2>
          {content.cba}

          <h2>June 2026 – August 2026, Mechanical Engineering Intern, NASA Ames Research Center</h2>
          <p>
            During the summer of 2026, I worked as a Mechanical Engineering Intern at NASA Ames Research Center,
            contributing to the design and development of robotic construction technologies for future lunar
            infrastructure. Working within a multidisciplinary robotics team, I designed, prototyped, assembled, and
            tested electromechanical systems that support autonomous in-space construction and manufacturing.
          </p>

          <p>
            My work spanned mechanical design, embedded electronics, additive manufacturing, and hardware integration,
            with a focus on developing reliable robotic systems capable of operating in challenging environments. The
            role provided experience taking ideas from concept through fabrication and testing while collaborating
            closely with engineers across multiple disciplines.
          </p>

          <h3>Technologies and tools</h3>
          <p>
            Mechanical design, robotics, electromechanical systems, mechanism design, rapid prototyping, hardware
            integration, embedded electronics, additive manufacturing, CAD, 3D printing, testing and validation
          </p>

          <h2>June 2025 – Present, Teaching Assistant, Harvard Innovation Labs Maker Studio</h2>
          {content.makerStudio}

          <h2>January 2025 – October 2025, Fellowship, Lemann Program on Creativity and Entrepreneurship at Harvard</h2>
          {content.lpce}

          <h2>April 2025 – May 2025, Hardware Engineer (Product and Operations), Halo</h2>
          {content.halo}

          <h2>August 2022 – August 2023, Project Designer, Go Baby Go Powered Mobility Program</h2>
          {content.goBabyGo}

          <h2>December 2021 – May 2023, Research Intern, University of North Texas</h2>
          {content.research}

          <h2>Summers 2020 and 2021, Summer Mechanical Engineering Intern, Cleaver-Brooks</h2>
          {content.cleaverBrooks}

          <Contact manager={params.manager} language={params.language} />
        </div>
      </div>
    </>
  );
}

function ResearchSubView(params: SubViewParams) {
  return (
    <>
      <div data-subpage className={`${styles["subpage"]} ${params.needsMobileView ? styles['mobile-subpage'] : ''}`}>
        {SubViewNavigation(params)}
        <div data-subpage-content className={`${styles["subpage-content"]} ${styles["research-content"]}`}>
          <h1 className={styles["page-h1"]}>Research at MIT</h1>

          <h2>Center for Bits and Atoms | MIT Media Lab</h2>
          <h3>Visiting Student Researcher | January 2026 – Present</h3>
          <p>Neil Gershenfeld's Research Group</p>

          <p>My research at MIT's Center for Bits and Atoms (CBA) brings mechanical engineering, digital fabrication, robotics, and artificial intelligence together. I am interested in making physical systems more capable—and in helping intelligent systems understand and interact with the machines they control.</p>

          <p>I first joined CBA through Neil Gershenfeld's <em>How to Make (Almost) Anything</em> course in fall 2025. The course connected mechanical design, electronics, computation, and fabrication, showing me how distinct disciplines can become part of one engineering process.</p>

          <p>I subsequently joined CBA as an undergraduate researcher working with Quentin Bolsée. My research has progressed from novel motion architectures to methods that allow AI systems to discover how unfamiliar machines work.</p>

          <h2>01 / CoreXYZ</h2>
          <p><em>Novel motion architectures for digital fabrication</em></p>

          <figure className={styles["research-media"]}>
            <img
              src={getPublicPath('/images/Research/machine_front.jpg')}
              alt="CoreXYZ motion platform prototype"
            />
            <figcaption>The CoreXYZ experimental motion platform.</figcaption>
          </figure>

          <p>
            <a
              href="https://core-xyz.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="system-button"
              style={{ display: 'inline-block', marginTop: '0.25rem', padding: '10px 16px', fontWeight: 600 }}
            >
              Learn more about CoreXYZ
            </a>
          </p>

          <p>
            Much of my initial research at CBA focused on the development of CoreXYZ, a three-dimensional extension of the conventional CoreXY motion architecture commonly found in 3D printers and other digital fabrication machines.
          </p>
          <p>
            Traditional CoreXY systems enable planar motion using two stationary motors and a coupled belt system. CoreXYZ extends this principle into three dimensions, enabling XYZ motion using three stationary motors.
          </p>
          <p>
            By keeping the motors stationary, we aim to minimize moving mass and inertia, enabling faster and more responsive motion across all three axes. This is particularly interesting for applications that require frequent, precise movement along the Z-axis, which is traditionally much slower in many digital fabrication systems.
          </p>

          <h3>Design and development</h3>
          <p>My work involved exploring the mechanical implementation of this architecture through iterative design, fabrication, assembly, and physical testing.</p>
          <p>The project brought together several areas of engineering:</p>
          <ul>
            <li>Mechanical system design and CAD</li>
            <li>Belt-driven motion architectures</li>
            <li>Kinematics and motion transmission</li>
            <li>Rapid prototyping and digital fabrication</li>
            <li>End-effector integration</li>
            <li>Experimental testing and design iteration</li>
          </ul>
          <p>A central consideration was how to develop a machine architecture that could support a range of fabrication processes rather than being optimized exclusively for 3D printing.</p>
          <p>Potential applications include pick-and-place operations, material extrusion, pneumatic tooling, brush-based fabrication, and other processes that benefit from rapid three-dimensional positioning.</p>

          <h3>Beyond single-purpose machines</h3>
          <p>What particularly interested me about this project was the opportunity to reconsider how digital fabrication machines are designed in the first place. Many existing machines are built around a specific manufacturing process, even when their underlying motion requirements are relatively similar.</p>
          <p>Developing more versatile motion systems opens up the possibility of creating machines that can accommodate different tools, processes, and applications without requiring an entirely new mechanical architecture.</p>
          <p>This research also introduced me to a broader question that has become central to my current work: how can we make machines more adaptable, both mechanically and computationally?</p>

          <h2>02 / Machines Learning Machines</h2>
          <p><em>Autonomous discovery of machine kinematics through artificial intelligence</em></p>

          <figure className={styles["research-media"]}>
            <img
              src={getPublicPath('/images/Research/MML1.png')}
              alt="Machines Learning Machines experimental setup"
            />
            <figcaption>An experimental setup for autonomous machine kinematic discovery.</figcaption>
          </figure>

          <p>
            <a
              href="https://docs.google.com/presentation/d/12ILXFWwYrun_0rV_YwMpvTMwWeo7t7PwJmS9VpDM2I4/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="system-button"
              style={{ display: 'inline-block', marginTop: '0.25rem', padding: '10px 16px', fontWeight: 600 }}
            >
              Learn more about Machines Learning Machines
            </a>
          </p>

          <h3>Can a machine learn how it works?</h3>
          <p>Most robots require engineers to encode their dimensions, joints, coordinate systems, and kinematic relationships directly into control software. Even small physical changes can require a new model.</p>

          <p>My current research asks whether an AI agent could instead encounter an unfamiliar machine, observe its behavior, test its motors, and derive a usable kinematic model on its own.</p>

          <h3>Experimental approach</h3>
          <p>We are building physical test platforms where AI agents can inspect a machine, control its motors, and reason about the motion they observe. Our system combines computer vision, spatial reasoning, mechanical systems, and large language model-based agents.</p>

          <p>We are testing a cycle of physical discovery:</p>
          <ol>
            <li><strong>Observe:</strong> Identify relevant features and machine structure.</li>
            <li><strong>Experiment:</strong> Actuate motors and record the resulting motion.</li>
            <li><strong>Measure:</strong> Estimate physical dimensions and spatial relationships through vision.</li>
            <li><strong>Reason:</strong> Infer kinematic relationships from the observations.</li>
            <li><strong>Model:</strong> Derive equations describing how the machine moves.</li>
            <li><strong>Validate:</strong> Test the model, identify errors, and refine it.</li>
          </ol>

          <h3>Building machines for experimentation</h3>
          <p>My role spans mechanical design and system integration. I build machines with different configurations—including a SCARA-style robotic arm—to test whether an agent's reasoning generalizes beyond a single architecture.</p>

          <p>I work across fabrication, assembly, motor integration, visual tracking, experimental setup, and evaluation of agent behavior. Visual reference markers, including ScaleTags, help connect camera observations with measurable physical dimensions.</p>

          <h3>Early experiments</h3>
          <p>Our initial experiments have explored whether AI coding agents, including Claude Code, can combine computer vision tools with direct machine control to independently investigate mechanical systems.</p>
          <p>Early testing has produced promising results, particularly in the agents' ability to use physical observations to reason about machine geometry and formulate kinematic relationships.</p>
          <p>We are continuing to investigate the accuracy, reliability, and generalizability of this approach across different machine architectures.</p>

          <h3>Why this matters</h3>
          <p>Robotic systems today require substantial engineering effort to configure, program, calibrate, and integrate into new environments. Much of this work must be repeated whenever a machine's design or application changes.</p>
          <p>If intelligent systems could independently discover the physical properties and capabilities of unfamiliar machines, it could fundamentally change how we develop and deploy robotic systems.</p>
          <p>Potential implications include:</p>
          <ul>
            <li><strong>Autonomous calibration:</strong> Machines that can characterize and calibrate their own physical configurations.</li>
            <li><strong>Rapid robotic integration:</strong> Reducing the engineering effort required to configure new hardware.</li>
            <li><strong>Reconfigurable manufacturing:</strong> Machines that can adapt their control models when their physical structure changes.</li>
            <li><strong>Modular robotics:</strong> Robotic systems that can recognize and incorporate new mechanical components.</li>
            <li><strong>Accessible automation:</strong> Lowering the technical barriers to developing and operating custom machines.</li>
          </ul>
          <p>More broadly, this research explores what it means for artificial intelligence to develop an understanding of the physical systems through which it acts.</p>

          <h2>Looking Forward</h2>
          <p>Working at CBA has shaped how I think about the relationship between hardware and intelligence.</p>
          <p>I am increasingly interested in developing robotic systems whose adaptability extends beyond the tasks they perform to the way they understand their own physical structure.</p>
          <p>My background in mechanical design and fabrication allows me to approach these questions through physical experimentation. I enjoy building the machines themselves, developing the tools that allow intelligent systems to interact with them, and investigating what emerges when those systems are given the ability to experiment.</p>
          <p>Ultimately, I am interested in the convergence of machine design, physical AI, and advanced manufacturing, particularly in how these fields can enable a new generation of adaptable, autonomous physical systems.</p>

          <Contact manager={params.manager} language={params.language} />
        </div>
      </div>
    </>
  );
}


function ProjectsSubView(params: SubViewParams) {
  const t = params.translate;

  function ProjectButton(name: string, target: SubView, imageUrl: string) {
    return (
      <div style={{ marginBottom: '0.5rem' }}>
        <button className={styles['project-button']} onClick={() => params.changeParent(target)}>
          <div>
            <img src={getPublicPath(imageUrl)} alt={`${target} thumbnail`} width={25} height={25} />
          </div>
          <span>{name}</span>
        </button>
      </div>
    );
  }

  return (<>
    <div data-subpage className={styles['subpage']}>
      { SubViewNavigation(params) }
      <div data-subpage-content className={styles['subpage-content']}>
        <h1 className={styles['page-h1']}>{t("about.navigation.projects")}</h1>

        <div>
          {ProjectButton('Animatronic Humanoid Head', 'project-animatronic-head', '/icons/icons8-robot-head-67.png')}
          {ProjectButton('Wooden Record Player', 'project-record-player', '/icons/icons8-record-player-48.png')}
          {ProjectButton('Flame Thrower Glove', 'project-flame-thrower', '/icons/icons8-flame-48.png')}
          {ProjectButton('Rock-Paper-Scissors Hand', 'project-rock-paper-scissors', '/icons/icons8-hand-peace-50.png')}
          {ProjectButton('T-TREX Robot', 'project-t-trex-robot', '/icons/icons8-dinosaur-80.png')}
          {ProjectButton('For Fun: Artworks', 'project-artworks', '/icons/project-paintboy.png')}
          {ProjectButton('For Fun: Pottery & Ceramics', 'project-pottery', '/icons/icons8-pottery-48.png')}
        </div>
      </div>
    </div>
  </>);
}

function RenderSubView(view: SubView, params: SubViewParams, animatronicHeadVersion: AnimatronicHeadVersion, setAnimatronicHeadVersion: (version: AnimatronicHeadVersion) => void): JSX.Element {
  switch (view) {
    case 'home': return HomeSubView(params);
    case 'about': return AboutSubView(params);
    case 'experience': return ExperienceSubView(params);
    case 'projects': return ProjectsSubView(params);
    case 'research': return ResearchSubView(params);
    case 'project-animatronic-head': return ProjectAnimatronicHead(params, animatronicHeadVersion, setAnimatronicHeadVersion);
    case 'project-record-player': return ProjectWoodenRecordPlayer(params);
    case 'project-flame-thrower': return ProjectFlameThrowerGlove(params);
    case 'project-rock-paper-scissors': return ProjectRockPaperScissorsHand(params);
    case 'project-t-trex-robot': return ProjectTTrexRobot(params);
    case 'project-pottery': return ProjectPottery(params);
    case 'project-artworks': return ProjectArtworks(params);
  }
  
  return <></>;
}

export default function AboutApplicationView(props: WindowProps) {
  const { application, windowContext } = props;

  const [subView, setSubView] = useState<SubView>('home');
  const [needsMobileView, setNeedsMobileView] = useState<boolean>(false);
  const [animatronicHeadVersion, setAnimatronicHeadVersion] = useState<AnimatronicHeadVersion>('v3');
  const { t, i18n } = useTranslation("common");

  const apis = application.apis;

  const contentParent = useRef<HTMLDivElement>(null);

  function resetSubPageScroll() {
    if (!contentParent.current) { return; }

    const subViewParent = contentParent.current;
    const subViewParentChildren = Array.from(subViewParent.children);

    const subView = subViewParentChildren.find(x => x.hasAttribute('data-subpage'));
    if (!subView) { return; }

    const subViewChildren = Array.from(subView.children);

    const contentView = subViewChildren.find(x => x.hasAttribute('data-subpage-content'));

    if (!contentView) { return; }
    contentView.scrollTop = 0;
  }

  function onScreenChangeListener(resolution: ScreenResolution): void {
    setNeedsMobileView(resolution.isMobileDevice());
  }

  useEffect(() => {
    const unsubscribe = apis.screen.subscribe(onScreenChangeListener);

    const resolution = apis.screen.getResolution();
    if (resolution) { onScreenChangeListener(resolution); }

    return () => {
      unsubscribe();
    }
  }, []);

  useEffect(() => {
    resetSubPageScroll();
  }, [subView]);

  function changeParent(view: SubView) {
    if (view === 'project-animatronic-head') {
      setAnimatronicHeadVersion('v3');
    }

    if (view === 'contact') {
      application.on({ kind: 'about-open-contact-event' }, windowContext);
      return;
    }

    setSubView(view);
  }

  return (
    <div className="content-outer">
      <div className="content">
        <div className='content-inner' ref={contentParent}>
          { RenderSubView(subView, {
              needsMobileView,
              manager: application.manager,
              changeParent,
              translate: t,
              language: i18n.language
            }, animatronicHeadVersion, setAnimatronicHeadVersion)
          }
        </div>
      </div>
    </div>
  )
}
