import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStorefront } from '../../context/StorefrontContext';
import { SIZE_GUIDE_ROWS } from '../../data/demoProducts';
import { storefrontProvider } from '../../services/storefront/storefront.provider';

export default function SearchModal() {
  const { modalType, closeModal, addToCart } = useStorefront();
  const navigate = useNavigate();

  const [query, setQuery] = React.useState('');
  const [loginMsg, setLoginMsg] = React.useState('');
  const [loginEmail, setLoginEmail] = React.useState('');

  React.useEffect(() => {
    if (modalType === 'search') setQuery('');
    if (modalType === 'login') {
      setLoginMsg('');
      setLoginEmail('');
    }
  }, [modalType]);

  const matches = React.useMemo(
    () => storefrontProvider.searchProducts(query).slice(0, 6),
    [query],
  );

  const title =
    modalType === 'search'
      ? 'Search Archive'
      : modalType === 'size-guide'
        ? 'Couture Size Guide'
        : 'Private Client Access';

  const isOpen = modalType !== null;

  return (
    <>
      {isOpen && <div className="backdrop open" onClick={closeModal} />}
      <div
        className={`modal${isOpen ? ' open' : ''}`}
        id="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="modal-card">
          <div className="modal-top">
            <h3 className="modal-title" id="modalTitle">
              {title}
            </h3>
            <button
              type="button"
              className="close-x"
              id="closeModal"
              aria-label="Close modal"
              onClick={closeModal}
            />
          </div>

          <div id="modalContent">
            {modalType === 'search' && (
              <>
                <input
                  className="search-input"
                  id="searchBox"
                  type="search"
                  placeholder="Search jackets, silk dresses, leather..."
                  aria-label="Search pieces"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                />
                <div className="search-results" id="searchRes">
                  {matches.length === 0 ? (
                    <p style={{ color: 'var(--mid)', fontSize: 14, padding: '12px 0' }}>
                      No matching pieces in Label PJ Mittal.
                    </p>
                  ) : (
                    matches.map((prod) => (
                      <div key={prod.id} className="sr-row">
                        <div
                          style={{ cursor: 'pointer', flex: 1 }}
                          onClick={() => {
                            closeModal();
                            navigate(`/product?id=${prod.legacyIndex}`);
                          }}
                        >
                          <div className="bag-name">{prod.title}</div>
                          <div className="bag-price">
                            Look {prod.lookNumber} &middot; {prod.price.formatted}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="ink-btn"
                          style={{ padding: '8px 14px' }}
                          onClick={(e) => {
                            addToCart(prod, { sourceEl: e.currentTarget, openBag: true });
                            closeModal();
                          }}
                        >
                          Add
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}

            {modalType === 'login' && (
              <>
                <p
                  style={{
                    fontSize: 14,
                    lineHeight: 1.65,
                    color: 'var(--mid)',
                    marginBottom: 20,
                  }}
                >
                  Sign in with your Label PJ Mittal client email to access private lookbook archives
                  and salon appointments.
                </p>
                <form
                  id="loginForm"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setLoginMsg('Client pass link sent to your inbox.');
                  }}
                >
                  <input
                    className="search-input"
                    type="email"
                    required
                    placeholder="client@domain.com"
                    aria-label="Client email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                  <button type="submit" className="ink-btn" style={{ width: '100%' }}>
                    Continue
                  </button>
                </form>
                <div className="rsvp-msg" id="loginMsg">
                  {loginMsg}
                </div>
              </>
            )}

            {modalType === 'size-guide' && (
              <div>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--mid)' }}>
                  All Label PJ Mittal silhouettes are cut to European atelier proportions. For bespoke
                  measurements or made-to-measure requests, select your closest size and add a salon
                  note at checkout.
                </p>
                <table className="lpm-size-table">
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Bust</th>
                      <th>Waist</th>
                      <th>Hip</th>
                      <th>Length</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr key={row.size}>
                        <td style={{ fontFamily: 'var(--mono-wide)', fontSize: 10 }}>{row.size}</td>
                        <td>{row.bust}</td>
                        <td>{row.waist}</td>
                        <td>{row.hip}</td>
                        <td>{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
