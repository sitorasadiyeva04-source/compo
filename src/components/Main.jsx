const FOOD_IMG_1 = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=240&q=80';
const FOOD_IMG_2 = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=240&q=80';
const AVATAR_IMG = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80';

function ChefMiniLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 32C12 32 9 27 11 21C13 15 19 13 24 16C26 11 32 8 38 11C42 13 44 17 44 17C50 16 55 21 54 27C53 31 49 33 46 33" stroke="#FA4A0C" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M20 34V45C20 46.6569 21.3431 48 23 48H41C42.6569 48 44 46.6569 44 45V34" stroke="#FA4A0C" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Main() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-tag">Food app</div>
          <h1>
            Why stay hungry when<br />you can order form Bella Onojie
          </h1>
          <p>Download the bella onoje’s food app now on</p>
          <div className="btn-group">
            <a href="#download" className="btn btn-primary">Playstore</a>
            <a href="#download" className="btn btn-outline">App store</a>
          </div>
        </div>
      </section>

      {/* HERO PHONES */}
      <div className="hero-phones">
        <div className="phone phone-hero-left">
          <div>
            <div className="phone-badge">
              <ChefMiniLogo />
            </div>
            <div className="phone-hero-title">
              Food for<br />Everyone
            </div>
          </div>

          {/* Иллюстрация персонажей ближе к макету */}
          <div className="phone-characters" aria-hidden="true">
            <div className="char-front">
              <div className="char-hair-rainbow" />
              <div className="char-head">
                <span className="glasses left" />
                <span className="glasses right" />
              </div>
              <div className="char-torso" />
            </div>
            <div className="char-back">
              <div className="char-head-back" />
              <div className="char-torso-back" />
            </div>
          </div>

          <div className="phone-btn-white">Get started</div>
        </div>

        <div className="phone phone-hero-right mockup-food">
          <div className="mockup-topbar">
            <span>☰</span>
            <img className="avatar-mini" src={AVATAR_IMG} alt="User avatar" />
          </div>
          <h4>
            Delicious<br />food for you
          </h4>
          <div className="mockup-search">🔍 Search</div>
          <div className="mockup-cats">
            <span className="active">Foods</span>
            <span>Drinks</span>
            <span>Snacks</span>
          </div>
          <div className="mockup-food-grid">
            <div className="food-card">
              <img className="food-img" src={FOOD_IMG_1} alt="Veggie tomato mix" />
              <p>Veggie tomato mix</p>
              <span>N1,900</span>
            </div>
            <div className="food-card">
              <img className="food-img" src={FOOD_IMG_2} alt="Spicy fish sauce" />
              <p>Spicy fish sauce</p>
              <span>N2,300</span>
            </div>
          </div>
        </div>
      </div>

      {/* HOW THE APP WORKS */}
      <section id="how" className="container">
        <hr className="divider" />
        <h2 className="section-title">How the app works</h2>

        {/* Step 1 */}
        <div className="feature-row">
          <div className="feature-visual">
            <div className="phone mockup-login">
              <div className="mockup-login-top">
                <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
                  <path d="M18 32C12 32 9 27 11 21C13 15 19 13 24 16C26 11 32 8 38 11C42 13 44 17 44 17C50 16 55 21 54 27C53 31 49 33 46 33" stroke="#FA4A0C" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M20 34V45C20 46.6569 21.3431 48 23 48H41C42.6569 48 44 46.6569 44 45V34" stroke="#FA4A0C" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M25 40H39" stroke="#FA4A0C" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
                <div className="mockup-tabs">
                  <span className="active">Login</span>
                  <span>Sign-up</span>
                </div>
              </div>
              <div className="mockup-form">
                <div className="mockup-field">
                  <label>Email address</label>
                  <div>dosamarvis@gmail.com</div>
                </div>
                <div className="mockup-field">
                  <label>Password</label>
                  <div>••••••••••</div>
                </div>
                <div className="forgot-link">Forgot passcode?</div>
                <div className="mockup-btn-orange">Login</div>
              </div>
            </div>
          </div>

          <div className="feature-content">
            <div className="feature-tag">Create an account</div>
            <h3>Create/login to an existing account to get started</h3>
            <p>An account is created with your email and a desired password</p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="feature-row reverse">
          <div className="feature-visual">
            <div className="phone mockup-food">
              <div className="mockup-topbar">
                <span>☰</span>
                <img className="avatar-mini" src={AVATAR_IMG} alt="User avatar" />
              </div>
              <h4>
                Delicious<br />food for you
              </h4>
              <div className="mockup-search">🔍 Search</div>
              <div className="mockup-cats">
                <span className="active">Foods</span>
                <span>Drinks</span>
                <span>Snacks</span>
              </div>
              <div className="mockup-food-grid">
                <div className="food-card">
                  <img className="food-img" src={FOOD_IMG_1} alt="Veggie tomato mix" />
                  <p>Veggie tomato mix</p>
                  <span>N1,900</span>
                </div>
                <div className="food-card">
                  <img className="food-img" src={FOOD_IMG_2} alt="Spicy fish sauce" />
                  <p>Spicy fish sauce</p>
                  <span>N2,300</span>
                </div>
              </div>
            </div>
          </div>

          <div className="feature-content">
            <div className="feature-tag">Explore varieties</div>
            <h3>Shop for your favorites meal as e dey hot.</h3>
            <p>Shop for your favorite meals or drinks and enjoy while doing it.</p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="feature-row">
          <div className="feature-visual">
            <div className="phone mockup-checkout">
              <div className="checkout-back">← &nbsp; Checkout</div>
              <h4 className="checkout-title">Payment</h4>
              <div className="checkout-label">Payment method</div>
              <div className="checkout-card">
                <div className="checkout-opt"><span className="radio checked" /> Card</div>
                <div className="checkout-opt"><span className="radio" /> Bank account</div>
              </div>
              <div className="checkout-label">Delivery method</div>
              <div className="checkout-card">
                <div className="checkout-opt"><span className="radio checked" /> Door delivery</div>
                <div className="checkout-opt"><span className="radio" /> Pick up</div>
              </div>
              <div className="checkout-total">
                <span>Total</span>
                <span>23,000</span>
              </div>
              <div className="mockup-btn-orange">Proceed to payment</div>
            </div>
          </div>

          <div className="feature-content">
            <div className="feature-tag">Checkout</div>
            <h3>When you done check out and get it delivered.</h3>
            <p>When you done check out and get it delivered with ease.</p>
          </div>
        </div>
      </section>

      {/* DOWNLOAD BANNER — фото пекарни/булочек как на скриншоте 1 */}
      <section id="download" className="download-banner">
        <div className="container">
          <h2>Download the app now.</h2>
          <p>Available on your favorite store. Start your premium experience now</p>
          <div className="btn-group">
            <a href="#" className="btn btn-primary">Playstore</a>
            <a href="#" className="btn btn-outline">App store</a>
          </div>
        </div>
      </section>
    </main>
  );
}