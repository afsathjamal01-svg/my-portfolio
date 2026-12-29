const details = [
    { label: 'Phone', value: '(+91) 9526701576', icon: 'fa-solid fa-phone' },
    { label: 'Email', value: 'afsathjamal01@gmail.com', icon: 'fa-solid fa-envelope' },
    { label: 'Address', value: 'Palakkad, Kerala, India', icon: 'fa-solid fa-location-dot' },
];

export default function Contact() {
    return (
        <section className="contact active" id="contact">
            <div className="contact-container">
                <div className="contact-box">
                    <h2>Let&apos;s Work Together</h2>
                    <p>Feel free to contact me for web development projects or collaborations.</p>

                    {details.map(({ label, value, icon }) => (
                        <div className="contact-detail" key={label}>
                            <i className={icon} aria-hidden="true"></i>
                            <div className="detail">
                                <p>{label}</p>
                                <p>{value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="contact-box">
                    <form action="mailto:afsathjamal01@gmail.com" method="post" encType="text/plain">
                        <h2 className="heading">Contact <span>Me!</span></h2>
                        <div className="field-box">
                            <input type="text" name="name" placeholder="Full Name" required />
                            <input type="email" name="email" placeholder="Email Address" required />
                            <input type="tel" name="phone" placeholder="Phone Number" />
                            <input type="text" name="subject" placeholder="Email Subject" required />
                            <textarea name="message" placeholder="Your Message" required></textarea>
                        </div>
                        <button type="submit" className="button">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
}
