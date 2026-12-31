(function () {
  'use strict';

  const formatKRW = (amount) => `${Number(amount).toLocaleString('ko-KR')}원`;

  // State
  const cart = [];
  const subState = {
    cadence: '2주마다',
    bags: 1,
    profile: '배전사 추천 (계절 단일 원산지)',
    grind: '홀빈',
  };

  // Elements
  const cartOpenBtn = document.getElementById('cart-open-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const cartCountEl = document.getElementById('cart-count');
  const cartItemsEl = document.getElementById('cart-items');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartShippingEl = document.getElementById('cart-shipping');
  const cartTotalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  const checkoutNotice = document.getElementById('checkout-notice');

  const subSummaryDesc = document.getElementById('sub-summary-desc');
  const subNextDateEl = document.getElementById('sub-next-date');
  const subPriceEl = document.getElementById('sub-price');
  const addSubBtn = document.getElementById('add-sub-btn');

  // Compute upcoming Tuesday roast date
  function getNextTuesdayLabel() {
    const now = new Date();
    const day = now.getDay(); // 0=Sun, 2=Tue
    let diff = (2 - day + 7) % 7;
    if (diff === 0 && now.getHours() >= 7) {
      diff = 7;
    }
    const target = new Date(now);
    target.setDate(now.getDate() + diff);
    const month = target.getMonth() + 1;
    const date = target.getDate();
    return `다음 배전 및 발송 예정: ${month}월 ${date}일 (화) 오후 출고`;
  }

  if (subNextDateEl) {
    subNextDateEl.textContent = getNextTuesdayLabel();
  }

  // Bean Catalog Controls
  document.querySelectorAll('.bean-item').forEach((item) => {
    const state = {
      weight: '200g',
      grind: '홀빈',
    };

    const priceDisplay = item.querySelector('[data-price-display]');
    const getUnitPrice = () =>
      state.weight === '500g'
        ? Number(item.getAttribute('data-price-500'))
        : Number(item.getAttribute('data-price-200'));

    item.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.opt;
        const val = btn.dataset.val;
        state[key] = val;

        const group = btn.closest('.option-group');
        group.querySelectorAll('.opt-btn').forEach((sibling) => {
          const active = sibling === btn;
          sibling.classList.toggle('is-active', active);
          sibling.setAttribute('aria-pressed', String(active));
        });

        priceDisplay.textContent = formatKRW(getUnitPrice());
      });
    });

    const addBtn = item.querySelector('.add-bean-btn');
    addBtn.addEventListener('click', () => {
      const unitPrice = getUnitPrice();
      const key = `bean-${item.dataset.beanId}-${state.weight}-${state.grind}`;
      addToCart({
        key,
        name: item.dataset.name,
        meta: `${state.weight} · ${state.grind}`,
        price: unitPrice,
        isSubscription: false,
      });
      openDrawer();
    });
  });

  // Subscription Configurator
  function getSubscriptionPrice() {
    // 10% subscription discount off 200g average single-origin price, free shipping included
    return subState.bags === 2 ? 32000 : 16500;
  }

  function renderSubscriptionSummary() {
    const bagText = subState.bags === 2 ? '200g × 2봉' : '200g × 1봉';
    subSummaryDesc.textContent = `${subState.cadence} · ${bagText} · ${subState.profile} · ${subState.grind}`;
    subPriceEl.textContent = formatKRW(getSubscriptionPrice());
  }

  document.querySelectorAll('[data-sub-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.subKey;
      const rawVal = btn.dataset.subVal;
      subState[key] = key === 'bags' ? Number(rawVal) : rawVal;

      const group = btn.closest('.sub-choices');
      group.querySelectorAll('[data-sub-key]').forEach((sibling) => {
        const active = sibling === btn;
        sibling.classList.toggle('is-active', active);
        sibling.setAttribute('aria-pressed', String(active));
      });

      renderSubscriptionSummary();
    });
  });

  addSubBtn.addEventListener('click', () => {
    const bagText = subState.bags === 2 ? '200g × 2봉' : '200g × 1봉';
    const key = `sub-${subState.cadence}-${subState.bags}-${subState.profile}-${subState.grind}`;
    addToCart({
      key,
      name: `정기구독 (${subState.cadence})`,
      meta: `${bagText} · ${subState.profile} · ${subState.grind}`,
      price: getSubscriptionPrice(),
      isSubscription: true,
    });
    openDrawer();
  });

  // Cart Operations
  function addToCart(entry) {
    const existing = cart.find((c) => c.key === entry.key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...entry, qty: 1 });
    }
    checkoutNotice.textContent = '';
    renderCart();
  }

  function updateQty(key, delta) {
    const idx = cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    checkoutNotice.textContent = '';
    renderCart();
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = String(totalCount);

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="cart-empty">담긴 원두가 없습니다.</p>';
      cartSubtotalEl.textContent = '0원';
      cartShippingEl.textContent = '0원';
      cartTotalEl.textContent = '0원';
      checkoutBtn.disabled = true;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item" data-key="${item.key}">
        <div class="cart-item-top">
          <span class="cart-item-name">${item.name}</span>
          <span class="mono">${formatKRW(item.price * item.qty)}</span>
        </div>
        <div class="cart-item-meta">${item.meta}</div>
        <div class="cart-item-bottom">
          <div class="qty-box">
            <button type="button" class="qty-btn" data-action="dec" aria-label="수량 감소">−</button>
            <span class="qty-num mono">${item.qty}</span>
            <button type="button" class="qty-btn" data-action="inc" aria-label="수량 증가">+</button>
          </div>
          <button type="button" class="remove-btn" data-action="remove">삭제</button>
        </div>
      </div>`
      )
      .join('');

    cartItemsEl.querySelectorAll('.cart-item').forEach((row) => {
      const key = row.dataset.key;
      row.querySelector('[data-action="dec"]').addEventListener('click', () => updateQty(key, -1));
      row.querySelector('[data-action="inc"]').addEventListener('click', () => updateQty(key, 1));
      row.querySelector('[data-action="remove"]').addEventListener('click', () => {
        const idx = cart.findIndex((c) => c.key === key);
        if (idx !== -1) {
          cart.splice(idx, 1);
          renderCart();
        }
      });
    });

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const hasSub = cart.some((item) => item.isSubscription);
    const shipping = subtotal >= 40000 || hasSub ? 0 : 3000;

    cartSubtotalEl.textContent = formatKRW(subtotal);
    cartShippingEl.textContent = shipping === 0 ? '무료' : formatKRW(shipping);
    cartTotalEl.textContent = formatKRW(subtotal + shipping);
    checkoutBtn.disabled = false;
  }

  // Drawer Controls
  function openDrawer() {
    cartDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    cartCloseBtn.focus();
  }

  function closeDrawer() {
    cartDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
    cartOpenBtn.focus();
  }

  cartOpenBtn.addEventListener('click', openDrawer);
  cartCloseBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !cartDrawer.hidden) {
      closeDrawer();
    }
  });

  checkoutBtn.addEventListener('click', () => {
    checkoutNotice.textContent =
      '주문 내역이 임시 확인되었습니다. 실제 결제는 연동되지 않은 정적 안내 페이지입니다.';
  });

  renderSubscriptionSummary();
  renderCart();
})();
