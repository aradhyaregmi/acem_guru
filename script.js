// =====================================================
// 1. Teacher Data
// =====================================================

const teachers = [
  { id: 1, name: "Er. Ukesh Thapa", links: [["Portfolio", "https://ukeshthapa.com.np/"], ["Resume", "https://ukeshthapa.com.np/Ukesh-Thapa-CV.pdf"]], degree: "Bachelor’s", since: "2023", role: "Assistant Lecturer and Network Administrator", dept: "Electronics and Computer",
    education: "BE Computer Engineering, ACEM",
    skills: ["Python", "C++", "Machine Learning", "Deep Learning", "Computer Vision"],
    interests: ["Artificial intelligence", "Medical imaging", "Cybersecurity", "Blockchain"] },
  { id: 2, name: "Er. Roshani Ghimire", links: [["ResearchGate", "https://www.researchgate.net/profile/Roshani-Ghimire"]], degree: "Master’s", since: "2015", pubs: 7, interests: ["Distributed real-time systems", "Information technology"], role: "Head of Department", dept: "Electronics and Computer" },
  { id: 3, name: "Dr. Raksha Dangol", degree: "PhD", role: "Deputy Head, Senior Assistant Professor", dept: "Electronics and Computer",
    education: "PhD in Materials Science and Engineering, Nanyang Technological University",
    interests: ["Electronic circuits", "Nanotechnology", "2D materials"] },
  { id: 4, name: "Assoc. Prof. Er. Ajaya Shrestha", degree: "Master’s", role: "Associate Professor, Chief of Examination Section", dept: "Electronics and Computer",
    education: "Master's in Information and Communication Engineering, Pulchowk Campus",
    interests: ["Image processing"] },
  { id: 5, name: "Er. Madan Gorathoki", role: "Head of Department, Assistant Professor", dept: "Civil", experience: "12+ yrs",
    interests: ["Environmental engineering"] },
  { id: 6, name: "Assoc. Prof. Er. Laxmi Bhakta Maharjan", role: "Vice Principal", dept: "Civil", experience: "20+ yrs" },
  { id: 7, name: "Dr. Shanker Dhakal", role: "Associate Professor, Chief of CAILIC", dept: "Civil" },
  { id: 8, name: "Er. Rabin Shrestha", role: "Deputy Head of Department", dept: "Electrical" },
  { id: 9, name: "Mr. Narayan Prasad Adhikari", role: "Head of Department, Senior Assistant Professor", dept: "Applied Sciences" },
  { id: 11, name: "Er. Dhiraj Pyakurel", role: "Head of Department", dept: "BCA" },
  { id: 12, name: "Er. Navaraj Banstola", degree: "Master’s", education: "MSc Communications Technology, Ulm University", interests: ["Microwave circuits"], role: "Deputy Head, Assistant Professor", dept: "Electronics and Computer" },
  { id: 13, name: "Er. Dhaneshwor Sah", role: "Associate Professor", dept: "Electronics and Computer" },
  { id: 14, name: "Dr. Bipun Man Pati", links: [["ResearchGate", "https://www.researchgate.net/profile/Bipun-Pati"]], degree: "Doctorate", since: "2023", pubs: 14, education: "D.Eng. Telecommunication Engineering, AIT Thailand", interests: ["Wireless communication", "Artificial intelligence", "Spectrum sensing", "Cellular communication"], role: "Senior Assistant Professor, Chief of AI Research Center", dept: "Electronics and Computer" },
  { id: 15, name: "Er. Amit Kumar Rauniyar", role: "Deputy Head, Senior Assistant Professor", dept: "Electronics and Computer" },
  { id: 16, name: "Er. Anupam Shrestha", role: "Lecturer", dept: "Electronics and Computer" },
  { id: 17, name: "Er. Binaya Prasad Dhakal", role: "Deputy Head of Department", dept: "Civil" },
  { id: 18, name: "Mr. Gunanidhi Gyanwali", role: "Deputy Head of Department", dept: "Applied Sciences" },
  { id: 19, name: "Er. Ram Kumar Malepati", role: "Lecturer", dept: "Civil" },
  { id: 20, name: "Er. Satish Ghimire", role: "Senior Lab Instructor", dept: "Civil" },
  { id: 21, name: "Er. Kritika Gulati", role: "Assistant Professor", dept: "BCA", degree: "Master’s", experience: "9+ yrs", interests: ["Computer networks", "Information systems", "Internet and intranet", "Operating systems"] },
  { id: 22, name: "Ms. Pallawee", role: "Assistant Professor", dept: "BCA" },
  { id: 23, name: "Ms. Shiksha Karki", role: "Faculty", dept: "BCA" }
];


