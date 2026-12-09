
'use client';

import { useState } from 'react';

/* =================================
   1. PERSONAL DATA
   แก้ไขข้อมูลจริงได้จากส่วนนี้
================================= */

const profile = {
  name: 'PARICHARD SAPAPTHAI',
  position: 'IT / Network Engineer | Business & Administration',
  email: 'your-email@example.com',
  phone: '+66 XX XXX XXXX',
  location: 'Thailand',
  linkedin: '',
  github: 'https://github.com/richalugpla'
};

/* =================================
   2. EDUCATION
================================= */

const education = [
  {
    degree: 'Add your degree / qualification',
    institution: 'Add institution name',
    year: 'Year',
    detail: 'Add your field of study and relevant details.'
  }
];

/* =================================
   3. WORK EXPERIENCE
================================= */

const experiences = [
  {
    position: 'IT / Network Operations',
    company: 'Add company name',
    period: 'Add employment period',
    details: [
      'Network monitoring and incident coordination',
      'Firewall, DNS and VLAN coordination',
      'Connectivity troubleshooting and customer support',
      'Maintenance announcements and service reporting'
    ]
  }
];

/* =================================
   4. CERTIFICATES & TRAINING
   เพิ่มรายการใบเซอร์ได้ที่นี่
   certificateUrl ใส่ URL PDF เมื่อมีไฟล์
================================= */

const certificates = [
  {
    name: 'Add Certificate Name',
    provider: 'Training Provider',
    date: 'Year',
    description: 'Add course or training details.',
    certificateUrl: ''
  }
];

/* =================================
   5. IT SKILLS
================================= */

const skillGroups = [
  {
    title: 'Network Operations',
    skills: [
      'Network Monitoring',
      'Incident Coordination',
      'Connectivity Troubleshooting',
      'Network Maintenance',
      'Service Monitoring'
    ]
  },
  {
    title: 'Network Technologies',
    skills: [
      'Firewall',
      'DNS',
      'VLAN',
      'TCP/IP',
      'LAN / WAN'
    ]
  },
  {
    title: 'Business & Administration',
    skills: [
      'Microsoft Excel',
      'Documentation',
      'Reporting',
      'Operational Coordination',
      'Customer Communication'
    ]
  }
];

/* =================================
   6. PROJECTS
================================= */

const projects = [
  {
    title: 'Network Operations & Service Coordination',
    description:
      'Add a description of your actual network operations responsibilities, technical coordination and service management contributions.'
  },
  {
    title: 'Business Documentation & Reporting',
    description:
      'Add examples of reporting, Excel workflows, customer communications and administrative improvements.'
  }
];

/* =================================
   7. BILINGUAL CONTENT
================================= */

