(function(){
  "use strict";

  var PACKAGES = {
    vpn: [
      { label: "1 လ — 5,000 Ks", pkg: "1 လ", price: "5,000 Ks" },
      { label: "3 လ — 13,000 Ks", pkg: "3 လ", price: "13,000 Ks" },
      { label: "6 လ — 24,000 Ks", pkg: "6 လ", price: "24,000 Ks" }
    ],
    muse: [
      { label: "1B Token — 1,500 Ks", pkg: "1B Token", price: "1,500 Ks" },
      { label: "4B Token — 4,000 Ks", pkg: "4B Token", price: "4,000 Ks" }
    ]
  };
  var NAMES = { vpn: "Outline / V2Ray VPN", muse: "Muse AI Token" };

  var selProduct = document.getElementById("selProduct");
  var selPkg = document.getElementById("selPkg");
  var selAsk = document.getElementById("selAsk");
  var selDevice = document.getElementById("selDevice");
  var fieldPkg = document.getElementById("fieldPkg");
  var fieldAsk = document.getElementById("fieldAsk");
  var fieldDevice = document.getElementById("fieldDevice");
  var msgBox = document.getElementById("msgBox");
  var copyBtn = document.getElementById("copyBtn");
  var copyNote = document.getElementById("copyNote");

  function fillPackages(product, wantedPkg){
    selPkg.innerHTML = "";
    PACKAGES[product].forEach(function(p, i){
      var opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = p.label;
      selPkg.appendChild(opt);
    });
    if (wantedPkg){
      for (var i = 0; i < PACKAGES[product].length; i++){
        if (PACKAGES[product][i].pkg === wantedPkg){ selPkg.value = String(i); break; }
      }
    }
  }

  function renderMessage(){
    var product = selProduct.value;
    var msg;
    if (product === "ask"){
      fieldPkg.hidden = true;
      fieldDevice.hidden = true;
      fieldAsk.hidden = false;
      msg = "မင်္ဂလာပါ NetShop MM ခင်ဗျာ။\n" +
            selAsk.value + " ရနိုင်ပြီလား သိချင်လို့ပါ။\n" +
            "ဈေးနှုန်းနဲ့ warranty လေး ပြောပြပေးပါဦး။";
    } else {
      fieldPkg.hidden = false;
      fieldAsk.hidden = true;
      fieldDevice.hidden = product !== "vpn";
      var p = PACKAGES[product][Number(selPkg.value) || 0];
      msg = "မင်္ဂလာပါ NetShop MM ခင်ဗျာ။\n" +
            NAMES[product] + " (" + p.pkg + ") ကို " + p.price + " နဲ့ မှာချင်ပါတယ်။";
      if (product === "vpn"){
        msg += "\nသုံးမယ့် device က " + selDevice.value + " ပါ။";
      }
      msg += "\nPayment နဲ့ warranty အသေးစိတ်လေး ပြောပြပေးပါဦး။";
    }
    msgBox.textContent = msg;
    copyNote.textContent = "Copy လုပ်ပြီး Messenger မှာ paste ပို့ပါ";
    copyNote.classList.remove("ok");
  }

  selProduct.addEventListener("change", function(){
    if (selProduct.value !== "ask") fillPackages(selProduct.value);
    renderMessage();
  });
  selPkg.addEventListener("change", renderMessage);
  selAsk.addEventListener("change", renderMessage);
  selDevice.addEventListener("change", renderMessage);

  copyBtn.addEventListener("click", function(){
    var text = msgBox.textContent;
    function done(){
      copyNote.textContent = "Copy လုပ်ပြီးပါပြီ — Messenger မှာ paste ပို့လိုက်ပါ ✓";
      copyNote.classList.add("ok");
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    } else { fallback(); }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); }
      catch(e){ copyNote.textContent = "Message ကို ကိုယ်တိုင် select လုပ်ပြီး copy ကူးပါ"; }
      document.body.removeChild(ta);
    }
  });

  /* package toggles on product cards */
  var selectedPkg = { vpn: "1 လ", muse: "4B Token" };
  document.querySelectorAll(".pkg-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      var product = btn.getAttribute("data-product");
      document.querySelectorAll('.pkg-btn[data-product="' + product + '"]').forEach(function(b){
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      selectedPkg[product] = btn.getAttribute("data-pkg");
      document.getElementById("price-" + product).innerHTML =
        btn.getAttribute("data-price") + " <small>Ks</small>";
      document.getElementById("per-" + product).textContent = btn.getAttribute("data-per");
      var save = document.getElementById("save-" + product);
      if (save){
        var s = btn.getAttribute("data-save");
        save.hidden = !s;
        if (s) save.textContent = s;
      }
    });
  });

  /* order / ask buttons jump to builder, preset */
  function gotoBuilder(){
    document.getElementById("order").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  document.querySelectorAll(".order-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      var product = btn.getAttribute("data-order");
      selProduct.value = product;
      fillPackages(product, selectedPkg[product]);
      renderMessage();
      gotoBuilder();
    });
  });
  document.querySelectorAll(".ask-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      selProduct.value = "ask";
      selAsk.value = btn.getAttribute("data-ask");
      renderMessage();
      gotoBuilder();
    });
  });

  /* catalog filter */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll("#productGrid .card");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      filterBtns.forEach(function(b){ b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      var f = btn.getAttribute("data-filter");
      cards.forEach(function(card){
        card.hidden = !(f === "all" || card.getAttribute("data-cat") === f);
      });
    });
  });

  /* reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  fillPackages("vpn");
  renderMessage();
})();
