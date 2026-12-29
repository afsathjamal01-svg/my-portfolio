const services = [
    {
        title: 'Web Development',
        description: 'Building modern, responsive, and user-friendly websites tailored to your needs.',
        icon: 'fa-solid fa-code',
    },
    {
        title: 'Frontend Development',
        description: 'Creating interactive interfaces with HTML, CSS, JavaScript, and React.js.',
        icon: 'fa-solid fa-laptop-code',
    },
    {
        title: 'Backend Development',
        description: 'Developing server-side applications and REST APIs with Node.js and Express.js.',
        icon: 'fa-solid fa-server',
    },
    {
        title: 'UI/UX Design',
        description: 'Designing clean, modern, user-friendly interfaces that make websites easy to use.',
        icon: 'fa-solid fa-pen-ruler',
    },
    {
        title: 'Web Design',
        description: 'Creating attractive, responsive layouts with thoughtful colors and typography.',
        icon: 'fa-solid fa-palette',
    },
    {
        title: 'E-commerce Website Development',
        description: 'Building online stores with product management, carts, authentication, and payment integration.',
        icon: 'fa-solid fa-cart-shopping',
    },
    {
        title: 'Website Maintenance',
        description: 'Providing ongoing updates and support to keep websites reliable, current, and running smoothly.',
        icon: 'fa-solid fa-screwdriver-wrench',
    },
];

export default function Services() {
    return (
        <section className="services" id="portfolio" aria-labelledby="services-heading">
            <h1 className="heading" id="services-heading">My <span>Services</span></h1>
            <div className="service-boxes">
                {services.map(({ title, description, icon }) => (
                    <article className="service-container" key={title}>
                        <div className="icon">
                            <i className={icon} aria-hidden="true"></i>
                            <a href="#contact" aria-label={`Contact me about ${title}`}>
                                <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
                            </a>
                        </div>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
