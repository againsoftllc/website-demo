import Link from "next/link";
import { Newsletter, ToTop } from "./FooterExtras";
import { WhatsApp } from "./Icon";

/* [name, role, logo bg, logo text] */
const PARTNERS: [string, string, string, string][] = [
  ["AMD", "Authorized Reseller", "#0b0b0b", "#fff"],
  ["Intel", "Technology Provider", "#0068B5", "#fff"],
  ["NVIDIA", "GeForce Partner", "#76B900", "#0b0b0b"],
  ["ASUS", "Channel Partner", "#0B5ED7", "#fff"],
  ["MSI", "Official Dealer", "#C1121F", "#fff"],
  ["GIGABYTE", "Authorized Dealer", "#F58220", "#0b0b0b"],
  ["Corsair", "Official Partner", "#FFD100", "#0b0b0b"],
  ["Kingston", "Authorized Reseller", "#D71920", "#fff"],
  ["Samsung", "Memory Partner", "#1428A0", "#fff"],
  ["Logitech", "Gaming Partner", "#00B8FC", "#0b0b0b"],
  ["Lenovo", "Business Partner", "#E2231A", "#fff"],
  ["HP", "Authorized Partner", "#0096D6", "#fff"],
];

export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <Newsletter />

          <div className="f-partners">
            <div className="fp-label">
              <svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" /><path d="m9 12 2 2 4-4" /></svg>
              <span><b>Authorized</b>Partner</span>
            </div>
            <div className="fp-track" aria-label="Authorized partners">
              {[0, 1].map((dup) => (
                <ul key={dup} aria-hidden={dup === 1}>
                  {PARTNERS.map(([name, role, bg, fg]) => (
                    <li key={name}><i style={{ background: bg, color: fg }}>{name}</i><p><b>{name}</b><span>{role}</span></p></li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="f-main">
            <div>
              <h5>VISIT OUR STORE</h5>
              <div className="info"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg><p><small>Showroom</small>Shop #511-512, Level 5, ECS Computer City, Multiplan Center, New Elephant Road, Dhaka-1205</p></div>
              <div className="info"><svg viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z" /></svg><p><small>RMA &amp; Service Center</small>Suite 1413, Level 14, Multiplan Center, Dhaka-1205</p></div>
              <a className="btn btn-line" style={{ background: "#111114", borderColor: "#2A2A31", color: "#fff", height: 40 }}>Get directions →</a>
            </div>
            <div>
              <h5>CALL US</h5>
              <div className="phones">
                <a className="ph"><span>Sales &amp; Orders</span><b>01771-833944</b></a>
                <a className="ph"><span>Online Support</span><b>01898-883491</b></a>
                <a className="ph"><span>Corporate / Bulk</span><b>01898-883492</b></a>
                <a className="ph"><span>Warranty</span><b>01898-883486</b></a>
                <a className="ph"><span>Service Center</span><b>01898-883487</b></a>
              </div>
            </div>
            <div>
              <h5>WORKING HOURS</h5>
              <div className="hours"><div><span>Wed – Mon</span><b>10:00 – 20:00</b></div><div><span>Online orders</span><b>24/7</b></div><div className="off"><span>Tuesday</span><b>Closed</b></div></div>
              <h5 style={{ marginTop: "var(--s5)" }}>FOLLOW US</h5>
              <div className="soc">
                <a style={{ background: "#1877F2" }} aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg></a>
                <a style={{ background: "#FF0000" }} aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.9 4 12 4 12 4s-6.9 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z" /><path d="m10 15 5-3-5-3z" /></svg></a>
                <a style={{ background: "#25D366" }} aria-label="WhatsApp"><WhatsApp /></a>
                <a style={{ background: "linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)" }} aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /></svg></a>
                <a style={{ background: "#222" }} aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M9 12a4 4 0 1 0 4 4V2c1 3 3 4 6 4" /></svg></a>
              </div>
            </div>
            <nav aria-label="Customer service"><h5>CUSTOMER SERVICE</h5><a className="l">Track Order</a><a className="l">Shipping &amp; Delivery</a><Link href="/terms#payment" className="l">Payment Terms</Link><a className="l">EMI Details</a><Link href="/terms#warranty" className="l">Warranty Terms</Link><a className="l">Refund &amp; Returns</a></nav>
            <nav aria-label="Company"><h5>COMPANY</h5><Link href="/about" className="l">About Ultratech</Link><a className="l">Contact Us</a><Link href="/brands" className="l">All Brands</Link><Link href="/blog" className="l">Blog</Link><Link href="/terms" className="l">Terms &amp; Conditions</Link><Link href="/privacy" className="l">Privacy Policy</Link></nav>
          </div>

          <div className="f-pay">
            <div className="ssl"><span className="lbl"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>Secured payment by</span><span className="sslbox">SSL<span>COMMERZ</span></span></div>
            <div className="pays"><i style={{ color: "#E2136E" }}>bKash</i><i style={{ color: "#EC1C24" }}>Nagad</i><i style={{ color: "#8C3494" }}>Rocket</i><i style={{ color: "#1A1F71" }}>VISA</i><i style={{ color: "#EB001B" }}>Mastercard</i><i style={{ color: "#2E77BC" }}>AMEX</i><i>DBBL Nexus</i><i style={{ background: "var(--amber)" }}>EMI · 29 Banks</i></div>
          </div>
          <div className="f-bot"><span>© 2026 Ultra Technology. All rights reserved. All prices include VAT.</span><span><a>Sitemap</a> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span><ToTop /></div>
          <div className="f-mark" aria-hidden>ULTRA<span>TECH</span></div>
        </div>
      </footer>

      <div className="fab">
        <a style={{ background: "#25D366" }} aria-label="WhatsApp chat"><WhatsApp /></a>
        <a style={{ background: "#0A7CFF" }} aria-label="Messenger"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg></a>
      </div>
      <nav className="bnav" aria-label="Mobile">
        <Link href="/" className="on"><svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>Home</Link>
        <Link href="/category/all"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>Category</Link>
        <Link href="/pc-builder" className="hl"><svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2" /><rect x="9" y="9" width="6" height="6" /></svg>PC Builder</Link>
        <Link href="/#deals"><svg viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9z" /></svg>Deal Zone</Link>
        <Link href="/login"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>Account</Link>
      </nav>
    </>
  );
}
