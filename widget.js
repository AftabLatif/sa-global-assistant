/* SA Global Assistant - floating embed widget v1.0 (8 Dec 2026)
   One file, no dependencies. Embed on any page with:
     <script src="https://aftablatif.github.io/sa-global-assistant/widget.js"></script>
   Shows a floating bubble (bottom-right). Click opens the chat panel; the
   input sits pinned at the panel bottom so it is always visible.
   Answers come only from the 26 FAQs below (same data as index.html).
   Data mirror note: when FAQs change, update BOTH this file and the
   faq-data block in index.html, then re-publish. */
(function () {
  if (window.__sgaWidgetLoaded) return;
  window.__sgaWidgetLoaded = true;
  if (document.getElementById("sga-widget-host")) return;

  var SGA_FAQ = {
    "fallback": "I don't have that answer yet - please contact us on WhatsApp 0321 4331638 and we'll help you directly.",
    "faqs": [
      {"answer": "FitLife Zone is a free fitness blog with science-backed advice on weight loss, muscle building, home workouts, nutrition, sleep and recovery. Every article is practical and easy to follow - no crash diets, no miracle claims.", "category": "FitLife Zone", "id": "fitlife-what", "keywords": ["fitlife", "blog", "fitness"], "question": "What is FitLife Zone?", "source": "https://fitlifezoneofficial.blogspot.com/p/about-us.html"},
      {"answer": "Yes - all FitLife Zone articles are free to read. There is no sign-up and no payment.", "category": "FitLife Zone", "id": "fitlife-free", "keywords": ["fitlife", "free", "cost", "read"], "question": "Is FitLife Zone free to read?", "source": "https://fitlifezoneofficial.blogspot.com/"},
      {"answer": "FitLife Zone was started in April 2025 by Muhammad Aftab Latif, who has been training since 2016. He writes about the same practical habits he follows himself: strength training, walking, balanced eating and better sleep.", "category": "FitLife Zone", "id": "fitlife-author", "keywords": ["author", "writes", "founder", "who", "aftab"], "question": "Who writes FitLife Zone?", "source": "https://fitlifezoneofficial.blogspot.com/p/about-us.html"},
      {"answer": "FitLife Zone covers weight loss, muscle building, home workouts, nutrition and healthy diet plans, sleep and recovery - with workout plans for beginners to advanced.", "category": "FitLife Zone", "id": "fitlife-topics", "keywords": ["topics", "cover", "articles", "about", "subjects"], "question": "What topics does FitLife Zone cover?", "source": "https://fitlifezoneofficial.blogspot.com/p/about-us.html"},
      {"answer": "Yes - FitLife Zone covers home workouts, and its workout plans range from beginners to advanced, so you can train at home without a gym.", "category": "FitLife Zone", "id": "fitlife-home", "keywords": ["home", "workout", "exercise", "gym"], "question": "Can I do FitLife Zone workouts at home?", "source": "https://fitlifezoneofficial.blogspot.com/p/about-us.html"},
      {"answer": "Yes - FitLife Zone publishes nutrition articles and healthy diet plans as part of its weight-loss coverage. The content is educational only and is not medical advice.", "category": "FitLife Zone", "id": "fitlife-diet", "keywords": ["diet", "nutrition", "food", "meal", "eating"], "question": "Does FitLife Zone have diet plans?", "source": "https://fitlifezoneofficial.blogspot.com/p/about-us.html"},
      {"answer": "No - FitLife Zone content is for educational purposes only and is not medical advice. Always consult a qualified healthcare professional before starting any diet or exercise program.", "category": "FitLife Zone", "id": "fitlife-medical", "keywords": ["medical", "doctor", "advice", "health", "safe"], "question": "Is FitLife Zone advice medical advice?", "source": "https://fitlifezoneofficial.blogspot.com/p/about-us.html"},
      {"answer": "Yes - all of our free online tools (image compressor, PDF tools, calculators, word counter and more) are free to use. No sign-up and no payment is needed.", "category": "Free Tools", "id": "tools-free", "keywords": ["tools", "free", "cost", "price", "charge", "pay"], "question": "Are your online tools free?", "source": "https://freecompressimages.blogspot.com/p/free-image-compressor-compress-jpg-png.html"},
      {"answer": "No - the tools run in your own browser. Your images and PDFs are processed on your own device and are not uploaded to any server.", "category": "Free Tools", "id": "tools-privacy", "keywords": ["upload", "privacy", "files", "server", "safe", "secure", "data"], "question": "Are my files uploaded when I use your tools?", "source": "https://freecompressimages.blogspot.com/p/free-image-compressor-compress-jpg-png.html"},
      {"answer": "Open the Free Image Compressor, upload a JPG or PNG image, choose a quality from 10 to 95 (default 80), optionally resize it, then download. One image downloads directly; two or more download as a ZIP. BMP output is supported; GIF output is not available.", "category": "Free Tools", "id": "tool-compressor", "keywords": ["compress", "image", "jpg", "png", "photo", "reduce size", "image compressor"], "question": "How do I compress an image?", "source": "https://freecompressimages.blogspot.com/p/free-image-compressor-compress-jpg-png.html"},
      {"answer": "Open the Free PDF Merge & Split tool, add your PDF files to merge them into one PDF, or split a PDF into separate pages. It is free and works in your browser.", "category": "Free Tools", "id": "tool-pdf", "keywords": ["pdf", "merge", "split", "combine"], "question": "How do I merge or split a PDF?", "source": "https://freepdfmergesplit.blogspot.com/p/free-pdf-merge-split-merge-or-split-pdf.html"},
      {"answer": "Open the Free BMI Calculator, enter your height and weight, and it shows your BMI and its category - for example 175 cm and 70 kg gives a BMI of 22.9, which is Normal.", "category": "Free Tools", "id": "tool-bmi", "keywords": ["bmi", "calculate", "body mass", "weight", "height"], "question": "How do I calculate my BMI?", "source": "https://free-bmi-age-emi-calculator.blogspot.com/p/free-bmi-age-loan-calculator-online.html"},
      {"answer": "Open the Free Age Calculator, enter your date of birth (day, month and year), and it shows your exact age in years, months and days.", "category": "Free Tools", "id": "tool-age", "keywords": ["age", "calculate", "birthday", "date of birth", "old"], "question": "How do I calculate my age?", "source": "https://free-bmi-age-emi-calculator.blogspot.com/p/free-bmi-age-loan-calculator-online.html"}
    ]
  };

  SGA_FAQ.faqs.push(
      {"answer": "Open the Free Loan EMI Calculator, enter the loan amount, interest rate and number of months, and it shows your monthly EMI - for example 100,000 at 10% for 12 months gives an EMI of 8,791.59.", "category": "Free Tools", "id": "tool-emi", "keywords": ["emi", "loan", "interest", "monthly payment", "calculate"], "question": "How do I calculate a loan EMI?", "source": "https://free-bmi-age-emi-calculator.blogspot.com/p/free-bmi-age-loan-calculator-online.html"},
      {"answer": "The Free Word Counter counts words, characters (with and without spaces), sentences and paragraphs, and shows reading and speaking time for your text.", "category": "Free Tools", "id": "tool-wordcounter", "keywords": ["word counter", "words", "characters", "count words", "sentences"], "question": "What does the Word Counter count?", "source": "https://free-word-counter-online-tool.blogspot.com/p/free-word-counter-count-words.html"},
      {"answer": "Open the Free Image Resize & Convert tool, upload your image, set the new size (exact dimensions or keep the aspect ratio), and optionally convert it to another format such as JPEG, then download it.", "category": "Free Tools", "id": "tool-resize", "keywords": ["resize", "image", "dimensions", "convert image", "image resize"], "question": "How do I resize an image?", "source": "https://free-image-resize-convert.blogspot.com/p/free-image-resize-convert-resize.html"},
      {"answer": "Open the Free Unit Converter, pick one of its 7 categories (such as length, weight or temperature), enter a value and it converts it - for example 100 cm = 1 m, 32 °F = 0 °C, and 1 kg = 2.204623 lb.", "category": "Free Tools", "id": "tool-unit", "keywords": ["unit converter", "convert", "units", "cm", "celsius", "fahrenheit", "kg"], "question": "How do I convert units?", "source": "https://free-unit-converter-online.blogspot.com/p/free-unit-converter-convert-length.html"},
      {"answer": "Open the Free QR & Barcode Generator, type your link or text for a QR code, or a number for a CODE128 barcode, and download it as a PNG image.", "category": "Free Tools", "id": "tool-qr", "keywords": ["qr code", "barcode", "qr", "code128", "scan"], "question": "How do I create a QR code or barcode?", "source": "https://free-qr-barcode-generator.blogspot.com/p/free-qr-code-barcode-generator-create.html"},
      {"answer": "Open the Free Colour Palette Generator, pick a base colour and a style (such as Analogous, Complementary or Triadic), and click any swatch to copy its hex code.", "category": "Free Tools", "id": "tool-palette", "keywords": ["colour palette", "color palette", "palette", "colours", "colors", "hex"], "question": "How do I create a colour palette?", "source": "https://free-colour-palette-generator.blogspot.com/p/free-colour-palette-generator-create.html"},
      {"answer": "Open the Free Typing Test, press Start Test and type the passage for 60 seconds. It shows your live WPM and accuracy as you type.", "category": "Free Tools", "id": "tool-typing", "keywords": ["typing test", "typing", "wpm", "speed", "accuracy"], "question": "How does the Typing Test work?", "source": "https://free-typing-test-online1.blogspot.com/p/free-typing-test-check-your-typing.html"},
      {"answer": "Open the Free Password Generator, move the slider to set the length and tick the character types you want (letters, digits, symbols). It creates a strong random password and shows its strength and entropy, and you can copy it with one click.", "category": "Free Tools", "id": "tool-password", "keywords": ["password generator", "password", "strong password", "random password"], "question": "How do I create a strong password?", "source": "https://free-password-generator-app.blogspot.com/p/free-password-generator-create-strong.html"},
      {"answer": "Open the Free JSON Formatter, paste your JSON and click Format / Beautify. Valid JSON is shown pretty-printed, and invalid JSON gets an error message with the approximate line and column.", "category": "Free Tools", "id": "tool-json", "keywords": ["json formatter", "json", "format json", "validate json", "beautify"], "question": "How do I format JSON?", "source": "https://free-json-formatter-online.blogspot.com/p/free-json-formatter-format-validate.html"},
      {"answer": "SA Global Enterprises offers Umrah packages, visa guidance, air ticketing, and jobs and study-abroad guidance. It serves clients worldwide.", "category": "SA Global Enterprises", "id": "sa-services", "keywords": ["sa global", "services", "travel", "agency", "what do you do"], "question": "What services does SA Global Enterprises offer?", "source": "https://wa.me/923214331638"},
      {"answer": "You can contact SA Global Enterprises on WhatsApp at 0321 4331638.", "category": "SA Global Enterprises", "id": "sa-contact", "keywords": ["contact", "whatsapp", "phone", "call", "number", "reach"], "question": "How can I contact SA Global Enterprises?", "source": "https://wa.me/923214331638"},
      {"answer": "Yes - Umrah packages are one of SA Global Enterprises' services. For current packages and prices, please contact us on WhatsApp at 0321 4331638.", "category": "SA Global Enterprises", "id": "sa-umrah", "keywords": ["umrah", "package", "pilgrimage", "makkah", "madina", "cost", "price"], "question": "Does SA Global arrange Umrah packages?", "source": "https://wa.me/923214331638"},
      {"answer": "Yes - SA Global Enterprises provides visa guidance and appointment help. For details about your case, please contact us on WhatsApp at 0321 4331638.", "category": "SA Global Enterprises", "id": "sa-visa", "keywords": ["visa", "appointment", "embassy", "cost", "price"], "question": "Does SA Global help with visas?", "source": "https://wa.me/923214331638"}
  );

  /* ---------- Matcher: same scoring rules as the tested standalone page ----------
     Multi-word keyword phrase +3, single keyword +2, question-word overlap up
     to +2, answer only when total score >= 3. Plural-style word match allows
     at most 2 extra letters (packages -> package, but not agency -> age). */
  function normText(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function stemHit(word, kw) {
    if (word === kw) return true;
    if (kw.length >= 3 && word.indexOf(kw) === 0 && (word.length - kw.length) <= 2) return true;
    return false;
  }
  function findAnswer(q) {
    var text = normText(q);
    if (!text) return null;
    var words = text.split(" ");
    var best = null, bestScore = 0;
    SGA_FAQ.faqs.forEach(function (f) {
      var score = 0;
      f.keywords.forEach(function (raw) {
        var kw = normText(raw);
        if (!kw) return;
        if (kw.indexOf(" ") !== -1) {
          if (text.indexOf(kw) !== -1) score += 3;
        } else {
          for (var i = 0; i < words.length; i++) {
            if (stemHit(words[i], kw)) { score += 2; break; }
          }
        }
      });
      var qwords = normText(f.question).split(" ");
      var overlap = 0;
      words.forEach(function (w) {
        if (w.length > 2 && qwords.indexOf(w) !== -1) overlap++;
      });
      score += Math.min(overlap, 2);
      if (score > bestScore) { bestScore = score; best = f; }
    });
    return (best && bestScore >= 3) ? best : null;
  }

  /* ---------- Styles (all .sga- prefixed; nothing leaks into the host page) ---------- */
  var CSS = [
    "#sga-widget-host{font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;font-size:15px;line-height:1.5;color:#16211c;}",
    "#sga-widget-host *{box-sizing:border-box;}",
    ".sga-bubble{position:fixed;right:18px;bottom:18px;z-index:2147483647;display:flex;align-items:center;gap:10px;border:0;cursor:pointer;padding:0;background:transparent;}",
    ".sga-bubble-label{background:#0a5c46;color:#fff;font-weight:700;font-size:14px;padding:9px 14px;border-radius:999px;box-shadow:0 8px 22px rgba(10,46,34,.28);white-space:nowrap;}",
    ".sga-bubble-dot{width:60px;height:60px;flex:0 0 auto;border-radius:50%;background:linear-gradient(135deg,#073f30,#0a5c46);border:2px solid #fff;box-shadow:0 10px 26px rgba(10,46,34,.35);display:grid;place-items:center;color:#fff;}",
    ".sga-bubble-dot svg{width:28px;height:28px;fill:#fff;}",
    ".sga-panel{position:fixed;right:18px;bottom:92px;z-index:2147483647;width:360px;max-width:calc(100vw - 24px);height:520px;max-height:calc(100vh - 112px);background:#fff;border:1px solid #dde5de;border-radius:16px;box-shadow:0 18px 44px rgba(10,46,34,.22),0 3px 10px rgba(10,46,34,.1);display:flex;flex-direction:column;overflow:hidden;}",
    ".sga-panel[hidden]{display:none;}",
    ".sga-head{background:linear-gradient(135deg,#073f30,#0a5c46);color:#fff;padding:13px 14px;display:flex;align-items:center;gap:11px;flex:0 0 auto;}",
    ".sga-avatar{width:38px;height:38px;flex:0 0 auto;border-radius:10px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);display:grid;place-items:center;font-weight:800;font-size:14px;}",
    ".sga-who{flex:1;min-width:0;}",
    ".sga-who b{display:block;font-size:15.5px;line-height:1.25;}",
    ".sga-who span{font-size:12.5px;opacity:.9;display:flex;align-items:center;gap:6px;}",
    ".sga-dot{width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 0 3px rgba(74,222,128,.25);display:inline-block;}",
    ".sga-close{background:transparent;border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:8px;width:32px;height:32px;font-size:17px;cursor:pointer;line-height:1;flex:0 0 auto;}",
    ".sga-msgs{flex:1 1 auto;overflow-y:auto;padding:14px 12px 8px;display:flex;flex-direction:column;gap:10px;background:#f4f7f4;}",
    ".sga-row{display:flex;}",
    ".sga-row.user{justify-content:flex-end;}",
    ".sga-msg{max-width:86%;padding:10px 13px;font-size:14.5px;line-height:1.55;border-radius:15px;white-space:pre-wrap;overflow-wrap:break-word;}",
    ".sga-row.user .sga-msg{background:#0a5c46;color:#fff;border-bottom-right-radius:5px;}",
    ".sga-row.bot .sga-msg{background:#fff;border:1px solid #dde5de;color:#16211c;border-bottom-left-radius:5px;}",
    ".sga-src{display:block;margin-top:9px;padding-top:8px;border-top:1px solid #dde5de;font-size:12.5px;color:#71827a;}",
    ".sga-src a{color:#0a5c46;font-weight:700;text-decoration:none;}",
    ".sga-wa{display:inline-flex;align-items:center;gap:7px;margin-top:10px;background:#1faa55;color:#fff;text-decoration:none;font-weight:700;font-size:13.5px;padding:9px 14px;border-radius:999px;}",
    ".sga-typing{display:inline-flex;gap:5px;align-items:center;padding:13px 15px;}",
    ".sga-typing i{width:8px;height:8px;border-radius:50%;background:#71827a;animation:sga-blink 1.1s infinite;}",
    ".sga-typing i:nth-child(2){animation-delay:.18s;}",
    ".sga-typing i:nth-child(3){animation-delay:.36s;}",
    "@keyframes sga-blink{0%,70%,100%{opacity:.25;}35%{opacity:1;}}",
    ".sga-chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 2px;background:#f4f7f4;flex:0 0 auto;}",
    ".sga-chip{background:#fff;color:#0a5c46;border:1px solid #c9d8cd;border-radius:999px;padding:7px 12px;font-size:13px;font-weight:700;cursor:pointer;text-align:left;}",
    ".sga-inputrow{display:flex;gap:8px;padding:11px 12px 13px;background:#fff;border-top:1px solid #dde5de;flex:0 0 auto;}",
    ".sga-inputrow input{flex:1;min-width:0;border:1.5px solid #dde5de;border-radius:11px;padding:10px 12px;font-size:15px;background:#f4f7f4;color:#16211c;font-family:inherit;}",
    ".sga-inputrow input:focus{outline:none;border-color:#0a5c46;background:#fff;}",
    ".sga-send{background:#0a5c46;color:#fff;border:0;border-radius:11px;padding:0 16px;font-size:14.5px;font-weight:800;cursor:pointer;min-height:44px;font-family:inherit;}",
    ".sga-send:disabled{opacity:.55;cursor:default;}",
    "@media (max-width:480px){.sga-bubble-label{display:none;}.sga-panel{right:12px;left:12px;width:auto;bottom:88px;height:62vh;max-height:none;}}"
  ].join("\n");

  var CHAT_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM8 9h8v2H8zm6 5H8v-2h6zm4-8H6v2h12z" transform="scale(0.95)"/></svg>';

  /* ---------- Build DOM ---------- */
  var host = document.createElement("div");
  host.id = "sga-widget-host";
  document.body.appendChild(host);

  var style = document.createElement("style");
  style.textContent = CSS;
  host.appendChild(style);

  var bubble = document.createElement("button");
  bubble.type = "button";
  bubble.className = "sga-bubble";
  bubble.setAttribute("aria-label", "Chat with SA Global Assistant");
  var label = document.createElement("span");
  label.className = "sga-bubble-label";
  label.textContent = "Ask us";
  var dot = document.createElement("span");
  dot.className = "sga-bubble-dot";
  dot.innerHTML = CHAT_SVG;
  bubble.appendChild(label);
  bubble.appendChild(dot);
  host.appendChild(bubble);

  var panel = document.createElement("div");
  panel.className = "sga-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "SA Global Assistant chat");
  panel.innerHTML =
    '<div class="sga-head">' +
      '<div class="sga-avatar">SA</div>' +
      '<div class="sga-who"><b>SA Global Assistant</b><span><span class="sga-dot"></span>Online - answers from our own pages</span></div>' +
      '<button type="button" class="sga-close" aria-label="Close chat">&#215;</button>' +
    "</div>" +
    '<div class="sga-msgs" aria-live="polite"></div>' +
    '<div class="sga-chips"></div>' +
    '<form class="sga-inputrow">' +
      '<input type="text" placeholder="Type your question..." autocomplete="off" aria-label="Type your question" />' +
      '<button class="sga-send" type="submit">Send</button>' +
    "</form>";
  host.appendChild(panel);

  var msgsEl = panel.querySelector(".sga-msgs");
  var chipsEl = panel.querySelector(".sga-chips");
  var formEl = panel.querySelector(".sga-inputrow");
  var inputEl = panel.querySelector("input");
  var sendBtn = panel.querySelector(".sga-send");
  var closeBtn = panel.querySelector(".sga-close");
  var busy = false, queue = [], greeted = false;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function scrollDown() { msgsEl.scrollTop = msgsEl.scrollHeight; }
  function sourceLabel(url) {
    if (url.indexOf("wa.me") !== -1) return "WhatsApp - 0321 4331638";
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return url; }
  }
  function addMsg(text, who, source, isFallback) {
    var row = document.createElement("div");
    row.className = "sga-row " + who;
    var b = document.createElement("div");
    b.className = "sga-msg";
    var body = document.createElement("span");
    body.textContent = text;
    b.appendChild(body);
    if (who === "bot" && source) {
      var s = document.createElement("span");
      s.className = "sga-src";
      s.innerHTML = "Source: ";
      var a = document.createElement("a");
      a.href = source; a.target = "_blank"; a.rel = "noopener";
      a.textContent = sourceLabel(source);
      s.appendChild(a);
      b.appendChild(s);
      if (isFallback) {
        var wa = document.createElement("a");
        wa.className = "sga-wa";
        wa.href = "https://wa.me/923214331638";
        wa.target = "_blank"; wa.rel = "noopener";
        wa.textContent = "Chat on WhatsApp";
        b.appendChild(wa);
      }
    }
    row.appendChild(b);
    msgsEl.appendChild(row);
    scrollDown();
  }
  function showTyping() {
    var row = document.createElement("div");
    row.className = "sga-row bot";
    row.id = "sga-typing-row";
    var b = document.createElement("div");
    b.className = "sga-msg sga-typing";
    b.setAttribute("aria-label", "Assistant is typing");
    b.innerHTML = "<i></i><i></i><i></i>";
    row.appendChild(b);
    msgsEl.appendChild(row);
    scrollDown();
  }
  function hideTyping() {
    var t = document.getElementById("sga-typing-row");
    if (t && t.parentNode) t.parentNode.removeChild(t);
  }
  function ask(q) {
    q = (q || "").trim();
    if (!q) return;
    if (busy) { queue.push(q); return; }
    busy = true;
    sendBtn.disabled = true;
    addMsg(q, "user");
    showTyping();
    var hit = findAnswer(q);
    var text = hit ? hit.answer : SGA_FAQ.fallback;
    var source = hit ? hit.source : "https://wa.me/923214331638";
    var isFallback = !hit;
    setTimeout(function () {
      hideTyping();
      addMsg(text, "bot", source, isFallback);
      busy = false;
      sendBtn.disabled = false;
      if (queue.length) ask(queue.shift());
    }, 650 + Math.random() * 450);
  }

  /* Quick-question chips (same 4 as the standalone page) */
  ["Are the tools free?", "How do I compress an image?", "Does SA Global arrange Umrah packages?", "What is FitLife Zone?"].forEach(function (q) {
    var c = document.createElement("button");
    c.type = "button";
    c.className = "sga-chip";
    c.textContent = q;
    c.addEventListener("click", function () { ask(q); });
    chipsEl.appendChild(c);
  });

  function openPanel() {
    panel.hidden = false;
    if (!greeted) {
      greeted = true;
      addMsg("Hello! Ask me about FitLife Zone, our free online tools, or SA Global Enterprises services - or tap a question below.", "bot");
    }
    setTimeout(function () { inputEl.focus(); }, 50);
  }
  function closePanel() { panel.hidden = true; }
  bubble.addEventListener("click", function () {
    if (panel.hidden) openPanel(); else closePanel();
  });
  closeBtn.addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) closePanel();
  });
  formEl.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = inputEl.value;
    inputEl.value = "";
    ask(q);
  });
})();
