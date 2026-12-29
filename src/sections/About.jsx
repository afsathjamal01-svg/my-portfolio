const highlights = [
    {
        title: 'Interests',
        icon: 'fa-solid fa-lightbulb',
        description: 'Building practical web projects, exploring new technologies, and learning by doing.',
    },
    {
        title: 'Strengths',
        icon: 'fa-solid fa-layer-group',
        description: 'Creating responsive, user-friendly websites with frontend and backend technologies.',
    },
    {
        title: 'Career Goals',
        icon: 'fa-solid fa-arrow-trend-up',
        description: 'Keep improving as a developer while building modern web applications.',
    },
];

export default function About({ active }) {
    return (
        <div
            className={`resume-detail about${active ? ' active' : ''}`}
            id="resume-panel-about"
            role="tabpanel"
            aria-labelledby="resume-tab-about"
            hidden={!active}
            tabIndex="0"
        >
            <header className="resume-panel-heading">
                <p className="resume-eyebrow">A LITTLE ABOUT ME</p>
                <h3>About Me</h3>
                <p className="resume-panel-description">
                    The person behind the code, and the principles that shape my work.
                </p>
            </header>

            <div className="resume-profile-card">
                <div className="resume-profile-avatar" aria-hidden="true">
                    <i className="fa-solid fa-user"></i>
                </div>
                <div className="resume-profile-copy">
                    <p className="resume-eyebrow">MERN STACK DEVELOPER</p>
                    <h4>Afsath Jamal</h4>
                    <p>
                        I enjoy building modern, responsive, and user-friendly web applications.
                        I have knowledge of HTML, CSS, JavaScript, React.js, Node.js, Express.js,
                        and MongoDB, and completed web development training at Bridgeon Solution,
                        where I received a certificate.
                    </p>
                </div>
            </div>

            <div className="resume-about-grid">
                {highlights.map(({ title, icon, description }) => (
                    <article className="resume-info-card" key={title}>
                        <span className="resume-info-icon" aria-hidden="true">
                            <i className={icon}></i>
                        </span>
                        <h4>{title}</h4>
                        <p>{description}</p>
                    </article>
                ))}
            </div>
        </div>
    );
}
