import './Footer.css';
import img1 from './images/g1.webp';
import img2 from './images/g2.webp';
import img3 from './images/facebook.svg';
import img4 from './images/instagram.svg';
import img5 from './images/twitter.svg';
import img6 from './images/youtube.svg';

function Footer(){
    return(
        <>

<footer class="footer-section bg-dark text-light pt-5 pb-4 com">
  <div class="container">
    <div class="row5">

      
      <div class="d1">
        <h6 class="fw-bold">COLLECTIONS</h6>
        <ul class="footer-list mt-3">
          <li>Titan Automatics</li>
          <li>Police Batman</li>
          <li>Stellar</li>
          <li>Raga Power Pearls</li>
          <li>Nebula Jewels</li>
          <li>Grandmaster</li>
          <li>Maritime</li>
        </ul>
      </div>

      
      <div class="d2">
        <h6 class="fw-bold">CUSTOMER SERVICE</h6>
        <ul class="footer-list mt-3">
          <li>Payment Options</li>
          <li>Track Order</li>
          <li>Encircle Program</li>
          <li>Find Titan World Stores</li>
        </ul>
      </div>

      
      <div class="d3">
        <h6 class="fw-bold">CONTACT US</h6>
        <ul class="footer-list mt-3">
          <li>1800-266-0123</li>
          <li>customercare@titan.co.in</li>
          <li>Help & Contact</li>
          <li>FAQs</li>
        </ul>
      </div>

      
      <div class="d4">
        <h6 class="fw-bold">ABOUT TITAN</h6>
        <ul class="footer-list mt-3">
          <li>Brand Protection</li>
          <li>Corporate</li>
          <li>Careers</li>
          <li>Blog</li>
        </ul>
      </div>

      <div class="d5">
        <h6 class="fw-bold">Download Titan World App</h6>
        <div class="d">
          <img src={img1} width="130" class="app-badge"/>
          <img src={img2} width="150" class="app-badge"/>
        </div>

        <h6 class="fw-bold mt-4">Follow Us</h6>
        <div class="d-flex gap-3 mt-2 social-icons">
          <img src={img3}/>
          <img src={img4}/>
          <img src={img5}/>
          <img src={img6}/>
          
        </div>

        <div class="mt-4 small">
          <p><strong>Need Help?</strong> <a href="#" class="footer-link">Click Here</a> To Chat</p>
          <p>Timing: 10:00AM – 10:00PM</p>
          <p>Monday To Sunday</p>
        </div>
      </div>

    </div>

    
    
      
    

    <hr class="border-secondary"/>

    
    <div class="text-center small">
      © 2025 Titan Company Limited. All Rights Reserved |
      <a href="#" class="footer-link">Terms & Conditions</a> |
      <a href="#" class="footer-link">Privacy Policy</a> |
      <a href="#" class="footer-link">Warranty</a>
    </div>

  </div>
</footer>


        </>
    );
}
export default Footer;