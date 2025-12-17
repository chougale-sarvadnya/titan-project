
import Wishlist from './Wishlist';
import './Navbar.css';
import Trackorder from './Trackorder';
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <div className="Navbar">
      
        <div className='sale'><marquee>SALE is Live!                                                     for orders above ₹10,000. Maximum discount: ₹1,800. T&C Apply*. Get 10% instant discount on HDFC Credit Card EMI for orders above ₹10,000. Maximum discount: ₹2,000. T&C Apply*.
</marquee></div>
     <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarTogglerDemo01">
      <a class="navbar-brand name" href="#">TITAN</a>
      <form class="d-flex" role="search">
        <input class="form-control search" type="search" placeholder="Search" aria-label="Search"/>
       
      </form>
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a className="nav-link i"  href="#">
            <p><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person i1" viewBox="0 0 16 16">
               <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                </svg></p>
            <p className="i">
               <div class="dropdown">
  <a class="btn dropdown-toggle log" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
    Account
  </a>

  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#"><Link to="#">Whishlist</Link></a></li>
    <li><a class="dropdown-item" href="#">eGift Cards</a></li>
    <li><a class="dropdown-item" href="#">Find A Store</a></li>
  </ul>
</div>
            </p>
            
          </a>
        </li>
        <li className="nav-item ">
          <a className="nav-link i" href="#">
            <p><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-heart i1" viewBox="0 0 16 16">
                  <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
                  </svg></p>
            <p className="i"><Wishlist /></p>
          </a>
        </li>
         <li class="nav-item">
          <a className="nav-link i" href="#">
            <p><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-bag i1" viewBox="0 0 16 16">
               <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>
               </svg></p>
            <p className="i">Cart</p>
          </a>
        </li>
         <li class="nav-item">
          <a className="nav-link i" href="#">
            <p><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-box-seam i1" viewBox="0 0 16 16">
            <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2zm3.564 1.426L5.596 5 8 5.961 14.154 3.5zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z"/>
            </svg></p>
             <p className="i"> <Trackorder /></p>
          </a>
        </li>
      </ul>
      
    </div>
  </div>
</nav>
    </div>
  );
}

export default Navbar;
