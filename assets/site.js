(function () {
  const WA = "256726978988";
  const WA_LINK = "https://wa.me/" + WA;
  const SAMPLE_MSG = "Hello Freca E-Services, I would like a free sample and quote for my business.";

  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const mobile = document.getElementById("mobileMenu");
  const backTop = document.getElementById("backTop");
  const faqHello = document.getElementById("faqHello");
  const form = document.getElementById("quoteForm");
  const formError = document.getElementById("formError");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 12);
    backTop.classList.toggle("visible", window.scrollY > 480);
    if (window.scrollY > 80) faqHello.hidden = true;
  }, { passive: true });

  toggle.addEventListener("click", () => {
    const open = mobile.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  mobile.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobile.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const open = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
      if (!open) item.classList.add("open");
    });
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const business = document.getElementById("business").value.trim();
    const service = document.getElementById("service").value;
    const details = document.getElementById("details").value.trim();
    if (!name || !phone || !details) {
      formError.style.display = "block";
      formError.textContent = "Please add your name, WhatsApp number, and a short project note.";
      return;
    }
    formError.style.display = "none";
    let msg = "Hello Freca E-Services, I would like a free sample and quote.\n\n";
    msg += "Name: " + name + "\nWhatsApp: " + phone + "\n";
    if (business) msg += "Business: " + business + "\n";
    if (service) msg += "Interest: " + service + "\n";
    msg += "\n" + details;
    window.open(WA_LINK + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  const panel = document.getElementById("faqPanel");
  const faqBtn = document.getElementById("faqBtn");
  const faqClose = document.getElementById("faqClose");
  const messages = document.getElementById("faqMessages");
  const faqForm = document.getElementById("faqForm");
  const faqInput = document.getElementById("faqInput");
  const chips = document.getElementById("faqChips");

  const answers = [
    {
      keys: ["hello", "hi", "hey", "help"],
      reply: "Hello. I am the Freca E-Services FAQ assistant. Ask about online shops, business websites, the free sample, or how to request a quote."
    },
    {
      keys: ["price", "cost", "quote", "how much", "ugx", "usd", "fee"],
      reply: "Every project is quoted after we understand the work. Request a free sample and quote on WhatsApp. Local clients can be quoted in UGX and international clients in USD, in chat."
    },
    {
      keys: ["sample", "free sample", "preview", "before i pay", "risk"],
      reply: "Yes. We build a custom sample of your own site first, so you can review it before you pay anything. Send a few photos, your offer, and how customers should enquire."
    },
    {
      keys: ["shop", "online shop", "store", "ecommerce", "e-commerce", "catalog"],
      reply: "Online shops are mobile-first catalogs with direct WhatsApp or enquiry ordering. You can choose managed updates from Freca, or a self-managed admin dashboard."
    },
    {
      keys: ["website", "business website", "company site", "site"],
      reply: "Business websites are clean, fast company sites built to turn visitors into enquiries. They work well on phones and are easy to share."
    },
    {
      keys: ["managed", "self-managed", "admin", "dashboard", "update"],
      reply: "For online shops you can choose managed updates, where Freca updates the catalog for you, or a self-managed admin dashboard so you can edit products yourself."
    },
    {
      keys: ["how it works", "process", "steps", "start"],
      reply: "The process is simple: 1) we build a sample first, 2) you review and we refine it, 3) we launch and hand over. Request a free sample and quote to begin."
    },
    {
      keys: ["international", "worldwide", "remote", "africa", "east africa", "where", "location"],
      reply: "Freca E-Services works remotely with growing businesses across Africa and worldwide. The whole project can run on WhatsApp and email, from sample to launch."
    },
    {
      keys: ["contact", "whatsapp", "email", "phone", "reach"],
      reply: "WhatsApp: +256 726 978988. Email: hello@frecaeservices.com. We are available 24/7 and work remotely."
    },
    {
      keys: ["other", "automation", "google", "seo", "visual", "tool"],
      reply: "Alongside shops and websites, we also help with WhatsApp Business automation, Google Business and search visibility, custom web tools, and product and ad visuals."
    },
    {
      keys: ["who", "founder", "fredrick", "freca", "about"],
      reply: "Freca E-Services was founded by Fredrick Mugambe (Freca), a business analyst and software developer. He builds fast, mobile-first online shops and business websites for growing businesses."
    },
    {
      keys: ["time", "how long", "timeline", "turnaround"],
      reply: "A first sample is usually ready quickly after we receive your photos and details. Full launch timing depends on catalog size, revisions, and domain setup. We confirm the timeline with your quote."
    }
  ];

  function addMsg(text, who) {
    const el = document.createElement("div");
    el.className = "msg " + who;
    el.innerHTML = text.replace(/\n/g, "<br>");
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  }

  function replyFor(text) {
    const q = text.toLowerCase();
    const hit = answers.find((item) => item.keys.some((key) => q.includes(key)));
    if (hit) return hit.reply;
    return "I can help with online shops, business websites, the free sample, and quotes. For a project-specific answer, message Freca on WhatsApp at +256 726 978988.";
  }

  function openFaq() {
    panel.classList.add("open");
    faqBtn.setAttribute("aria-expanded", "true");
    faqHello.hidden = true;
    if (!messages.childElementCount) {
      addMsg("Hi, I am the Freca FAQ assistant. Ask about a free sample, online shops, business websites, or how quoting works.", "bot");
    }
    faqInput.focus();
  }
  function closeFaq() {
    panel.classList.remove("open");
    faqBtn.setAttribute("aria-expanded", "false");
  }

  faqBtn.addEventListener("click", () => {
    if (panel.classList.contains("open")) closeFaq();
    else openFaq();
  });
  faqClose.addEventListener("click", closeFaq);
  faqHello.addEventListener("click", openFaq);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeFaq();
  });

  ["Free sample", "Online shops", "How quoting works", "Contact"].forEach((label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.addEventListener("click", () => {
      addMsg(label, "user");
      addMsg(replyFor(label), "bot");
    });
    chips.appendChild(btn);
  });

  faqForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = faqInput.value.trim();
    if (!text) return;
    addMsg(text, "user");
    addMsg(replyFor(text), "bot");
    faqInput.value = "";
  });

  faqHello.hidden = true;

  window.FRECA_WA = WA_LINK + "?text=" + encodeURIComponent(SAMPLE_MSG);
})();
