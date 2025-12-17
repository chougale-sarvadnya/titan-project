import img from './images/login.jpg';
function Wishlist(){
    return(
        <>
        
<button type="button " class="btn button-login"data-bs-toggle="modal" data-bs-target="#loginModal">
  Whishlist
</button>


<div class="modal fade" id="loginModal" tabindex="-1">
  <div class="modal-dialog modal-lg modal-dialog-centered">
    <div class="modal-content">

      <div class="modal-body p-0 d-flex">

        
        <div class="col-md-6 d-none d-md-block">
          <img src={img} class="img-fluid h-100 w-100" />
        </div>

        
        <div class="col-md-6 p-4">

          <div class="d-flex justify-content-end">
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <h4 class="fw-bold">Login</h4>
          <p>Please enter your registered mobile number to login via OTP</p>

          
          <div class="input-group mb-3">
            <span class="input-group-text">🇮🇳 +91</span>
            <input type="text" class="form-control" placeholder="Mobile Number"/>
          </div>

          <button class="btn btn-dark w-100 py-2 mb-3">CONTINUE</button>

          <p class="small text-muted">
            This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
            By continuing, I agree with Titan’s Terms Of Service and Privacy Policy.
          </p>

        </div>

      </div>

    </div>
  </div>
</div></>

    );
}
export default Wishlist;