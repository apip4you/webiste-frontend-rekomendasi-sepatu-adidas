import logoAdidas from '../assets/image/logo adidas.png';
import './Footer.css';

const footerCols = [
  {
    title: 'PRODUCTS',
    links: ['Shoes', 'Apparels'],
    featured: {
      label: 'FEATURED',
      links: ['Sale at Adidas', 'Adibrand', 'Impossible is Nothing', 'Eco Lover'],
    },
  },
  {
    title: 'SPORT',
    links: [
      'Premium Football Boots',
      '4 Football Boots',
      'Copa Football Boots',
      "Women's Football Boots",
      'Manchester United',
      'Arsenal',
      'Real Madrid',
      'Atlético',
      'Bayern Munchen',
      'Other Shoes',
      'More Brand',
    ],
  },
  {
    title: 'COLLECTIONS',
    links: ['Stan Smith', 'Superstar', 'Ultraboost', 'NMD', 'Adidas Exclusive'],
  },
  {
    title: 'LEGAL',
    links: ['Privacy Policy', 'Terms and Conditions', 'Delivery Terms'],
    support: {
      label: 'SUPPORT',
      links: [
        'Contact Us',
        'Size Charts',
        'Catalog',
        'Promotions & Vouchers',
        'Payment',
        'About',
        'Adidas Products',
        'Returns and Refunds',
        'About Adidas Products',
        'Giving Our Size',
        'Your Account',
        'Order Tracker',
      ],
    },
  },
];

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-inner">
        <div className="footer-grid">
          {footerCols.map((col) => (
            <div key={col.title} className="footer-col">
              <h3 className="footer-col-title">{col.title}</h3>
              <ul className="footer-col-links">
                {col.links.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>

              {col.featured && (
                <>
                  <h4 className="footer-sub-title">{col.featured.label}</h4>
                  <ul className="footer-col-links">
                    {col.featured.links.map((link) => (
                      <li key={link}><a href="#">{link}</a></li>
                    ))}
                  </ul>
                </>
              )}

              {col.support && (
                <>
                  <h4 className="footer-sub-title">{col.support.label}</h4>
                  <ul className="footer-col-links">
                    {col.support.links.map((link) => (
                      <li key={link}><a href="#">{link}</a></li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {new Date().getFullYear()} adidas official</p>
        </div>
      </div>
    </footer>
  );
}
