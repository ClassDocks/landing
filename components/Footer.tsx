import { WA } from "@/lib/config";

export default function Footer() {
  return (
    <>
    <footer className="foot">
     <div className="wrap main">
      <div><a href="/" className="logo"><span className="mark fr">CD</span><span className="fr" style={{ fontWeight: "700", fontSize: "24px" }}>ClassDock</span></a><p>School management, built for the way schools actually work.</p></div>
      <div><h4>Product</h4><ul><li><a href="/platform#fees">Fees</a></li><li><a href="/platform#day">School day</a></li><li><a href="/platform#results">Results</a></li><li><a href="/safety">Campus Safety</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="/#roles">Who it is for</a></li><li><a href="/#how">How it works</a></li><li><a href="/pricing">Pricing</a></li><li><a href="/pricing#faq">FAQ</a></li></ul></div>
      <div><h4>Get in touch</h4><ul><li><a href="/contact#demo">Book a demo</a></li><li><a href={WA} className="wa" target="_blank" rel="noopener">WhatsApp</a></li></ul></div>
     </div>
     <div className="base"><div className="wrap"><span>© ClassDock. Built in Nigeria.</span><span>Prices in naira, per student, per term.</span><span className="legalinks"><a href="/privacy">Privacy policy</a><a href="/terms">Terms of use</a></span></div></div>
    </footer>
    </>
  );
}
