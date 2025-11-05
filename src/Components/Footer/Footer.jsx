import './Footer.css'
// import footer_logo from '../../assets/footer_logo.svg'
import user_icon from '../../assets/user_icon.svg'

export function Footer(){
    return(
        <div className="footer">
            <div className="footer-top">
                <div className="footer-top-left">
                    <h1>Potfolio</h1>
                    {/* <img src={footer_logo} alt="" /> */}
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, nulla eius beatae repellat non vel.</p>
                </div>
                {/* <div className='footer-top-right'>
                    <div className='footer-email-input'>
                        <img src={user_icon} alt="" />
                        <input type="email" placeholder='Enter your email'/>
                    </div>
                    <div className="footer-subscribe">Subscribe</div>
                </div> */}
            </div>
            <hr />
            <div className="footer-bottom">
                <p className="footer-bottom-left">© 2025 potfolio, All rights reserved.</p>
                <div className="footrr-bottom-right">
                    <p>Terms of Services</p>
                    <p>Privacy Policy</p>
                    <p>Connect With me</p>
                </div>
            </div>
        </div>
    )
}