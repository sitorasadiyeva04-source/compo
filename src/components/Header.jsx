export default function Header() {
  return (
    <header className="header">
      <div className="container nav-wrap">
        <a href="#" className="logo">
          <svg width="46" height="46" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 32C12 32 9 27 11 21C13 15 19 13 24 16C26 11 32 8 38 11C42 13 44 17 44 17C50 16 55 21 54 27C53 31 49 33 46 33" stroke="#FA4A0C" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M20 34V45C20 46.6569 21.3431 48 23 48H41C42.6569 48 44 46.6569 44 45V34" stroke="#FA4A0C" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M25 40H39" stroke="#FA4A0C" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <div className="logo-text">
            <span className="logo-bella">Bella</span>
            <span className="logo-onojie">Olonje</span>
          </div>
        </a>

        <nav>
          <ul>
            <li><a href="#" className="active">Home</a></li>
            <li><a href="#how">Product</a></li>
            <li><a href="#download">Faq</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}