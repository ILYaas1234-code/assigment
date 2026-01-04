document.addEventListener("DOMContentLoaded", () => {

  /* ========== BODY ========== */
  const body = document.body;
  body.style.margin = "0";
  body.style.fontFamily = "Arial, sans-serif";
  body.style.background = "#f2f5f9";

  /* ========== HEADER ========== */
  const header = document.createElement("header");
  header.style.position = "relative";
  body.appendChild(header);

  const title = document.createElement("h1");
  title.textContent = "My JavaScript DOM Website";
  title.style.background = "#3f51b5";
  title.style.color = "white";
  title.style.padding = "20px";
  title.style.margin = "0";
  title.style.textAlign = "center";
  header.appendChild(title);

  /* ========== ☰ ICON ========== */
  const menuIcon = document.createElement("span");
  menuIcon.textContent = "☰";
  menuIcon.style.position = "absolute";
  menuIcon.style.left = "15px";
  menuIcon.style.top = "20px";
  menuIcon.style.fontSize = "24px";
  menuIcon.style.cursor = "pointer";
  menuIcon.style.color = "white";
  header.appendChild(menuIcon);

  /* ========== MENU DATA ========== */
  const menuData = [
    { name: "HOME", page: "home" },
    { name: "SERVICE", page: "service" },
    { name: "ABOUT", page: "about" },
    { name: "CONTACT", page: "contact" }
  ];

  /* ========== TOP MENU ========== */
  const menu = document.createElement("ul");
  menu.style.display = "flex";
  menu.style.justifyContent = "center";
  menu.style.listStyle = "none";
  menu.style.margin = "0";
  menu.style.padding = "10px";
  menu.style.background = "#e8eaf6";
  header.appendChild(menu);

  /* ========== ICON MENU ========== */
  const iconMenu = document.createElement("ul");
  iconMenu.style.display = "none";
  iconMenu.style.position = "absolute";
  iconMenu.style.left = "10px";
  iconMenu.style.top = "70px";
  iconMenu.style.listStyle = "none";
  iconMenu.style.padding = "0";
  iconMenu.style.margin = "0";
  iconMenu.style.background = "white";
  iconMenu.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
  iconMenu.style.borderRadius = "6px";
  header.appendChild(iconMenu);

  /* ========== CONTENT ========== */
  const content = document.createElement("div");
  content.style.margin = "30px auto";
  content.style.width = "85%";
  content.style.padding = "20px";
  content.style.background = "white";
  content.style.borderRadius = "10px";
  body.appendChild(content);

  /* ========== PAGES ========== */
  const pages = {
    home: `
      <h2 style="text-align:center;color:#3f51b5;">Welcome</h2>
      <p style="text-align:center;font-size:18px;">
        This website is built using <b>JavaScript DOM only</b>.
      </p>
    `,

    service: `
      <h2 style="color:#3f51b5;">JavaScript Chapters</h2>
      <ul style="font-size:18px;line-height:2;">
        <li>🔗 <a href="#" id="chapter7">Chapter 7 – Objects in JavaScript</a></li>
        <li>🔗 <a href="#" id="chapter8">Chapter 8 – DOM Manipulation</a></li>
      </ul>

      <div id="serviceOutput"
        style="margin-top:20px;padding:15px;border-radius:8px;
               background:#e8f5e9;color:#1b5e20;min-height:140px;">
        <i>Guji chapter si aad u bilowdo…</i>
      </div>
    `,

    about: `
      <h2 style="text-align:center;color:#3f51b5;">About Me</h2>

      <div style="display:flex;flex-direction:column;
                  align-items:center;gap:12px;margin-top:20px;">

        <img src="ilyaas.jpg" alt="Ilyaas"
          style="width:180px;height:180px;object-fit:cover;
                 border-radius:8px;border:4px solid #3f51b5;" />

        <h3>Ilyaas ibraahim yusuf</h3>
        <p><b>ID:</b> C6240179</p>

        <p>📞 <a href="tel:252613362888"
          style="color:#3f51b5;text-decoration:none;">
          252613362888</a></p>

        

        <table style="
          margin-top:15px;
          border-collapse:collapse;
          width:100%;
          max-width:420px;
          background:#f5f7ff;
          border-radius:8px;
          overflow:hidden;
          font-size:15px;
        ">
          <tr style="background:#3f51b5;color:white;">
            <th style="padding:10px;text-align:left;">Contact Type</th>
            <th style="padding:10px;text-align:left;">Link</th>
          </tr>
          <tr>
            <td style="padding:10px;border-bottom:1px solid #ddd;">Gmail</td>
            <td style="padding:10px;border-bottom:1px solid #ddd;">
              <a href="mailto:ilyaasyaxye11@gmail.com"
                 style="color:#3f51b5;text-decoration:none;">
                Send Email
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding:10px;">Website</td>
            <td style="padding:10px;">
              <a href="https://adeeg.com/?srsltid=AfmBOooIQ-tRJw3gPZgyy86EoMwRQYxJfdkcqUfb2k6Oryki4bfl8hGL"
                 target="_blank"
                 style="color:#3f51b5;text-decoration:none;">
                Visit Adeeg
              </a>
            </td>
          </tr>
        </table>

      </div>
    `,

    contact: `
      <h2>Contact</h2>
      <p>Email:
        <a href="mailto:ilyaasyaxye11@gmail.com">
          ilyaasyaxye11@gmail.com
        </a>
      </p>
    `
  };

  function loadPage(page) {
    content.innerHTML = pages[page];
    if (page === "service") serviceLogic();
  }

  /* ========== SERVICE LOGIC ========== */
  function serviceLogic() {
    const out = document.getElementById("serviceOutput");

    document.getElementById("chapter7").onclick = e => {
      e.preventDefault();
      out.innerHTML = `
        <h3>Chapter 7 – Object Topics</h3>
        <ul>
          <li><a href="#" id="obj1">Object Literal</a></li>
          <li><a href="#" id="obj2">Constructor Function</a></li>
          <li><a href="#" id="obj3">ES6 Class</a></li>
        </ul>
        <div id="chapter7Result"
          style="margin-top:15px;padding:15px;
                 background:#f1f8e9;border-radius:8px;">
          <i>Dooro topic…</i>
        </div>
      `;
      const r = document.getElementById("chapter7Result");
      document.getElementById("obj1").onclick = () =>
        r.innerHTML = "<p>Name: Ilyaas</p><p>Age: 20</p><p>City: Hargeisa</p>";
      document.getElementById("obj2").onclick = () =>
        r.innerHTML = "<p>Brand: Samsung</p><p>Model: S24</p>";
      document.getElementById("obj3").onclick = () =>
        r.innerHTML = "<p>Car: Toyota</p><p>Year: 2024</p>";
    };

    document.getElementById("chapter8").onclick = e => {
      e.preventDefault();
      out.innerHTML = `
        <h3>Chapter 8 – DOM Actions</h3>
        <ul>
          <li><a href="#" id="dom1">Change Background</a></li>
          <li><a href="#" id="dom2">Add Text</a></li>
          <li><a href="#" id="dom3">Create Element</a></li>
        </ul>
        <div id="chapter8Result"
          style="margin-top:15px;padding:15px;
                 background:#e3f2fd;border-radius:8px;">
          <i>Dooro DOM action…</i>
        </div>
      `;
      const r = document.getElementById("chapter8Result");
      document.getElementById("dom1").onclick = () => {
        r.style.background = "#bbdefb";
        r.innerHTML = "<b>✔ Background changed</b>";
      };
      document.getElementById("dom2").onclick = () =>
        r.innerHTML += "<p>DOM text cusub ayaa lagu daray</p>";
      document.getElementById("dom3").onclick = () => {
        const d = document.createElement("div");
        d.textContent = "New DOM Element Created";
        d.style.background = "#3f51b5";
        d.style.color = "white";
        d.style.padding = "10px";
        d.style.marginTop = "10px";
        r.appendChild(d);
      };
    };
  }

  /* ========== MENU LOGIC ========== */
  const topMenuItems = [];
  function setActiveMenu(activeLi) {
    topMenuItems.forEach(li => {
      li.style.background = "";
      li.style.color = "#000";
    });
    activeLi.style.background = "#3f51b5";
    activeLi.style.color = "white";
  }

  menuData.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item.name;
    li.style.padding = "10px 20px";
    li.style.cursor = "pointer";
    li.style.fontWeight = "bold";

    li.onclick = () => {
      loadPage(item.page);
      setActiveMenu(li);
    };

    menu.appendChild(li);
    topMenuItems.push(li);

    const li2 = li.cloneNode(true);
    li2.onclick = () => {
      loadPage(item.page);
      setActiveMenu(topMenuItems[index]);
    };
    iconMenu.appendChild(li2);
  });

  menuIcon.onclick = () => {
    iconMenu.style.display =
      iconMenu.style.display === "block" ? "none" : "block";
  };

  loadPage("home");
  setActiveMenu(topMenuItems[0]);

  /* ========== FOOTER ========== */
  const footer = document.createElement("footer");
  footer.style.position = "fixed";
  footer.style.bottom = "0";
  footer.style.left = "0";
  footer.style.width = "100%";
  footer.style.background = "#3f51b5";
  footer.style.color = "white";
  footer.style.textAlign = "center";
  footer.style.padding = "10px";
  footer.textContent =
    "© 2025 My JavaScript DOM Website | Developed by Ilyaas";
  body.appendChild(footer);
  body.style.paddingBottom = "60px";
});
