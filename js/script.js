document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  setTimeout(() => $(".loader")?.classList.add("hide"), 350);
  $(".menu-toggle")?.addEventListener("click", () =>
    $(".nav-links").classList.toggle("open"),
  );
  $$(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => $(".nav-links").classList.remove("open")),
  );
  const top = $(".scroll-top");
  window.addEventListener("scroll", () =>
    top?.classList.toggle("show", scrollY > 400),
  );
  top?.addEventListener("click", () =>
    scrollTo({ top: 0, behavior: "smooth" }),
  );
  const observer = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
    { threshold: 0.12 },
  );
  $$(".reveal").forEach((e) => observer.observe(e));
  $$("[data-count]").forEach((el) => {
    let done = false;
    el.classList.add("counter");
    const ob = new IntersectionObserver((x) =>
      x.forEach((v) => {
        if (v.isIntersecting && !done) {
          done = true;
          let end = +el.dataset.count,
            n = 0,
            step = Math.ceil(end / 55),
            t = setInterval(() => {
              n += step;
              if (n >= end) {
                el.textContent = end + "+";
                clearInterval(t);
              } else el.textContent = n;
            }, 25);
        }
      }),
    );
    ob.observe(el);
  });
  let cards = $$(".menu-card"),
    active = "all";
  function filter() {
    let q = $("#menuSearch")?.value.toLowerCase() || "",
      sort = $("#sortMenu")?.value || "";
    cards.forEach((c) =>
      c.classList.toggle(
        "hidden",
        !(
          (active === "all" || c.dataset.category === active) &&
          (c.dataset.name || "").toLowerCase().includes(q)
        ),
      ),
    );
    let grid = $(".menu-grid");
    if (grid && sort) {
      let a = [...cards].sort((x, y) =>
        sort === "low"
          ? +x.dataset.price - +y.dataset.price
          : sort === "high"
            ? +y.dataset.price - +x.dataset.price
            : +y.dataset.popular - +x.dataset.popular,
      );
      a.forEach((c) => grid.append(c));
    }
  }
  $$(".filter-btn").forEach((b) =>
    b.addEventListener("click", () => {
      active = b.dataset.filter;
      $$(".filter-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      filter();
    }),
  );
  $("#menuSearch")?.addEventListener("input", filter);
  $("#sortMenu")?.addEventListener("change", filter);
  let slides = $$(".slide"),
    dots = $$(".dot"),
    idx = 0;
  function show(n) {
    if (!slides.length) return;
    idx = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === idx));
    dots.forEach((d, i) => d.classList.toggle("active", i === idx));
  }
  dots.forEach((d, i) => d.addEventListener("click", () => show(i)));
  if (slides.length) setInterval(() => show(idx + 1), 5500);
  $$(".gallery-item").forEach((x) =>
    x.addEventListener("click", () => {
      let im = x.querySelector("img");
      $(".lightbox img").src = im.src;
      $(".lightbox img").alt = im.alt;
      $(".lightbox").classList.add("open");
    }),
  );
  $$(".lightbox, .lightbox button").forEach((x) =>
    x.addEventListener("click", (e) => {
      if (e.target === x || e.target.tagName === "BUTTON")
        $(".lightbox").classList.remove("open");
    }),
  );
  $$(".faq-q").forEach((q) =>
    q.addEventListener("click", () => q.parentElement.classList.toggle("open")),
  );
  function validate(form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      form
        .querySelectorAll("input[required],textarea[required],select[required]")
        .forEach((i) => {
          let ok = i.checkValidity();
          i.style.borderColor = ok ? "#d9ccc2" : "#c00000";
          if (!ok) valid = false;
        });
      let msg = form.querySelector(".form-message");
      if (valid) {
        msg.textContent = "Thank you! Your message has been received.";
        msg.style.color = "#18713a";
        form.reset();
      } else {
        msg.textContent = "Please complete the highlighted fields correctly.";
        msg.style.color = "#8b0000";
      }
    });
  }
  $$("form.validate").forEach(validate);
});