const copy = {
  en: {
    nav: [
      'Profile',
      'Personal',
      'Skills',
      'Experience',
      'Education',
      'Certificates',
      'Projects',
      'Contact'
    ],
    eyebrow: 'PROFESSIONAL PROFILE',
    intro:
      'A versatile professional profile combining IT and network operations with business and administrative coordination. Focused on clear communication, structured problem-solving, reliable documentation and operational support.',
    contactBtn: 'Contact Me',
    download: 'Save as PDF',
    personalTitle: 'Personal Information',
    personalDesc: 'Professional contact and personal details.',
    labels: ['Full Name', 'Email Address', 'Phone Number', 'Location'],
    skillTitle: 'Technical & Professional Skills',
    skillDesc: 'Areas of technical knowledge and professional capabilities.',
    expTitle: 'Professional Experience',
    expDesc: 'Employment history and professional responsibilities.',
    eduTitle: 'Education',
    eduDesc: 'Academic background and qualifications.',
    certTitle: 'Certificates & Professional Training',
    certDesc: 'Professional development, technical training and certifications.',
    certView: 'View Certificate PDF',
    certPending: 'Certificate link to be added',
    projectTitle: 'Projects & Contributions',
    projectDesc: 'Selected professional projects and contributions.',
    contactTitle: "Let's Connect",
    contactDesc:
      'Open to relevant opportunities in IT / Network Engineering and Business / Administration.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    footer: 'Professional Resume | English / Thai',
    photoNote: 'PROFESSIONAL PROFILE PHOTO',
    backTop: 'BACK TO TOP ↑'
  },

  th: {
    nav: [
      'โปรไฟล์',
      'ข้อมูลส่วนตัว',
      'ทักษะ',
      'ประสบการณ์',
      'การศึกษา',
      'ใบรับรอง',
      'ผลงาน',
      'ติดต่อ'
    ],
    eyebrow: 'ประวัติและโปรไฟล์วิชาชีพ',
    intro:
      'โปรไฟล์วิชาชีพที่ครอบคลุมด้าน IT และปฏิบัติการเครือข่าย ควบคู่กับงานธุรกิจและงานบริหารจัดการ ให้ความสำคัญกับการสื่อสาร การแก้ไขปัญหาอย่างเป็นระบบ การจัดทำเอกสาร และการสนับสนุนการดำเนินงาน',
    contactBtn: 'ติดต่อฉัน',
    download: 'บันทึกเป็น PDF',
    personalTitle: 'ข้อมูลส่วนตัว',
    personalDesc: 'ข้อมูลส่วนตัวและช่องทางการติดต่อ',
    labels: ['ชื่อ-นามสกุล', 'อีเมล', 'เบอร์โทรศัพท์', 'ที่อยู่ / ประเทศ'],
    skillTitle: 'ทักษะด้าน IT และความสามารถ',
    skillDesc: 'ความรู้ด้านเทคนิคและทักษะในการทำงาน',
    expTitle: 'ประสบการณ์ทำงาน',
    expDesc: 'ประวัติการทำงานและหน้าที่ความรับผิดชอบ',
    eduTitle: 'ประวัติการศึกษา',
    eduDesc: 'ข้อมูลการศึกษาและคุณวุฒิ',
    certTitle: 'ใบรับรองและการอบรม',
    certDesc: 'หลักสูตรอบรม ใบรับรอง และการพัฒนาทักษะวิชาชีพ',
    certView: 'เปิดเอกสารใบรับรอง PDF',
    certPending: 'รอเพิ่มลิงก์เอกสารใบรับรอง',
    projectTitle: 'ผลงานและโครงการ',
    projectDesc: 'ผลงานและโครงการที่เกี่ยวข้องกับประสบการณ์วิชาชีพ',
    contactTitle: 'ติดต่อและพูดคุย',
    contactDesc:
      'เปิดรับโอกาสในการทำงานด้าน IT / Network Engineering และ Business / Administration',
    emailLabel: 'อีเมล',
    phoneLabel: 'โทรศัพท์',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    footer: 'เว็บไซต์ประวัติวิชาชีพสองภาษา | English / Thai',
    photoNote: 'รูปโปรไฟล์สำหรับใช้สมัครงาน',
    backTop: 'กลับด้านบน ↑'
  }
};

const anchors = [
  'about',
  'personal',
  'skills',
  'experience',
  'education',
  'certificates',
  'projects',
  'contact'
];

/* =================================
   8. WEBSITE
================================= */

