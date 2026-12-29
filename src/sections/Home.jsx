import { profilePhoto } from '../assets/portfolioAssets.js';

const socialLinks = [
    { label: 'WhatsApp', href: 'https://wa.me/919526701576', icon: 'fa-brands fa-whatsapp' },
    { label: 'Email', href: 'mailto:afsathjdeveloper@gmail.com', icon: 'fa-solid fa-envelope' },
    { label: 'Phone', href: 'tel:+919526701576', icon: 'fa-solid fa-phone' },
    { label: 'Instagram', href: '#', icon: 'fa-brands fa-instagram' },
];

export default function Home() {
    return (
        <section className="content" id="home" aria-labelledby="home-heading">
            <div className="right-content">
                <h3>Hi There!</h3>
                <h1 id="home-heading">I am Afsath Jamal</h1>
                <h2>I'm a MERN Stack Developer</h2>
                <div className="contact">
                    <button className="button" type="button">Download CV</button>
                    <div className="ct-btn">
                        {socialLinks.map(({ label, href, icon }) => (
                            <a key={label} href={href} aria-label={label}>
                                <i className={icon} aria-hidden="true"></i>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="home-img">
                <div className="left-content">
                    <div className="img-item">
                        <img src={profilePhoto} alt="Afsath Jamal" />
                    </div>
                </div>
            </div>
        </section>
    );
}