// KEV's Kitchen order basket and checkout flow.
document.addEventListener("DOMContentLoaded", () => {
  document.title = document.title.replace("Taste Haven", "KEV's Kitchen");
  document.querySelectorAll(".brand").forEach((brand) => {
    brand.innerHTML = '<i class="fa-solid fa-utensils"></i> KEV\'s Kitchen';
  });
  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);
  textNodes.forEach((node) => {
    if (!node.parentElement.closest("script, style") && node.nodeValue.includes("Taste Haven")) {
      node.nodeValue = node.nodeValue.replaceAll("Taste Haven", "KEV's Kitchen");
    }
  });
  document.head.insertAdjacentHTML("beforeend", `<style>
    .nav{gap:.7rem}.nav-cart{border:0;background:var(--red);color:#fff;border-radius:20px;padding:.48rem .85rem;font:700 .83rem 'DM Sans',sans-serif;cursor:pointer;margin-left:auto;white-space:nowrap;flex-shrink:0}.nav-cart .cart-count{background:var(--gold);color:#221706;border-radius:50%;padding:.1rem .36rem;margin-left:.25rem}.checkout-overlay{position:fixed;inset:0;z-index:150;background:#111827a8;display:none;place-items:center;padding:20px}.checkout-overlay.open{display:grid}.checkout-box{width:min(100%,1000px);min-height:480px;display:grid;grid-template-columns:38% 62%;overflow:hidden;border-radius:14px;background:#fff;box-shadow:0 25px 70px #0006}.order-summary{background:#111827;color:#fff;padding:2.3rem}.checkout-content{padding:2.2rem;position:relative}.checkout-close{position:absolute;right:18px;top:13px;border:0;background:none;font-size:1.7rem;cursor:pointer}.checkout-eyebrow{color:var(--gold);font-size:.65rem;letter-spacing:.16em;font-weight:700;text-transform:uppercase}.checkout-line{display:flex;justify-content:space-between;gap:.5rem;border-bottom:1px solid #ffffff18;padding:1rem 0;font-size:.88rem}.checkout-total{display:flex;justify-content:space-between;padding:1rem 0;color:var(--gold);font-weight:700}.delivery-options{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin:1.1rem 0}.delivery-option{border:1px solid #e8e0d8;background:#fff;border-radius:6px;padding:.9rem;cursor:pointer;text-align:center;font-size:.8rem}.delivery-option.active{background:#111827;color:#fff}.estimate{padding:.8rem 1rem;background:#fff5d8;color:#7d5f11;border-radius:6px;font-size:.82rem;margin-bottom:1rem}.order-form{display:grid;grid-template-columns:1fr 1fr;gap:.8rem}.order-form .wide{grid-column:1/-1}.order-form input,.order-form textarea{width:100%;border:1px solid #e6ddd5;border-radius:4px;padding:.7rem;font:inherit;font-size:.8rem}.place-order{width:100%;margin-top:1rem;background:var(--gold);border-color:var(--gold);color:#201600}.confirmation{display:none;text-align:center;max-width:390px;margin:4rem auto}.confirmation.show{display:block}.confirmation .check{display:grid;place-items:center;margin:auto auto 1rem;width:50px;height:50px;background:#fff4d6;color:#c89a19;border-radius:50%;font-size:1.5rem}.confirmation-details{text-align:left;background:#fff8e7;padding:1rem;border-radius:7px;font-size:.8rem}.confirmation-details p{display:flex;justify-content:space-between;margin:.45rem 0}.confirmation-details span:last-child{font-weight:700}@media(max-width:800px){.nav{gap:.35rem}.nav-cart{margin-left:auto;padding:.42rem .65rem}.nav .brand{font-size:1.3rem}.nav-cart{font-size:0}.nav-cart i{font-size:.95rem}.nav-cart .cart-count{font-size:.7rem}}@media(max-width:700px){.checkout-box{grid-template-columns:1fr;max-height:90vh;overflow:auto}.order-summary{padding:1.5rem}.checkout-content{padding:1.6rem}.order-form{grid-template-columns:1fr}.order-form .wide{grid-column:auto}}</style>`);
  let cart = JSON.parse(localStorage.getItem("kevsKitchenCart") || localStorage.getItem("tasteHavenCart") || "[]"), mode = "delivery";
  const money = (n) => "₦" + n.toLocaleString();
  const nav = document.querySelector(".nav");
  nav.querySelector(".menu-toggle").insertAdjacentHTML("beforebegin", '<button class="nav-cart" aria-label="Open order"><i class="fa-solid fa-bag-shopping"></i> Cart <span class="cart-count">0</span></button>');
  document.body.insertAdjacentHTML("beforeend", `<div class="checkout-overlay"><section class="checkout-box"><aside class="order-summary"><span class="checkout-eyebrow">Your order</span><h2>Order Summary</h2><div class="checkout-items"></div><div class="checkout-total">Total <span>₦0</span></div><button class="btn alt edit-order">← Edit Order</button></aside><div class="checkout-content"><button class="checkout-close" aria-label="Close">×</button><div class="checkout-step"><h3>Delivery Details</h3><div class="delivery-options"><button class="delivery-option active" data-mode="delivery"><i class="fa-solid fa-truck"></i><br>Delivery</button><button class="delivery-option" data-mode="pickup"><i class="fa-solid fa-bag-shopping"></i><br>Pickup</button></div><div class="estimate"><i class="fa-regular fa-clock"></i> Estimated delivery time: <strong>35–45 minutes</strong></div><form class="order-form"><input required name="name" placeholder="Full name"><input required name="phone" placeholder="Phone number"><input class="wide address" required name="address" placeholder="Street address, apartment / unit"><input placeholder="City"><input placeholder="State"><textarea class="wide" placeholder="Delivery instructions (optional)"></textarea><button class="btn place-order">Place Order</button></form></div><div class="confirmation"><div class="check"><i class="fa-solid fa-check"></i></div><h3>Order confirmed</h3><p>Thank you — your food is being prepared. We'll have it with you shortly.</p><div class="confirmation-details"></div><button class="btn back-home">Back to Home</button></div></div></section></div>`);
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  function render(){const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0),count=cart.reduce((sum,item)=>sum+item.quantity,0);$(".cart-count").textContent=count;$(".checkout-items").innerHTML=cart.length?cart.map((item,index)=>`<div class="checkout-line"><span>${item.name}<br><small>Qty ${item.quantity}</small></span><span>${money(item.price*item.quantity)} <button data-remove="${index}" style="border:0;background:none;color:#d4af37;cursor:pointer">×</button></span></div>`).join(""):'<p>Your basket is empty.</p>';$(".checkout-total span").textContent=money(total);localStorage.setItem("kevsKitchenCart",JSON.stringify(cart));$$("[data-remove]").forEach(button=>button.onclick=()=>{cart.splice(+button.dataset.remove,1);render()});}
  render();
  $(".nav-cart").onclick=()=>$(".checkout-overlay").classList.add("open");
  $(".checkout-close").onclick=()=>$(".checkout-overlay").classList.remove("open");
  $(".edit-order").onclick=()=>$(".checkout-overlay").classList.remove("open");
  $$(".delivery-option").forEach(button=>button.onclick=()=>{mode=button.dataset.mode;$$(".delivery-option").forEach(x=>x.classList.toggle("active",x===button));$(".estimate").innerHTML=mode==='delivery'?'<i class="fa-regular fa-clock"></i> Estimated delivery time: <strong>35–45 minutes</strong>':'<i class="fa-regular fa-clock"></i> Your order will be ready in <strong>20–25 minutes</strong>';$(".address").required=mode==='delivery';$(".address").style.display=mode==='delivery'?'block':'none';});
  $(".order-form").onsubmit=e=>{e.preventDefault();if(!cart.length){alert("Please add a meal to your order first.");return;}const data=new FormData(e.target),total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);$(".checkout-step").style.display='none';$(".confirmation").classList.add('show');$(".confirmation-details").innerHTML=`<p><span>Order number</span><span>#KK-${Math.floor(1000+Math.random()*9000)}</span></p><p><span>Name</span><span>${data.get('name')}</span></p><p><span>${mode==='delivery'?'Deliver to':'Collection'}</span><span>${mode==='delivery'?data.get('address'):'KEV\'s Kitchen'}</span></p><p><span>Order total</span><span>${money(total)}</span></p>`;cart=[];localStorage.setItem("kevsKitchenCart",'[]');render();};
  $(".back-home").onclick=()=>location.href='index.html';
  $$(".menu-card .btn").forEach(button=>button.addEventListener("click",()=>{const card=button.closest('.menu-card'),existing=cart.find(item=>item.name===card.dataset.name);if(existing)existing.quantity++;else cart.push({name:card.dataset.name,price:Number(card.dataset.price),quantity:1});render();button.textContent='Added!';setTimeout(()=>button.textContent='Order Now',1000);}));
});

