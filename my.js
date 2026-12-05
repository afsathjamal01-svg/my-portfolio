const projectCards = [
    {
        title: 'MERN Stack Jewellery E-commerce Website',
        description: 'A polished online shopping experience for discovering jewellery, browsing collections, and managing a smooth purchase journey.',
        theme: 'jewellery',
        preview: '<i class="fa-solid fa-gem" aria-hidden="true"></i><span>NOOR</span><small>Jewellery collection</small>',
        technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB']
    },
    {
        title: 'Furniture Website',
        description: 'A clean furniture showcase designed to make browsing modern home pieces feel simple and inviting.',
        theme: 'furniture',
        preview: '<i class="fa-solid fa-couch" aria-hidden="true"></i><span>FORM &amp; SPACE</span><small>Designed for living</small>',
        technologies: ['HTML', 'CSS', 'JavaScript']
    },
    {
        title: 'User Management System',
        description: 'A user-focused management interface for organizing records and making everyday administration easier.',
        theme: 'management',
        preview: '<i class="fa-solid fa-users" aria-hidden="true"></i><span>USERSPACE</span><small>Manage your workspace</small>',
        technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB']
    },
    {
        title: 'Personal Portfolio Website',
        description: 'A personal portfolio experience that brings projects, skills, and professional details together in one place.',
        theme: 'portfolio',
        preview: '<i class="fa-solid fa-laptop-code" aria-hidden="true"></i><span>CREATIVE PORTFOLIO</span><small>Ideas made for the web</small>',
        technologies: ['HTML', 'CSS', 'JavaScript']
    }
];

const technologyIcons = {
    HTML: '<i class="fa-brands fa-html5" aria-hidden="true"></i>',
    CSS: '<i class="fa-brands fa-css3-alt" aria-hidden="true"></i>',
    JavaScript: '<i class="fa-brands fa-js" aria-hidden="true"></i>',
    React: '<i class="fa-brands fa-react" aria-hidden="true"></i>',
    'Node.js': '<i class="fa-brands fa-node-js" aria-hidden="true"></i>',
    Express: '<span class="project-tech-mark" aria-hidden="true">ex</span>',
    MongoDB: '<i class="fa-solid fa-database" aria-hidden="true"></i>'
};

const projectsNav = document.querySelector('header nav');
if (projectsNav && !projectsNav.querySelector('a[href="#projects"]')) {
    const projectsLink = document.createElement('a');
    projectsLink.href = '#projects';
    projectsLink.textContent = 'Projects';
    const portfolioLink = projectsNav.querySelector('a[href="#portfolio"]');
    portfolioLink ? portfolioLink.after(projectsLink) : projectsNav.append(projectsLink);
}

if (!document.querySelector('#projects')) {
    const projectsSection = document.createElement('section');
    projectsSection.className = 'projects-section';
    projectsSection.id = 'projects';
    projectsSection.setAttribute('aria-labelledby', 'projects-heading');
    projectsSection.innerHTML = `
        <div class="projects-inner">
            <h2 class="heading" id="projects-heading">My <span>Projects</span></h2>
            <p class="projects-intro">A selection of web experiences and applications I have worked on.</p>
            <div class="projects-grid">
                ${projectCards.map((project, index) => `
                    <article class="project-card" style="--project-index: ${index}">
                        <div class="project-preview project-preview--${project.theme}" aria-hidden="true">
                            <div class="project-preview-window"><span></span><span></span><span></span></div>
                            <div class="project-preview-content">${project.preview}</div>
                            <span class="project-preview-number">0${index + 1}</span>
                        </div>
                        <div class="project-card-content">
                            <h3>${project.title}</h3>
                            <p class="project-description">${project.description}</p>
                            <div class="project-technologies" aria-label="Technologies used">
                                ${project.technologies.map((technology) => `
                                    <span class="project-tech" title="${technology}">
                                        ${technologyIcons[technology]}<span>${technology}</span>
                                    </span>
                                `).join('')}
                            </div>
                            <div class="project-actions">
                                <button class="project-action project-action--primary" type="button" disabled title="Live demo link not provided">
                                    <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo
                                </button>
                                <button class="project-action project-action--secondary" type="button" disabled title="GitHub repository link not provided">
                                    <i class="fa-brands fa-github" aria-hidden="true"></i> GitHub Code
                                </button>
                            </div>
                        </div>
                    </article>
                `).join('')}
            </div>
        </div>`;

    const resumeSection = document.querySelector('#resume');
    if (resumeSection) {
        resumeSection.before(projectsSection);
    } else {
        document.body.append(projectsSection);
    }
}

