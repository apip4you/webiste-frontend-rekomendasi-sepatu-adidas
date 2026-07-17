import './CartSidebar.css';

const RATE = 15800;
const WA_NUMBER = '6282322126692';
const GMAIL = 'afifsyafik756@gmail.com';

function toRp(usd) {
  return 'Rp ' + (usd * RATE).toLocaleString('id-ID');
}

function buildOrderText(cartItems, total) {
  const now = new Date();
  const tanggal = now.toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  const jam = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const noOrder = 'ADS-' + now.getFullYear() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0') + '-' +
    String(now.getHours()).padStart(2, '0') +
    String(now.getMinutes()).padStart(2, '0');

  const lines = cartItems.map(
    (item, i) =>
      `  ${i + 1}. ${item.name.toUpperCase()}\n` +
      `     Tipe     : ${item.subtitle}\n` +
      `     Jumlah   : ${item.qty} pasang\n` +
      `     Subtotal : ${toRp(item.price * item.qty)}`
  );

  const separator  = '================================';
  const separator2 = '--------------------------------';

  return [
    separator,
    '       ADIDAS OFFICIAL STORE',
    '     www.pjadidas.netlify.app',
    separator,
    '',
    `  No. Order  : ${noOrder}`,
    `  Tanggal    : ${tanggal}`,
    `  Pukul      : ${jam} WIB`,
    '',
    separator2,
    '  RINCIAN PESANAN',
    separator2,
    '',
    ...lines,
    '',
    separator2,
    `  TOTAL PEMBAYARAN  : ${toRp(total)}`,
    `  Jumlah Item       : ${cartItems.reduce((s, i) => s + i.qty, 0)} pasang`,
    separator,
    '',
    '  Terima kasih telah berbelanja di',
    '  Adidas Official Store.',
    '  Pesanan Anda akan segera kami',
    '  proses setelah konfirmasi.',
    '',
    '  Salam hangat,',
    '  Tim Adidas Official Store',
    separator,
  ].join('\n');
}

export default function CartSidebar({ isOpen, onClose, cartItems, onRemove }) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleWhatsApp = () => {
    const text = encodeURIComponent(buildOrderText(cartItems, total));
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank');
  };

  const handleGmail = () => {
    const subject = encodeURIComponent('Pemesanan Produk Adidas Official');
    const body = encodeURIComponent(buildOrderText(cartItems, total));
    window.open(`mailto:${GMAIL}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <>
      {isOpen && <div className="cart-backdrop" onClick={onClose} />}
      <aside className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2 className="cart-title">Your Cart ({cartItems.reduce((s, i) => s + i.qty, 0)})</h2>
          <button className="cart-close" onClick={onClose} aria-label="Close cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <p>Your cart is empty</p>
              <button className="btn-primary" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => { e.target.src = `https://via.placeholder.com/80x60/f5f5f0/000?text=Shoe`; }}
                  />
                </div>
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-sub">{item.subtitle}</p>
                  <div className="cart-item-bottom">
                    <span className="cart-item-price">{toRp(item.price)}</span>
                    <span className="cart-item-qty">Qty: {item.qty}</span>
                  </div>
                </div>
                <button className="cart-item-remove" onClick={() => onRemove(item.id)} aria-label="Remove item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>{toRp(total)}</span>
            </div>

            {/* Checkout via WhatsApp */}
            <button className="cart-checkout-btn cart-checkout-wa" onClick={handleWhatsApp}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" style={{flexShrink:0}}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L.057 23.882l6.186-1.443A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.724.868.936-3.42-.235-.372A9.818 9.818 0 1112 21.818z"/>
              </svg>
              Checkout via WhatsApp
            </button>

            {/* Checkout via Gmail */}
            <button className="cart-checkout-btn cart-checkout-gmail" onClick={handleGmail}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" style={{flexShrink:0}}>
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-.9.732-1.636 1.636-1.636h.749L12 11.73l9.615-7.909h.749A1.636 1.636 0 0124 5.457z"/>
              </svg>
              Checkout via Gmail
            </button>

            <button className="cart-continue-btn" onClick={onClose}>Continue Shopping</button>
          </div>
        )}
      </aside>
    </>
  );
}