// Success pop-ups for reservation and contact submissions.
document.addEventListener("DOMContentLoaded", () => {
  const isReservation = location.pathname.toLowerCase().includes("reservations.html");
  const isContact = location.pathname.toLowerCase().includes("contact.html");
  if (!isReservation && !isContact) return;

  document.head.insertAdjacentHTML("beforeend", `<style>
    .success-overlay{position:fixed;inset:0;z-index:220;background:rgba(20,12,10,.6);display:none;place-items:center;padding:20px}.success-overlay.show{display:grid}.success-modal{width:min(430px,100%);background:#fff;border-radius:14px;padding:2.5rem 2rem;text-align:center;box-shadow:0 25px 65px #0005;animation:successIn .28s ease-out}.success-icon{display:grid;place-items:center;width:62px;height:62px;margin:0 auto 1rem;border-radius:50%;background:#fff4d6;color:#c59212;font-size:1.8rem}.success-modal p{color:#70665e;margin-bottom:1.5rem}@keyframes successIn{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}</style>`);
  const modalText = isReservation ? { title: "Table Reserved!", message: "Thank you for your reservation. We look forward to welcoming you to KEV's Kitchen." } : { title: "Message Received!", message: "Thank you for getting in touch. Our team will respond as soon as possible." };
  document.body.insertAdjacentHTML("beforeend", `<div class="success-overlay" role="dialog" aria-modal="true" aria-label="Submission confirmation"><div class="success-modal"><div class="success-icon"><i class="fa-solid fa-check"></i></div><h2>${modalText.title}</h2><p>${modalText.message}</p><button class="btn success-close">Continue</button></div></div>`);
  const form = document.querySelector(".form-layout form.validate"), overlay = document.querySelector(".success-overlay");
  form?.addEventListener("submit", () => {
    if (form.checkValidity()) setTimeout(() => overlay.classList.add("show"), 0);
  }, true);
  document.querySelector(".success-close").onclick = () => overlay.classList.remove("show");
  overlay.onclick = (event) => { if (event.target === overlay) overlay.classList.remove("show"); };
});

