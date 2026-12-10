import * as React from 'react';
import { useStorefront } from '../../context/StorefrontContext';

export default function CartDrawer() {
  const {
    products,
    cart,
    savedIds,
    drawerOpen,
    drawerMode,
    openDrawer,
    closeDrawer,
    addToCart,
    updateCartQuantity,
    removeCartLine,
    prepareCheckout,
  } = useStorefront();

  const [orderNote, setOrderNote] = React.useState('');

  React.useEffect(() => {
    if (drawerOpen) {
      setOrderNote('');
    }
  }, [drawerOpen, drawerMode]);

  const handleCheckout = () => {
    const res = prepareCheckout();
    if (res.status === 'prepared') {
      setOrderNote(res.message);
    }
  };

  return (
    <>
      <div
        className={`backdrop${drawerOpen ? ' open' : ''}`}
        id="backdrop"
        onClick={closeDrawer}
      />
      <aside
        className={`drawer${drawerOpen ? ' open' : ''}`}
        id="drawer"
        aria-label="Shopping bag and saved pieces"
      >
        <div className="drawer-head">
          <div className="drawer-tabs">
            <button
              type="button"
              className={`drawer-tab${drawerMode === 'bag' ? ' active' : ''}`}
              id="tabBag"
              onClick={() => openDrawer('bag')}
            >
              Bag (<span id="drawerCount">{cart.totalQuantity}</span>)
            </button>
            <button
              type="button"
              className={`drawer-tab${drawerMode === 'saved' ? ' active' : ''}`}
              id="tabSaved"
              onClick={() => openDrawer('saved')}
            >
              Saved (<span id="savedCount">{savedIds.length}</span>)
            </button>
          </div>
          <button
            type="button"
            className="close-x"
            id="closeDrawer"
            aria-label="Close drawer"
            onClick={closeDrawer}
          />
        </div>

        <div className="drawer-body" id="drawerBody">
          {drawerMode === 'bag' ? (
            cart.lines.length === 0 ? (
              <div className="drawer-empty">
                Your shopping bag is currently empty.
                <br />
                Select any piece from the runway rail or collection grid to begin.
              </div>
            ) : (
              cart.lines.map((item) => (
                <div key={item.id} className="bag-row">
                  <div className="bag-thumb">
                    {item.image && <img src={item.image} alt="" data-pic="" />}
                  </div>
                  <div>
                    <div className="bag-name">{item.title}</div>
                    <div className="bag-price">{item.price.formatted}</div>
                    <div className="qty-ctrl">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateCartQuantity(item.id, -1)}
                      >
                        &minus;
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateCartQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="bag-rm"
                    onClick={() => removeCartLine(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )
          ) : savedIds.length === 0 ? (
            <div className="drawer-empty">
              No saved pieces yet.
              <br />
              Use the heart icon on any silhouette piece to curate your wardrobe list.
            </div>
          ) : (
            savedIds.map((idx) => {
              const prod = products.find((p) => p.legacyIndex === idx);
              if (!prod) return null;
              return (
                <div key={prod.id} className="bag-row">
                  <div className="bag-thumb">
                    <img src={prod.featuredImage} alt="" data-pic="" />
                  </div>
                  <div>
                    <div className="bag-name">{prod.title}</div>
                    <div className="bag-price">
                      {prod.price.formatted} &middot; Look {prod.lookNumber}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="ink-btn"
                    style={{ padding: '8px 14px' }}
                    onClick={(e) =>
                      addToCart(prod, {
                        sourceEl: e.currentTarget,
                        openBag: true,
                      })
                    }
                  >
                    Add
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div
          className="drawer-foot"
          id="drawerFoot"
          style={{ display: drawerMode === 'bag' ? 'block' : 'none' }}
        >
          <div className="sub-row">
            <span className="sub-lbl">Estimated Total</span>
            <span className="sub-val" id="bagTotal">
              {cart.subtotal.formatted}
            </span>
          </div>
          <button
            type="button"
            className="ink-btn"
            style={{ width: '100%' }}
            id="checkoutBtn"
            onClick={handleCheckout}
          >
            Request Private Order
          </button>
          <div className="order-note" id="orderNote">
            {orderNote}
          </div>
        </div>
      </aside>
    </>
  );
}