// =====================================================
// 2. Global Variables
// =====================================================
// localStorage stays after closing the browser, sessionStorage only for this tab
const colors = { "All": "#14122b", "Electronics and Computer": "#5b3df5", "Civil": "#d9480f",
  "Electrical": "#a16207", "Applied Sciences": "#047857", "BCA": "#be185d" };
let compare = [];
let ratings = JSON.parse(localStorage.getItem("ratings")) || {}; // your own stars
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let recent = JSON.parse(sessionStorage.getItem("recent")) || [];
let department = "All";


// =====================================================
// 3. Document Ready Function
// =====================================================
$(document).ready(function () {

    // =====================================================
    // 4. Helper Functions
    // =====================================================
    const matches = (t, text) => [t.name, t.role, t.dept, ...(t.skills || []), ...(t.interests || [])]
      .join(" ").toLowerCase().includes(text);
    const searchText = () => $("#search").val().toLowerCase().trim();

    // "Er. Ukesh Thapa" becomes "UT" (titles end with a dot)
    const initials = name => name.split(" ").filter(w => !w.endsWith(".")).map(w => w[0]).slice(0, 2).join("");


    const findTeacher = id => teachers.find(t => t.id === id);

    // =====================================================
    // 5. Teacher Cards
    // =====================================================
    const linkButtons = t => (t.links || []).map(([label, url]) =>
      `<a class="outline" href="${url}" target="_blank" rel="noopener">${label}</a>`).join("");

    // these two stats exist for every teacher
    const baseStats = t => [
      ["Position", /Head|Chief|Principal/.test(t.role) ? "Leader" : "Faculty"],
      ["In department", teachers.filter(x => x.dept === t.dept).length]
    ];

    const makeCard = t => {
      const saved = wishlist.includes(t.id);
      return `
        <article class="card" style="--c: ${colors[t.dept]}">
          <div class="band"><span class="avatar">${initials(t.name)}</span></div>
          <div class="body">
            <h3>${t.name}</h3>
            <p>${t.role}</p>
            <p class="dept">${t.dept}</p>
            <dl>${[...baseStats(t), ["Degree", t.degree], ["At ACEM since", t.since], ["Experience", t.experience],
              ["Publications", t.pubs], ["Research areas", t.interests?.length], ["Skills", t.skills?.length]]
              .filter(([, value]) => value)
              .map(([label, value]) => `<div><dd>${value}</dd><dt>${label}</dt></div>`).join("")}</dl>
            <p class="rating">Your rating ${[1, 2, 3, 4, 5].map(n =>
              `<button class="star ${n <= (ratings[t.id] || 0) ? "lit" : ""}" data-id="${t.id}" data-n="${n}" aria-label="${n} stars">★</button>`).join("")}
              ${ratings[t.id] ? `<button class="unrate" data-id="${t.id}">Clear</button>` : ""}</p>
            <div class="actions links">${linkButtons(t)}</div>
            <div class="actions">
              <button class="view" data-id="${t.id}">View</button>
              <button class="outline save ${saved ? "on" : ""}" data-id="${t.id}">${saved ? "♥ Saved" : "♡ Save"}</button>
              <button class="outline pick ${compare.includes(t.id) ? "on" : ""}" data-id="${t.id}">${compare.includes(t.id) ? "✓ Comparing" : "Compare"}</button>
            </div>
          </div>
        </article>`;
    };

    // =====================================================
    // 6. Teacher Comparison
    // =====================================================
    const showCompare = () => {
      const [a, b] = compare.map(findTeacher);
      const select = (slot, chosen) => `<select data-slot="${slot}" aria-label="Teacher ${slot + 1}">
        <option value="">Pick a teacher</option>
        ${teachers.map(t => `<option value="${t.id}" ${chosen?.id === t.id ? "selected" : ""}>${t.name}</option>`).join("")}</select>`;

      let rows = "<p class='hint'>Pick two teachers to see them head to head.</p>";
      if (a && b) {
        const fields = [["Role", t => t.role], ["Department", t => t.dept], ["Degree", t => t.degree],
          ["At ACEM since", t => t.since], ["Experience", t => t.experience], ["Publications", t => t.pubs],
          ["Skills", t => t.skills?.join(", ")], ["Areas of work", t => t.interests?.join(", ")], ["Your rating", t => ratings[t.id]]];
        rows = fields.filter(([, get]) => get(a) || get(b)).map(([label, get]) => {
          const x = get(a), y = get(b);
          const win = (p, q) => typeof p === "number" && p > (q || 0) ? "win" : "";
          return `<div class="row"><p class="${win(x, y)}">${x || "Not listed"}</p><h4>${label}</h4><p class="${win(y, x)}">${y || "Not listed"}</p></div>`;
        }).join("") + `<button class="outline" id="resetCompare">Start over</button>`;
      }
      $("#compareBox").html(`<div class="pickers">${select(0, a)}<b>VS</b>${select(1, b)}</div>${rows}`);
    };

    $("#compareBox").on("change", "select", function () {
      const picks = [compare[0], compare[1]];
      picks[$(this).data("slot")] = Number(this.value);
      compare = [...new Set(picks.filter(Boolean))];
      showTeachers();
      showWishlist();
      showCompare();
    });
    $("#compareBox").on("click", "#resetCompare", () => {
      compare = [];
      showTeachers();
      showWishlist();
      showCompare();
    });

    // =====================================================
    // 7. Show Teachers, Wishlist and Recent
    // =====================================================
    const showTeachers = () => {
      const list = teachers.filter(t => matches(t, searchText()) && (department === "All" || t.dept === department));
      $("#count").text(`Showing ${list.length} of ${teachers.length} teachers`);

      $("#teacherGrid").html(list.map(makeCard).join("") || "<p>No match. Try another word or department.</p>");
    };

    const showWishlist = () => {
      const list = teachers.filter(t => wishlist.includes(t.id));
      $("#wishGrid").html(list.map(makeCard).join("") || "<p>Press Save on a teacher to keep them here.</p>");
      $("#wishCount").text(list.length);
    };

    const showRecent = () => {
      const list = recent.map(findTeacher).filter(Boolean); // skips ids that no longer exist
      const buttons = list.map(t => `<button class="view" data-id="${t.id}">${t.name}</button>`);
      $("#recent").html(buttons.join("") || "<p>Profiles you open will show up here.</p>");
      $("#clearRecent").toggle(list.length > 0);
    };

    // =====================================================
    // 8. Profile Popup
    // =====================================================
    const openProfile = id => {
      const t = findTeacher(id);
      const list = (title, items) =>
        items ? `<h3>${title}</h3><ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>` : "";

      $("#modalContent").html(`
        <h2>${t.name}</h2>
        <p>${t.role}, ${t.dept}</p>
        ${t.education ? `<h3>Education</h3><p>${t.education}</p>` : ""}
        ${list("Skills", t.skills)}
        ${list("Areas of work", t.interests)}
        <div class="actions">${linkButtons(t)}</div>
      `);
      $("#modal").fadeIn(150);

      // newest first, no repeats, maximum 4
      recent = [id, ...recent.filter(x => x !== id)].slice(0, 4);
      sessionStorage.setItem("recent", JSON.stringify(recent));
      showRecent();
    };

    // =====================================================
    // 9. Department Filters
    // =====================================================
    ["All", ...new Set(teachers.map(t => t.dept))].forEach(d => {
      const count = teachers.filter(t => d === "All" || t.dept === d).length;
      $("#filters").append(`<button class="${d === "All" ? "active" : ""}" data-dept="${d}" style="--c: ${colors[d]}"><strong>${count}</strong>${d}</button>`);
    });

    $("#filters").on("click", "button", function () {
      department = $(this).data("dept");
      $("#filters button").removeClass("active");
      $(this).addClass("active");
      showTeachers();
    });

    // =====================================================
    // 10. Compare Buttons
    // =====================================================
    $(document).on("click", ".pick", function () {
      const id = $(this).data("id");
      if (compare.includes(id)) {
        compare = compare.filter(x => x !== id);
      } else {
        compare = [...compare, id].slice(-2); // keep the latest two
      }
      showTeachers();
      showWishlist();
      showCompare();
    });

    // =====================================================
    // 11. Recently Viewed (Session Storage)
    // =====================================================
    $("#clearRecent").on("click", () => {
      recent = [];
      sessionStorage.removeItem("recent");
      showRecent();
    });

    // =====================================================
    // 12. Header Numbers
    // =====================================================
    // numbers in the header
    const departments = new Set(teachers.map(t => t.dept)).size;
    const heads = teachers.filter(t => t.role.startsWith("Head")).length;
    $("#stats").html([[teachers.length, "teachers"], [departments, "departments"], [heads, "department heads"]]
      .map(([n, label]) => `<p><strong>${n}</strong>${label}</p>`).join(""));

    // =====================================================
    // 13. Search
    // =====================================================
    const showSuggest = () => {
      const text = searchText();
      const list = text ? teachers.filter(t => matches(t, text)).slice(0, 5) : [];
      $("#suggest").html(list.map(t =>
        `<button class="view" data-id="${t.id}"><b>${initials(t.name)}</b><span>${t.name}<small>${t.dept}</small></span></button>`).join(""));
      $("#clearSearch").toggle(text !== "");
    };

    const search = () => {
      showTeachers();
      showSuggest();
    };

    const goToResults = () => {
      $("#suggest").empty();
      $("#teachers")[0].scrollIntoView();
    };

    $("#search").on("input focus", search);
    $("#search").on("keydown", e => { if (e.key === "Enter") goToResults(); });
    $("#go").on("click", goToResults);
    $("#clearSearch").on("click", () => { $("#search").val("").trigger("focus"); });
    $("#chips button").on("click", function () {
      $("#search").val($(this).text());
      showTeachers();
      goToResults();
    });
    $(document).on("click", e => { if (!$(e.target).closest(".search").length) $("#suggest").empty(); });

    // =====================================================
    // 14. Star Ratings (Local Storage)
    // =====================================================
    $(document).on("click", ".unrate", function () {
      delete ratings[$(this).data("id")];
      localStorage.setItem("ratings", JSON.stringify(ratings));
      showTeachers();
      showWishlist();
      showCompare();
    });

    $(document).on("click", ".star", function () {
      const { id, n } = $(this).data();
      ratings[id] = n;
      localStorage.setItem("ratings", JSON.stringify(ratings));
      showTeachers();
      showWishlist();
      showCompare();
    });

    // =====================================================
    // 15. Faculty Stats Charts
    // =====================================================
    // bar charts made from plain divs
    const chart = (title, groups) => {
      const max = Math.max(...groups.map(g => g[1]));
      return `<div class="chart"><h3>${title}</h3>${groups.map(([label, n, color]) =>
        `<p>${label}<b>${n}</b></p><div class="bar"><i style="width:${n / max * 100}%; background:${color}"></i></div>`).join("")}</div>`;
    };
    const countOf = test => teachers.filter(test).length;
    $("#charts").html(
      chart("Teachers by department", [...new Set(teachers.map(t => t.dept))].map(d => [d, countOf(t => t.dept === d), colors[d]])) +
      chart("Highest degree listed", ["PhD", "Doctorate", "Master’s", "Bachelor’s"].map(d => [d, countOf(t => t.degree === d), "#5b3df5"]))
    );

    // =====================================================
    // 16. View and Wishlist Buttons (Local Storage)
    // =====================================================
    $(document).on("click", ".view", function () {
      openProfile($(this).data("id"));
    });

    $(document).on("click", ".save", function () {
      const id = $(this).data("id");
      wishlist = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id];
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      showTeachers();
      showWishlist();
    });

    // =====================================================
    // 17. Hamburger Menu
    // =====================================================
    const setMenu = open => {
      $("#navLinks, #hamburger").toggleClass("open", open);
      $("#hamburger").attr("aria-expanded", open);
    };
    $("#hamburger").on("click", () => setMenu(!$("#navLinks").hasClass("open")));
    $("#navLinks a").on("click", () => setMenu(false));

    // =====================================================
    // 18. Close the Popup
    // =====================================================
    $("#close").on("click", () => $("#modal").fadeOut(150));
    $("#modal").on("click", e => {
      if (e.target.id === "modal") $("#modal").fadeOut(150);
    });

    // =====================================================
    // 19. First Load
    // =====================================================
    showTeachers();
    showWishlist();
    showRecent();
    showCompare();

    // =====================================================
    // 20. Load About Section (AJAX)
    // =====================================================
    // AJAX: jQuery loads about.html into the page without a refresh
    $("#about").load("about.html section > *", (response, status) => {
      if (status === "error") {
        $("#about").text("Open this site with Live Server to load the About section.");
      }
    });

});