export default function Home() {
  const [lang, setLang] = useState('en');
  const t = copy[lang];

  const personalValues = [
    profile.name,
    profile.email,
    profile.phone,
    profile.location
  ];

  return (
    <main>

      {/* NAVIGATION */}

      <header className="topbar">
        <a className="wordmark" href="#home">
          PARICHARD<span>.</span>
        </a>

        <nav>
          {t.nav.map((item, i) => (
            <a key={item} href={`#${anchors[i]}`}>
              {item}
            </a>
          ))}
        </nav>

        <div className="language">
          <button
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
          >
            EN
          </button>

          <span>/</span>

          <button
            className={lang === 'th' ? 'active' : ''}
            onClick={() => setLang('th')}
          >
            TH
          </button>
        </div>
      </header>

      {/* HERO PROFILE */}

      <section className="hero" id="home">

        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>

          <h1>
            PARICHARD
            <br />
            SAPAPTHAI<span>.</span>
          </h1>

          <h2>{profile.position}</h2>

          <p className="intro">{t.intro}</p>

          <div className="actions">
            <a className="button primary" href="#contact">
              {t.contactBtn}
            </a>

            <button
              className="button secondary print-button"
              onClick={() => window.print()}
            >
              {t.download} ↗
            </button>
          </div>
        </div>

        <div className="portrait">
          <div className="portrait-inner">
            <img
              src="/parichard-resume/profile.jpg"
              alt="PARICHARD SAPAPTHAI profile photo"
            />
          </div>

          <small>{t.photoNote}</small>
        </div>

        <div className="hero-index">01 / PROFILE</div>
      </section>

      {/* PROFESSIONAL SUMMARY */}

      <section className="section two-col" id="about">
        <div className="section-label">01 — {t.nav[0]}</div>

        <div>
          <h3>
            {lang === 'en'
              ? 'Professional Summary'
              : 'สรุปประวัติวิชาชีพ'}
          </h3>

          <p className="body-copy">
            {lang === 'en'
              ? 'PARICHARD SAPAPTHAI is a professional with an interest in IT / Network Engineering and Business / Administration. This profile highlights technical operations, stakeholder coordination, documentation, communication and structured problem-solving.'
              : 'PARICHARD SAPAPTHAI เป็นผู้มีความสนใจและประสบการณ์ที่เกี่ยวข้องกับงานด้าน IT / Network Engineering และ Business / Administration โดยเน้นการปฏิบัติงานด้านเทคนิค การประสานงาน การจัดทำเอกสาร การสื่อสาร และการแก้ไขปัญหาอย่างเป็นระบบ'}
          </p>
        </div>
      </section>

      {/* PERSONAL INFORMATION */}

      <section className="section two-col" id="personal">

        <div className="section-label">02 — {t.nav[1]}</div>

        <div>
          <h3>{t.personalTitle}</h3>
          <p className="body-copy">{t.personalDesc}</p>

          <div className="personal-grid">
            {t.labels.map((label, i) => (
              <article className="personal-item" key={label}>
                <small>{label}</small>
                <p>{personalValues[i] || 'Not provided'}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}

      <section className="section two-col" id="skills">

        <div className="section-label">03 — {t.nav[2]}</div>

        <div>
          <h3>{t.skillTitle}</h3>
          <p className="body-copy">{t.skillDesc}</p>

          <div className="capability-grid">
            {skillGroups.map((group) => (
              <article className="capability" key={group.title}>
                <h4>{group.title}</h4>

                <div className="skills">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORK EXPERIENCE */}

      <section className="section two-col" id="experience">

        <div className="section-label">04 — {t.nav[3]}</div>

        <div>
          <h3>{t.expTitle}</h3>
          <p className="body-copy">{t.expDesc}</p>

          <div className="timeline">
            {experiences.map((job, i) => (
              <article className="timeline-item" key={i}>
                <h4>{job.position}</h4>

                <p>
                  <strong>{job.company}</strong>
                  <br />
                  {job.period}
                </p>

                <ul>
                  {job.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}

      <section className="section two-col" id="education">

        <div className="section-label">05 — {t.nav[4]}</div>

        <div>
          <h3>{t.eduTitle}</h3>
          <p className="body-copy">{t.eduDesc}</p>

          {education.map((item, i) => (
            <article className="entry" key={i}>
              <div className="entry-head">
                <h4>{item.degree}</h4>
                <span>{item.year}</span>
              </div>

              <p>
                <strong>{item.institution}</strong>
              </p>

              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CERTIFICATES */}

      <section className="section two-col" id="certificates">

        <div className="section-label">06 — {t.nav[5]}</div>

        <div>
          <h3>{t.certTitle}</h3>
          <p className="body-copy">{t.certDesc}</p>

          <div className="certificate-grid">

            {certificates.map((cert, i) => (
              <article className="certificate-card" key={i}>

                <span className="project-no">
                  CERTIFICATE {String(i + 1).padStart(2, '0')}
                </span>

                <h4>{cert.name}</h4>

                <p>{cert.provider}</p>
                <p>{cert.description}</p>

                <small>{cert.date}</small>

                {cert.certificateUrl ? (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.certView} ↗
                  </a>
                ) : (
                  <p>{t.certPending}</p>
                )}

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* PROJECTS */}

      <section className="section two-col" id="projects">

        <div className="section-label">07 — {t.nav[6]}</div>

        <div>
          <h3>{t.projectTitle}</h3>
          <p className="body-copy">{t.projectDesc}</p>

          {projects.map((project, i) => (
            <article className="project" key={i}>
              <div>
                <span className="project-no">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <h4>{project.title}</h4>
              </div>

              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section className="contact" id="contact">

        <p className="eyebrow">08 — CONTACT</p>

        <h3>{t.contactTitle}</h3>

        <p>{t.contactDesc}</p>

        <div className="contact-links">

          <a href={`mailto:${profile.email}`}>
            {t.emailLabel}: {profile.email}
          </a>

          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            {t.phoneLabel}: {profile.phone}
          </a>

          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.linkedinLabel} ↗
            </a>
          )}

          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.githubLabel} ↗
            </a>
          )}

        </div>
      </section>

      {/* FOOTER */}

      <footer>
        <span>
          © {new Date().getFullYear()} PARICHARD SAPAPTHAI
        </span>

        <span>{t.footer}</span>

        <a href="#home">{t.backTop}</a>
      </footer>

    </main>
  );
}
