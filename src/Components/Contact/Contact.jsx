import './Contact.css'
import theme_patten from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'


export function Contact() {

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        formData.append("access_key", "149b418b-c9aa-4797-9147-903305833c72");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            alert("Message sent successfully!");
        } else {
            alert("Failed to send message.");
            console.log("Error:", res);
        }
    };

    return (
        <div id='contact' className="contact">
            <div className="contact-title">
                <h1>Get in touch</h1>
                <img src={theme_patten} alt="" />
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's talk</h1>
                    <p>I'm currently available to take on new projects, so feel free to send me a message about anything that you want me work on. You can contact anytime.</p>
                    <div className="contact-dtls">
                        <div className="contact-dtl">
                            <img src={mail_icon} alt="" />
                            <p>ashrafm4099@gmail.com</p>
                        </div>
                        <div className="contact-dtl">
                            <img src={call_icon} alt="" />
                            <p>859-067-5429</p>
                        </div>
                        <div className="contact-dtl">
                            <img src={location_icon} alt="" />
                            <p>India, Kerala</p>
                        </div>
                    </div>
                </div>
                <form onSubmit={onSubmit} action="https://api.web3forms.com/submit" method="POST" className="contact-right">
                    <label htmlFor="">Your Name</label>
                    <input type="text" name="name" placeholder='Enter your name' />
                    <label htmlFor="">Your Phone Number</label>
                    <input type="text" name="phone" placeholder='Enter your number' />
                    <label htmlFor="">Your Email</label>
                    <input type="email" name="email" placeholder='Enter your email' />
                    <label htmlFor="">Write your message here</label>
                    <textarea name="message" rows="4" placeholder='Enter your message'></textarea>
                    <button type='submit' className="contact-submit">Submit now</button>
                </form>
            </div>
        </div>
    )
}