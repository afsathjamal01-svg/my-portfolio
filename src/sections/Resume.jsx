import { useRef, useState } from 'react';
import About from './About.jsx';

const tabs = [
    { id: 'experience', label: 'Experience', icon: 'fa-solid fa-briefcase' },
    { id: 'skills', label: 'Skills', icon: 'fa-solid fa-code' },
    { id: 'education', label: 'Education', icon: 'fa-solid fa-graduation-cap' },
    { id: 'about', label: 'About Me', icon: 'fa-solid fa-user' },
];

const skills = [
    { label: 'HTML', icon: 'fa-brands fa-html5' },
    { label: 'CSS', icon: 'fa-brands fa-css3-alt' },
    { label: 'JavaScript', icon: 'fa-brands fa-js' },
    { label: 'React.js', icon: 'fa-brands fa-react' },
    { label: 'Node.js', icon: 'fa-brands fa-node-js' },
    { label: 'Express.js', icon: 'fa-solid fa-server' },
    { label: 'MongoDB', icon: 'fa-solid fa-database' },
    { label: 'Git', icon: 'fa-brands fa-git-alt' },
    { label: 'GitHub', icon: 'fa-brands fa-github' },
];

const education = [
    {
        period: '2025',
        title: 'MERN Stack Development',
        organization: 'Bridgeon Solution',
        credential: 'Certificate received',
        icon: 'fa-solid fa-certificate',
        featured: true,
    },
    {
        period: '2024–2025',
        title: 'Basic Coding',
        organization: 'Online Platform',
        icon: 'fa-solid fa-laptop-code',
    },
    {
        period: '2019–2022',
        title: 'BA Economics',
        organization: 'Calicut University',
        icon: 'fa-solid fa-book-open',
    },
];

function PanelHeading({ eyebrow, title, description }) {
    return (
        <header className="resume-panel-heading">
            <p className="resume-eyebrow">{eyebrow}</p>
            <h3>{title}</h3>
            {description && <p className="resume-panel-description">{description}</p>}
        </header>
    );
}

function TimelineCard({ icon, period, title, organization, credential, children, featured = false }) {
    return (
        <article className={`resume-timeline-item${featured ? ' featured' : ''}`}>
            <span className="resume-timeline-icon" aria-hidden="true">
                <i className={icon}></i>
            </span>
            <div className="resume-timeline-card">
                <div className="resume-timeline-meta">
                    <span className="resume-period">{period}</span>
                    {featured && <span className="resume-featured-label">Certificate</span>}
                </div>
                <h4>{title}</h4>
                <p className="resume-organization">{organization}</p>
                {children}
                {credential && <p className="resume-credential">{credential}</p>}
            </div>
        </article>
    );
}

function ExperiencePanel() {
    return (
        <div className="resume-timeline">
            <TimelineCard
                icon="fa-solid fa-code"
                period="Project-based (dates not specified)"
                title="Web Developer"
                organization="Personal Projects"
            >
                <p className="resume-entry-description">
                    Practical experience building responsive, user-friendly websites through
                    personal projects and continuous learning, using HTML, CSS, JavaScript,
                    React.js, Node.js, Express.js, and MongoDB.
                </p>
            </TimelineCard>
        </div>
    );
}

function SkillsPanel() {
    return (
        <div className="resume-skills-grid">
            {skills.map(({ label, icon }, index) => (
                <article className="resume-skill-card" key={label}>
                    <span className="resume-skill-index">{String(index + 1).padStart(2, '0')}</span>
                    <i className={icon} aria-hidden="true"></i>
                    <h4>{label}</h4>
                </article>
            ))}
        </div>
    );
}

function EducationPanel() {
    return (
        <div className="resume-timeline">
            {education.map((item) => (
                <TimelineCard key={item.title} {...item} />
            ))}
        </div>
    );
}

export default function Resume() {
    const [activeTab, setActiveTab] = useState('experience');
    const tabRefs = useRef([]);

    const handleTabKeyDown = (event, currentIndex) => {
        let nextIndex;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            nextIndex = (currentIndex + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
            nextIndex = 0;
        } else if (event.key === 'End') {
            nextIndex = tabs.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        setActiveTab(tabs[nextIndex].id);
        tabRefs.current[nextIndex]?.focus();
    };

    return (
        <section className="resume-active" id="resume">
            <div className="resume-container">
                <div className="resume-sidebar">
                    <p className="resume-eyebrow">MY JOURNEY</p>
                    <h2>My <span>Resume</span></h2>
                    <p className="resume-intro">
                        A closer look at my experience, skills, education, and what drives me as a
                        developer.
                    </p>

                    <div className="resume-tabs" role="tablist" aria-label="Resume sections">
                        {tabs.map(({ id, label, icon }, index) => (
                            <button
                                key={id}
                                ref={(element) => { tabRefs.current[index] = element; }}
                                className={`resume-btn${activeTab === id ? ' active' : ''}`}
                                id={`resume-tab-${id}`}
                                type="button"
                                role="tab"
                                aria-selected={activeTab === id}
                                aria-controls={`resume-panel-${id}`}
                                tabIndex={activeTab === id ? 0 : -1}
                                onClick={() => setActiveTab(id)}
                                onKeyDown={(event) => handleTabKeyDown(event, index)}
                            >
                                <span className="resume-btn-icon" aria-hidden="true">
                                    <i className={icon}></i>
                                </span>
                                <span className="resume-btn-label">{label}</span>
                                <span className="resume-btn-index" aria-hidden="true">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="resume-content">
                    <div
                        className={`resume-detail${activeTab === 'experience' ? ' active' : ''}`}
                        id="resume-panel-experience"
                        role="tabpanel"
                        aria-labelledby="resume-tab-experience"
                        hidden={activeTab !== 'experience'}
                        tabIndex="0"
                    >
                        <PanelHeading
                            eyebrow="CAREER EXPERIENCE"
                            title="Experience"
                            description="Project-based experience and continuous learning."
                        />
                        <ExperiencePanel />
                    </div>

                    <div
                        className={`resume-detail${activeTab === 'skills' ? ' active' : ''}`}
                        id="resume-panel-skills"
                        role="tabpanel"
                        aria-labelledby="resume-tab-skills"
                        hidden={activeTab !== 'skills'}
                        tabIndex="0"
                    >
                        <PanelHeading
                            eyebrow="WHAT I WORK WITH"
                            title="Technical Skills"
                            description="Tools and technologies used in my web development learning and projects."
                        />
                        <SkillsPanel />
                    </div>

                    <div
                        className={`resume-detail${activeTab === 'education' ? ' active' : ''}`}
                        id="resume-panel-education"
                        role="tabpanel"
                        aria-labelledby="resume-tab-education"
                        hidden={activeTab !== 'education'}
                        tabIndex="0"
                    >
                        <PanelHeading
                            eyebrow="LEARNING & TRAINING"
                            title="Education"
                            description="Education and training details from my learning journey."
                        />
                        <EducationPanel />
                    </div>

                    <About active={activeTab === 'about'} />
                </div>
            </div>
        </section>
    );
}