const projectsStyles = document.createElement('style');
projectsStyles.textContent = `
    .projects-section { min-height: auto; padding-block: 10rem; overflow: hidden; }
    .projects-inner { width: 100%; max-width: 140rem; margin: 0 auto; }
    .projects-section .heading { margin: 0 0 1rem; text-align: center; font-size: 4.5rem; }
    .projects-intro { max-width: 62rem; margin: 0 auto 4rem; color: var(--disabled-colr); text-align: center; font-size: 1.6rem; line-height: 1.7; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 27rem), 1fr)); gap: 2.4rem; align-items: stretch; }
    .project-card { min-width: 0; overflow: hidden; border: .1rem solid rgba(255,255,255,.07); border-radius: 1.4rem; background: var(--second-bg-color); box-shadow: 0 1rem 2.5rem rgba(0,0,0,.16); transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease; animation: project-card-enter .65s both; animation-delay: calc(var(--project-index) * 100ms); }
    .project-card:hover { transform: translateY(-.8rem); border-color: var(--main-color); box-shadow: 0 1.5rem 3.5rem rgba(0,0,0,.28), 0 0 1.5rem rgba(27,136,170,.15); }
    .project-preview { position: relative; display: grid; min-height: 20rem; overflow: hidden; place-items: center; background: linear-gradient(135deg, #243947, #172129); isolation: isolate; }
    .project-preview::before, .project-preview::after { position: absolute; z-index: -1; width: 19rem; height: 19rem; border: 1px solid rgba(255,255,255,.1); border-radius: 50%; content: ''; }
    .project-preview::after { width: 25rem; height: 25rem; }
    .project-preview-window { position: absolute; top: 1.5rem; left: 1.6rem; display: flex; gap: .5rem; }
    .project-preview-window span { width: .7rem; height: .7rem; border-radius: 50%; background: rgba(255,255,255,.55); }
    .project-preview-content { display: flex; align-items: center; flex-direction: column; gap: .8rem; color: var(--white-color); text-align: center; transition: transform .4s ease; }
    .project-card:hover .project-preview-content { transform: scale(1.07); }
    .project-preview-content > i { color: var(--main-color); font-size: 4.8rem; filter: drop-shadow(0 0 .8rem rgba(27,136,170,.5)); }
    .project-preview-content > span { font-size: 1.6rem; font-weight: 700; letter-spacing: .22em; }
    .project-preview-content > small { color: rgba(255,255,255,.7); font-size: 1.2rem; letter-spacing: .08em; }
    .project-preview-number { position: absolute; right: 1.5rem; bottom: 1rem; color: rgba(255,255,255,.28); font-size: 2.2rem; font-weight: 700; }
    .project-preview--jewellery { background: radial-gradient(ellipse at 75% 15%, rgba(181,142,99,.25), transparent 40%), linear-gradient(135deg, #352c2b, #1d2229); }
    .project-preview--jewellery .project-preview-content > i { color: #d7b27e; }
    .project-preview--furniture { background: radial-gradient(ellipse at 20% 85%, rgba(196,158,115,.24), transparent 45%), linear-gradient(135deg, #39372f, #212a2b); }
    .project-preview--furniture .project-preview-content > i { color: #d1ab7d; }
    .project-preview--management { background: radial-gradient(ellipse at 80% 10%, rgba(27,136,170,.3), transparent 42%), linear-gradient(135deg, #1d3540, #202536); }
    .project-preview--portfolio { background: radial-gradient(ellipse at 20% 15%, rgba(123,94,189,.28), transparent 45%), linear-gradient(135deg, #292742, #1e2732); }
    .project-preview--portfolio .project-preview-content > i { color: #a894e5; }
    .project-card-content { display: flex; height: calc(100% - 20rem); flex-direction: column; padding: 2.2rem; }
    .project-card-content h3 { margin-bottom: 1rem; font-size: 2.1rem; line-height: 1.35; }
    .project-description { min-height: 6.8rem; color: var(--disabled-colr); font-size: 1.4rem; line-height: 1.65; }
    .project-technologies { display: flex; flex-wrap: wrap; gap: .8rem; margin: 1.8rem 0 2rem; }
    .project-tech { display: inline-flex; align-items: center; gap: .55rem; padding: .55rem .8rem; border: .1rem solid rgba(255,255,255,.08); border-radius: 2rem; background: rgba(31,36,45,.55); color: rgba(255,255,255,.85); font-size: 1.1rem; }
    .project-tech i { color: var(--main-color); font-size: 1.3rem; }
    .project-tech .fa-html5 { color: #f06529; }
    .project-tech .fa-css3-alt { color: #42a5f5; }
    .project-tech .fa-js { color: #f0db4f; }
    .project-tech .fa-react { color: #61dafb; }
    .project-tech .fa-node-js { color: #83cd29; }
    .project-tech-mark { color: var(--main-color); font-size: 1.1rem; font-weight: 800; }
    .project-actions { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: auto; }
    .project-action { display: inline-flex; min-height: 4rem; flex: 1 1 12rem; align-items: center; justify-content: center; gap: .7rem; padding: .8rem 1rem; border: .1rem solid var(--main-color); border-radius: .7rem; font: inherit; font-size: 1.3rem; font-weight: 600; transition: background .25s ease, color .25s ease, transform .25s ease; }
    .project-action--primary { background: var(--main-color); color: var(--bg-color); }
    .project-action--secondary { background: transparent; color: var(--white-color); }
    .project-action:disabled { cursor: not-allowed; opacity: .68; }
    @keyframes project-card-enter { from { opacity: 0; transform: translateY(1.8rem); } to { opacity: 1; transform: translateY(0); } }
    @media (max-width: 768px) { .projects-section { padding-block: 8rem 5rem; } .projects-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 25rem), 1fr)); gap: 1.8rem; } .project-preview { min-height: 18rem; } .project-card-content { height: calc(100% - 18rem); } }
    @media (max-width: 540px) { .projects-section .heading { font-size: 3.6rem; } .projects-intro { margin-bottom: 2.8rem; } .projects-grid { grid-template-columns: minmax(0, 1fr); } .project-description { min-height: 0; } }
    @media (prefers-reduced-motion: reduce) { .project-card, .project-preview-content { animation: none; transition: none; } }
`;
document.head.append(projectsStyles);

const navLinks = document.querySelectorAll('header nav a');
const menuBar = document.querySelector('#menu-bar');
const navbar = document.querySelector('header nav');

if (menuBar && navbar) {
    menuBar.addEventListener('click', () => {
        navbar.classList.toggle('active');
        menuBar.classList.toggle('fa-xmark');
    });
}

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');

        if (navbar) {
            navbar.classList.remove('active');
        }
    });
});

const resumeBtns = document.querySelectorAll('.resume-btn');
const resumeDetails = document.querySelectorAll('.resume-detail');

resumeBtns.forEach((btn, index) => {
    btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');

    btn.addEventListener('click', () => {
        resumeBtns.forEach((item) => {
            item.classList.remove('active');
            item.setAttribute('aria-pressed', 'false');
        });
        resumeDetails.forEach((detail) => detail.classList.remove('active'));

        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        resumeDetails[index]?.classList.add('active');
    });
});