// Legacy cart retained below for reference; replaced by the checkout experience.
if (false) document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector(".menu-grid")) return;
  document.head.insertAdjacentHTML(
    "beforeend",
    `<style>.cart-toggle{position:fixed;right:22px;bottom:75px;z-index:46;border:0;border-radius:24px;background:#d4af37;color:#241900;padding:.68rem 1rem;font-weight:700;box-shadow:0 14px 35px rgba(62,35,20,.22);cursor:pointer}.cart-count{display:inline-grid;place-items:center;margin-left:.35rem;background:#8b0000;color:#fff;border-radius:50%;min-width:20px;height:20px;font-size:.72rem}.cart-panel{position:fixed;right:22px;bottom:126px;z-index:60;width:min(355px,calc(100vw - 44px));max-height:65vh;overflow:auto;background:#fff;border-radius:11px;box-shadow:0 18px 50px #0004;padding:1.3rem;display:none}.cart-panel.open{display:block}.cart-line,.cart-total{display:flex;justify-content:space-between;gap:.8rem;border-bottom:1px solid #eee2d9;padding:.75rem 0;font-size:.9rem}.cart-total{font-weight:700;font-size:1.1rem;border:0}.cart-line button{border:0;background:none;color:#8b0000;cursor:pointer;font-size:1rem}.cart-actions{display:flex;gap:.6rem}.cart-actions .btn{flex:1;padding:.65rem}.empty-cart{color:#70665e;text-align:center;padding:1rem}</style>`,
  );
  let cart = JSON.parse(localStorage.getItem("tasteHavenCart") || "[]");
  const money = (n) => "₦" + n.toLocaleString();
  document.body.insertAdjacentHTML(
    "beforeend",
    '<button class="cart-toggle" aria-label="Open cart"><i class="fa-solid fa-bag-shopping"></i> Cart <span class="cart-count">0</span></button><aside class="cart-panel" aria-label="Shopping cart"><h3>Your Order</h3><div class="cart-items"></div><div class="cart-total">Total <span>₦0</span></div><div class="cart-actions"><button class="btn clear-cart">Clear</button><button class="btn gold checkout">Checkout</button></div></aside>',
  );
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    panel = $(".cart-panel");
  function render() {
    const total = cart.reduce((s, x) => s + x.price * x.quantity, 0),
      count = cart.reduce((s, x) => s + x.quantity, 0);
    $(".cart-count").textContent = count;
    $(".cart-items").innerHTML = cart.length
      ? cart
          .map(
            (x, i) =>
              `<div class="cart-line"><span>${x.name} × ${x.quantity}</span><span>${money(x.price * x.quantity)} <button data-remove="${i}" aria-label="Remove ${x.name}">×</button></span></div>`,
          )
          .join("")
      : '<p class="empty-cart">Your cart is waiting for something delicious.</p>';
    $(".cart-total span").textContent = money(total);
    localStorage.setItem("tasteHavenCart", JSON.stringify(cart));
    $$("[data-remove]").forEach(
      (b) =>
        (b.onclick = () => {
          cart.splice(+b.dataset.remove, 1);
          render();
        }),
    );
  }
  render();
  $(".cart-toggle").onclick = () => panel.classList.toggle("open");
  $(".clear-cart").onclick = () => {
    cart = [];
    render();
  };
  $(".checkout").onclick = () => {
    if (cart.length)
      alert(
        "Your order is ready for checkout. Connect a payment provider here to accept live payments.",
      );
  };
  $$(".menu-card .btn").forEach((button) =>
    button.addEventListener("click", () => {
      const card = button.closest(".menu-card"),
        name = card.dataset.name,
        price = Number(card.dataset.price),
        existing = cart.find((item) => item.name === name);
      if (existing) existing.quantity++;
      else cart.push({ name, price, quantity: 1 });
      render();
      button.textContent = "Added!";
      setTimeout(() => (button.textContent = "Order Now"), 1100);
    }),
  );
});
