import Navigation from "../compnents/Navigation.jsx";
import './Appabout.css'
import FrontFooter from '../compnents/FrontFooter.jsx'
import Footer from '../compnents/Footer.jsx'
export default function Appabout(){
    return(
<>
<Navigation />
  <div className="section">
        <div className="container">
            <div className="content-section">
                <div className="title">
                    <h1>ABOUT US</h1>
                </div>
                <div className="content">
                    <h3> Our Introduction </h3>
                    <p>
                        Spice-Verse is a single-brand e-commerce platform created to bring authentic Nepali spices directly to customers through a clean and modern website. Unlike large marketplaces, we focus only on our own spice products ensuring quality, consistency, and trust in every packet. The platform offers an easy-to-use interface, clear product information, and flexible packaging options for both household and commercial use. Our aim is to build a strong digital presence for our brand while sharing the rich flavor and culture of Nepal’s spices with a wider audience.
                    </p>
                    <br /><br />
                        <h3>
                            Spice Verse Objectives:
                            </h3>
                            <br />
                            <ul>
                                <li>
                                     To create a clean, user-friendly website that works on all devices while building a strong and trustworthy online brand for Nepali spices
                                </li>
                                <br />
                                <li>
                                   To provide high-quality, hygienic, and affordable spice blends with clear product details to help customers make informed choices.
                                </li>
                                <br />
                                <li>
                                    To serve both household users and businesses by offering flexible packaging options for everyday use and bulk orders.
                                </li>
                            </ul>
                        
    
                </div>
                <div className="social">
                    <a href="https://www.facebook.com/"><i className="fa fa-facebook"></i></a>
                    <a href="https://x.com/"><i className="fa fa-twitter"></i></a>
                    <a href="https://www.instagram.com/"><i className="fa fa-instagram"></i></a>
                </div>
            </div>
            <div className="image">
               <img src="/fontimagesudisu.jpg" alt="About us" />
            </div>
        </div>
    </div>
<FrontFooter />
<Footer />
 </>  

);

}