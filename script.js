// =========================================================================
// 1. TECHNOTRAY TERMÉKKATALÓGUS (RÉSZLETES MŰSZAKI ADATOKKAL)
// =========================================================================
const products = [
    // --- KÁBELTÁLCA KATEGÓRIA ---
    {
        id: 1,
        code: "TT-PERF-60",
        category: "kabeltalca",
        categoryName: "Kábeltálca",
        name: "TechnoTray Kábeltálca 100x60x0.75 mm perforált",
        image: "talca300.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Szabványos perforált kábelvezető tálca MSZ EN 61537 minősítéssel. Az integrált pattintós toldóvégnek köszönhetően toldóelem nélkül, gyorsan összeilleszthető. A fenékperforáció biztosítja a kábelek megfelelő szellőzését és a rögzítőelemek egyszerű felhelyezését.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-PERF-60" },
            { label: "Szabvány", value: "MSZ EN 61537" },
            { label: "Oldalmagasság (H)", value: "60 mm" },
            { label: "Elérhető szélességek (B)", value: "100 mm" },
            { label: "Szálhossz (L)", value: "3000 mm" },
            { label: "Lemezvastagság", value: "0,75 mm ; 1,50 mm" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "100 mm",
            height: "60 mm",
            thickness: "0,75 mm",
            span1_0: "1,85 kN/m",
            span1_5: "1,15 kN/m",
            span2_0: "0,65 kN/m",
            span2_5: "0,40 kN/m",
            span3_0: "—"
        },
        sizes: [
            { width: "100 mm", height: "60 mm", thickness: "0,75 mm", load: "1,15 kN/m (1,5 m alátámasztásnál)" },
            { width: "200 mm", height: "60 mm", thickness: "0,75 mm", load: "1,15 kN/m (1,5 m alátámasztásnál)" },
            { width: "300 mm", height: "60 mm", thickness: "1,00 mm", load: "1,45 kN/m (1,5 m alátámasztásnál)" },
            { width: "400 mm", height: "60 mm", thickness: "1,00 mm", load: "1,45 kN/m (1,5 m alátámasztásnál)" },
            { width: "600 mm", height: "60 mm", thickness: "1,25 mm", load: "1,80 kN/m (1,5 m alátámasztásnál)" }
        ]
    },
    {
        id: 2,
        code: "TT-TELE-60",
        category: "kabeltalca",
        categoryName: "Kábeltálca",
        name: "TechnoTray Kábeltálca 200x60x0.75 mm perforált",
        image: "talca300.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Zárt fenéklemezű kábeltálca fokozott mechanikai és elektromágneses (EMC) árnyékolási védelemhez. Ideális ipari csarnokokba, alagutakba és olyan környezetbe, ahol a kábeleket alulról is védeni kell a szennyeződésektől vagy mechanikai hatásoktól.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-TELE-60 / TT-TELE-100" },
            { label: "Szabvány", value: "MSZ EN 61537" },
            { label: "Oldalmagasság (H)", value: "60 mm vagy 100 mm" },
            { label: "Elérhető szélességek (B)", value: "100 / 200 / 300 / 400 / 500 / 600 mm" },
            { label: "Szálhossz (L)", value: "3000 mm" },
            { label: "Lemezvastagság", value: "1,00 mm – 1,50 mm" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "200 mm",
            height: "60 mm",
            thickness: "0,75 mm",
            span1_0: "2,10 kN/m",
            span1_5: "1,35 kN/m",
            span2_0: "0,75 kN/m",
            span2_5: "0,48 kN/m",
            span3_0: "—"
        },
        sizes: [
            { width: "100 mm", height: "60 mm", thickness: "1,00 mm", load: "1,35 kN/m (1,5 m alátámasztásnál)" },
            { width: "300 mm", height: "60 mm", thickness: "1,00 mm", load: "1,50 kN/m (1,5 m alátámasztásnál)" },
            { width: "400 mm", height: "100 mm", thickness: "1,25 mm", load: "2,20 kN/m (2,0 m alátámasztásnál)" },
            { width: "600 mm", height: "100 mm", thickness: "1,50 mm", load: "2,60 kN/m (2,0 m alátámasztásnál)" }
        ]
    },
    {
        id: 3,
        code: "TT-LAD-100",
        category: "kabeltalca",
        categoryName: "Kábeltálca",
        name: "TechnoTray Kábeltálca 300x60x0.75 mm perforált",
        image: "talca300.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "C-profilú, perforált fokokkal ellátott nagy teherbírású kábellétra nehéz erősáramú kábelek vezetéséhez. Kiváló szellőzést és nagy (3–6 méteres) alátámasztási fesztávot tesz lehetővé ipari csarnokokban és erőművekben.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-LAD-100" },
            { label: "Szabvány", value: "MSZ EN 61537" },
            { label: "Oldalmagasság (H)", value: "100 mm (opcionálisan 150 mm)" },
            { label: "Elérhető szélességek (B)", value: "200 / 300 / 400 / 500 / 600 / 800 mm" },
            { label: "Szálhossz (L)", value: "3000 mm / 6000 mm" },
            { label: "Fokosztás", value: "300 mm (C-profilú fokok)" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "300 mm",
            height: "60 mm",
            thickness: "0,75 mm",
            span1_0: "2,35 kN/m",
            span1_5: "1,45 kN/m",
            span2_0: "0,85 kN/m",
            span2_5: "0,55 kN/m",
            span3_0: "0,35 kN/m"
        },
        sizes: [
            { width: "300 mm", height: "100 mm", thickness: "1,50 mm", load: "2,80 kN/m (3,0 m alátámasztásnál)" },
            { width: "400 mm", height: "100 mm", thickness: "1,50 mm", load: "2,80 kN/m (3,0 m alátámasztásnál)" },
            { width: "600 mm", height: "100 mm", thickness: "1,50 mm", load: "2,60 kN/m (3,0 m alátámasztásnál)" }
        ]
    },

    // --- FEDÉL KATEGÓRIA ---
    {
        id: 8,
        code: "TT-FEDEL",
        category: "fedel",
        categoryName: "Fedél",
        name: "Pattintós kábeltálca fedél 100x3000 mm",
        image: "fedel100.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Por, leeső tárgyak és UV-sugárzás elleni védelmet nyújtó felpattintható fedél szerszám nélküli rögzítéssel. Kültéri és beltéri nyomvonalakhoz egyaránt ajánlott.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-FEDEL" },
            { label: "Szélesség (B)", value: "100 mm" },
            { label: "Szálhossz (L)", value: "3000 mm" },
            { label: "Rögzítés", value: "Rápattintós perem (kültéren fedélrögzítő kapoccsal)" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "100 mm",
            height: "12 mm",
            thickness: "0,75 mm",
            span1_0: "—",
            span1_5: "—",
            span2_0: "—",
            span2_5: "—",
            span3_0: "—"
        },
        sizes: [
            { width: "100 mm", height: "12 mm", thickness: "0,75 mm", load: "Védőburkolat" }
        ]
    },
    {
        id: 9,
        code: "TT-FEDEL-IDOM",
        category: "fedel",
        categoryName: "Fedél",
        name: "Pattintós kábeltálca fedél 200x3000 mm",
        image: "fedel100.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Előregyártott védőfedél 90°-os vízszintes ívekhez és T-elágazásokhoz, amely hézagmentes lefedést biztosít a irányváltásoknál is.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-FEDEL-IV90 / TT-FEDEL-T" },
            { label: "Szélesség (B)", value: "200 mm" },
            { label: "Kivitel", value: "90°-os könyökhöz vagy T-idomhoz illeszkedő" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "200 mm",
            height: "12 mm",
            thickness: "0,75 mm",
            span1_0: "—",
            span1_5: "—",
            span2_0: "—",
            span2_5: "—",
            span3_0: "—"
        },
        sizes: [
            { width: "200 mm", height: "12 mm", thickness: "0,75 mm", load: "Idom védőburkolat" }
        ]
    },
    {
        id: 10,
        code: "TT-FEDEL-IDOM",
        category: "fedel",
        categoryName: "Fedél",
        name: "Pattintós kábeltálca fedél 300x3000 mm",
        image: "fedel100.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Előregyártott védőfedél 90°-os vízszintes ívekhez és T-elágazásokhoz, amely hézagmentes lefedést biztosít a irányváltásoknál is.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-FEDEL-IV90 / TT-FEDEL-T" },
            { label: "Szélesség (B)", value: "300 mm" },
            { label: "Kivitel", value: "90°-os könyökhöz vagy T-idomhoz illeszkedő" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "300 mm",
            height: "12 mm",
            thickness: "0,75 mm",
            span1_0: "—",
            span1_5: "—",
            span2_0: "—",
            span2_5: "—",
            span3_0: "—"
        },
        sizes: [
            { width: "300 mm", height: "12 mm", thickness: "0,75 mm", load: "Idom védőburkolat" }
        ]
    },

    // --- KÁBELTÁLCA IDOMOK KATEGÓRIA ---
    {
        id: 4,
        code: "TT-IV-90",
        category: "idomok",
        categoryName: "Kábeltálca idomok",
        name: "90°-os vízszintes ív (könyök)",
        image: "idom-90.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Előregyártott 90°-os vízszintes irányváltó idom kábeltálcákhoz, peremezett élvédelemmel a kábelköpeny sérülése ellen. Integrált toldófülekkel a gyors helyszíni csatlakoztatáshoz.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-IV-90" },
            { label: "Szög", value: "90° (vízszintes irányváltás)" },
            { label: "Oldalmagasság (H)", value: "60 mm" },
            { label: "Elérhető szélességek (B)", value: "100 / 150 / 200 / 300 / 400 / 500 / 600 mm" },
            { label: "Hajlítási sugár (R)", value: "R = 150 mm (szabványos kábelkímélő ív)" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "100 mm",
            height: "60 mm",
            thickness: "0,75 mm",
            span1_0: "—",
            span1_5: "—",
            span2_0: "—",
            span2_5: "—",
            span3_0: "—"
        },
        sizes: [
            { width: "100 mm", height: "60 mm", thickness: "0,75 mm", load: "Idom elem – alátámasztás szükséges" },
            { width: "200 mm", height: "60 mm", thickness: "0,75 mm", load: "Idom elem – alátámasztás szükséges" },
            { width: "400 mm", height: "60 mm", thickness: "1,00 mm", load: "Idom elem – alátámasztás szükséges" }
        ]
    },
    {
        id: 5,
        code: "TT-T-IDOM",
        category: "idomok",
        categoryName: "Kábeltálca idomok",
        name: "Vízszintes T-elágazás",
        image: "idom-T.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Kábelnyomvonalak háromirányú leágaztatásához kialakított merevített vízszintes T-idom, lekerekített belső ívekkel a kábelek kíméletes vezetéséhez.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-T-IDOM" },
            { label: "Kialakítás", value: "Vízszintes T-elágazás (90°)" },
            { label: "Oldalmagasság (H)", value: "60 mm" },
            { label: "Elérhető szélességek (B)", value: "100 / 200 / 300 mm" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "100 mm",
            height: "60 mm",
            thickness: "0,75 mm",
            span1_0: "—",
            span1_5: "—",
            span2_0: "—",
            span2_5: "—",
            span3_0: "—"
        },
        sizes: [
            { width: "100 mm", height: "60 mm", thickness: "0,75 mm", load: "Idom elem" },
            { width: "300 mm", height: "60 mm", thickness: "1,00 mm", load: "Idom elem" },
            { width: "600 mm", height: "60 mm", thickness: "1,25 mm", load: "Idom elem" }
        ]
    },
    {
        id: 6,
        code: "TT-FELSZ-45",
        category: "idomok",
        categoryName: "Kábeltálca idomok",
        name: "Függőleges felszálló / leszálló ív (45° / 90°)",
        image: "idom-felszallo.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Szintkülönbségek áthidalására szolgáló függőleges irányváltó elem (belső és külső ív kivitelben) kábeltálca és kábellétra rendszerekhez.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-FELSZ-45 / TT-FELSZ-90" },
            { label: "Szög", value: "45° vagy 90° (belső / külső ív)" },
            { label: "Oldalmagasság (H)", value: "60 mm" },
            { label: "Elérhető szélességek (B)", value: "100 – 600 mm" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "200 mm",
            height: "60 mm",
            thickness: "0,75 mm",
            span1_0: "—",
            span1_5: "—",
            span2_0: "—",
            span2_5: "—",
            span3_0: "—"
        },
        sizes: [
            { width: "200 mm", height: "60 mm", thickness: "0,75 mm", load: "Idom elem" },
            { width: "400 mm", height: "60 mm", thickness: "1,00 mm", load: "Idom elem" }
        ]
    },

    // --- EGYÉB KATEGÓRIA ---
    {
        id: 7,
        code: "TT-KONZ-FALI",
        category: "egyeb",
        categoryName: "Egyéb",
        name: "Fali és profilos tartókonzol (TT-SUP)",
        image: "tarto.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Nagy teherbírású fali konzol kábeltálcák és kábellétrák oldalfali vagy C-profilos tartószerkezetre történő rögzítéséhez. E30–E90 tűzállósági rendszerben is bevizsgált kivitel.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-SUP" },
            { label: "Elérhető konzolhossz", value: "150 / 250 / 350 / 450 / 550 / 650 mm" },
            { label: "Terhelhetőség", value: "1,5 kN – 4,5 kN (hossztól függően)" },
            { label: "Anyagvastagság", value: "2,0 mm – 3,0 mm" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "150 mm",
            height: "110 mm",
            thickness: "2,0 mm",
            span1_0: "—",
            span1_5: "—",
            span2_0: "—",
            span2_5: "—",
            span3_0: "—"
        },
        sizes: [
            { width: "150 mm (100-as tálcához)", height: "110 mm", thickness: "2,0 mm", load: "4,5 kN" },
            { width: "250 mm (200-as tálcához)", height: "125 mm", thickness: "2,0 mm", load: "3,6 kN" },
            { width: "450 mm (400-as tálcához)", height: "155 mm", thickness: "2,5 mm", load: "2,4 kN" },
            { width: "650 mm (600-as tálcához)", height: "180 mm", thickness: "3,0 mm", load: "1,8 kN" }
        ]
    },
    {
        id: 11,
        code: "TT-TOLD-CSAV",
        category: "egyeb",
        categoryName: "Egyéb",
        name: "Toldóelemek, elválasztó profil és M6 kötőelem készlet",
        image: "idom-toldo.jpeg",
        datasheetUrl: "adatlap.pdf",
        desc: "Rendszerazonos toldólemezek vágott tálcavégekhez, erős- és gyengeáramú kábeleket szétválasztó bordák, valamint korrózióálló M6×12 kapupánt csavar és peremes anya készletek.",
        specs: [
            { label: "Cikkszám / Típus", value: "TT-TOLD-CSAV" },
            { label: "Csavarméret", value: "M6 × 12 mm kapupánt csavar + recézett peremes anya" },
            { label: "Elválasztó borda", value: "H = 55 mm / 95 mm, L = 3000 mm" },
            { label: "Felületkezelés", value: "Szalaghorganyzott (Magnelis) / Tűzihorganyzott" }
        ],
        loadBySpan: {
            width: "M6 × 12 mm",
            height: "-",
            thickness: "-",
            span1_0: "—",
            span1_5: "—",
            span2_0: "—",
            span2_5: "—",
            span3_0: "—"
        },
        sizes: [
            { width: "M6 × 12 mm", height: "-", thickness: "-", load: "100 db-os kiszerelés" },
            { width: "Elválasztó profil", height: "55 mm", thickness: "0,75 mm", load: "3000 mm szálhossz" }
        ]
    }
];

let currentCategory = 'osszes';
let quoteCart = JSON.parse(localStorage.getItem('technotray_cart')) || [];

// =========================================================================
// 2. LETISZTULT TERMÉKKÁRTYÁK KIRAJZOLÁSA (CSAK KÉP, CÍMSOR, GOMB)
// =========================================================================
function renderProducts(category = 'osszes') {
    const productList = document.getElementById('product-list');
    if (!productList) return;

    const filtered = category === 'osszes'
        ? products
        : products.filter(p => p.category === category);

    productList.innerHTML = filtered.map(product => `
        <div class="card">
            <a href="termek-reszletek.html?id=${product.id}" class="card-img" style="text-decoration: none; display: flex;">
                <img src="${product.image}" alt="${product.name}"
                     style="width: 100%; height: 100%; object-fit: cover;"
                     onerror="this.style.display='none'; this.parentElement.insertAdjacentHTML('beforeend', '<span>[ ${product.categoryName} ]</span>');">
            </a>
            <div class="card-body" style="justify-content: space-between;">
                <h3 class="card-title" style="margin-bottom: 1.2rem;">
                    <a href="termek-reszletek.html?id=${product.id}" style="color: inherit; text-decoration: none;">
                        ${product.name}
                    </a>
                </h3>
                <button class="add-quote-btn" onclick="addToCart(${product.id}, this)">
                    + Ajánlatkérőhöz adás
                </button>
            </div>
        </div>
    `).join('');
}

function filterProducts(category, btnElement) {
    currentCategory = category;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
    renderProducts(category);
}

// =========================================================================
// 3. EGYEDI TERMÉK ADATLAP OLDAL KIRAJZOLÁSA (termek-reszletek.html)
// =========================================================================
function renderProductDetail() {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'), 10);
    const product = products.find(p => p.id === productId) || products[0];

    const bannerTitle = document.getElementById('detail-banner-title');
    if (bannerTitle) bannerTitle.textContent = product.name;
    document.title = `${product.name} | TechnoTray`;

    const specsRows = product.specs.map(s => `
        <tr>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray); font-weight: 600; color: var(--navy-dark); width: 38%; background: #f8fafc;">${s.label}</td>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray); color: var(--text-main);">${s.value}</td>
        </tr>
    `).join('');

    const showLoadTable = product.category === 'kabeltalca';
    const fallbackSize = (product.sizes && product.sizes[0]) || {};
    const spanData = product.loadBySpan || {
        width: fallbackSize.width || "-",
        height: fallbackSize.height || "-",
        thickness: fallbackSize.thickness || "-",
        span1_0: "—",
        span1_5: "—",
        span2_0: "—",
        span2_5: "—",
        span3_0: "—"
    };

    const sizeRowHtml = `
        <tr>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray); font-weight: 600;">${spanData.width}</td>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray);">${spanData.height}</td>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray);">${spanData.thickness}</td>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray); text-align: center;">${spanData.span1_0}</td>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray); text-align: center;">${spanData.span1_5}</td>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray); text-align: center;">${spanData.span2_0}</td>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray); text-align: center;">${spanData.span2_5}</td>
            <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border-gray); text-align: center;">${spanData.span3_0}</td>
        </tr>
    `;

    const loadTableSectionHtml = showLoadTable ? `
        <div style="background: var(--white); padding: 2rem; border-radius: 8px; border: 1px solid var(--border-gray); margin-top: 2.5rem;">
            <div class="section-header" style="margin-bottom: 1.2rem;">
                <h2>Terhelhetőségi adatok támaszköz szerint</h2>
                <div class="accent-line"></div>
            </div>
            <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
                    <thead>
                        <tr style="background-color: var(--navy-dark); color: var(--white);">
                            <th style="padding: 0.8rem 1rem;">Szélesség</th>
                            <th style="padding: 0.8rem 1rem;">Oldalmagasság</th>
                            <th style="padding: 0.8rem 1rem;">Lemezvastagság</th>
                            <th style="padding: 0.8rem 1rem; text-align: center;">1,0 m támaszköz</th>
                            <th style="padding: 0.8rem 1rem; text-align: center;">1,5 m támaszköz</th>
                            <th style="padding: 0.8rem 1rem; text-align: center;">2,0 m támaszköz</th>
                            <th style="padding: 0.8rem 1rem; text-align: center;">2,5 m támaszköz</th>
                            <th style="padding: 0.8rem 1rem; text-align: center;">3,0 m támaszköz</th>
                        </tr>
                    </thead>
                    <tbody>${sizeRowHtml}</tbody>
                </table>
            </div>
        </div>
    ` : '';

    container.innerHTML = `
        <div class="product-detail-grid">
            <!-- Bal oldal: Termékfotó és PDF adatlap letöltés -->
            <div>
                <div class="detail-image-box">
                    <img src="${product.image}" alt="${product.name}"
                         style="width: 100%; height: 100%; object-fit: contain;"
                         onerror="this.style.display='none'; this.parentElement.insertAdjacentHTML('beforeend', '<span>[ ${product.name} ]</span>');">
                </div>
                <div style="margin-top: 1.2rem; display: flex; gap: 12px; flex-wrap: wrap;">
                    <a href="${product.datasheetUrl}" download="adatlap.pdf" class="btn-download-bim" style="flex: 1; padding: 0.85rem 1rem;">
                        &#128196; Műszaki adatlap letöltése (PDF)
                    </a>
                    <a href="bim-3d.html" class="btn-view-3d" style="flex: 1; padding: 0.85rem 1rem; text-align: center; text-decoration: none;">
                        &#129482; 3D / BIM modell megtekintése
                    </a>
                </div>
            </div>

            <!-- Jobb oldal: Leírás, műszaki adatok és ajánlatkérés -->
            <div style="background: var(--white); padding: 2rem; border-radius: 8px; border: 1px solid var(--border-gray);">
                <span class="card-category">${product.categoryName} • ${product.code}</span>
                <h2 style="color: var(--navy-dark); font-size: 1.6rem; margin: 0.3rem 0 1rem;">${product.name}</h2>
                <p style="color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.7;">${product.desc}</p>

                <button class="submit-quote-btn" style="margin-bottom: 2rem;" onclick="addToCart(${product.id}, this)">
                    + Ajánlatkérőhöz adás
                </button>

                <h3 style="color: var(--navy-dark); margin-bottom: 0.8rem; font-size: 1.15rem;">Műszaki tulajdonságok</h3>
                <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--border-gray); font-size: 0.92rem; margin-bottom: 2rem;">
                    <tbody>${specsRows}</tbody>
                </table>
            </div>
        </div>

        ${loadTableSectionHtml}
    `;
}

// =========================================================================
// 4. AJÁNLATKÉRŐ KOSÁR KEZELÉSE
// =========================================================================
function saveCart() {
    localStorage.setItem('technotray_cart', JSON.stringify(quoteCart));
    updateCartCount();
}

function updateCartCount() {
    const countSpan = document.getElementById('cart-count');
    if (countSpan) {
        const totalQty = quoteCart.reduce((sum, item) => sum + item.qty, 0);
        countSpan.textContent = totalQty;
    }
}

function addToCart(productId, btnElement) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = quoteCart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        quoteCart.push({
            id: product.id,
            code: product.code,
            name: product.name,
            qty: 1
        });
    }

    saveCart();
    renderQuoteModalContent();

    if (btnElement) {
        const originalText = btnElement.innerHTML;
        btnElement.innerHTML = "✓ Hozzáadva az ajánlatkérőhöz";
        btnElement.style.backgroundColor = "#0052B4";
        setTimeout(() => {
            btnElement.innerHTML = originalText;
            btnElement.style.backgroundColor = "";
        }, 1200);
    }
}

function updateItemQty(productId, delta) {
    const itemIndex = quoteCart.findIndex(item => item.id === productId);
    if (itemIndex === -1) return;

    quoteCart[itemIndex].qty += delta;
    if (quoteCart[itemIndex].qty <= 0) {
        quoteCart.splice(itemIndex, 1);
    }

    saveCart();
    renderQuoteModalContent();
}

// =========================================================================
// 5. FELUGRÓ AJÁNLATKÉRŐ ABLAK (MODAL)
// =========================================================================
function initModal() {
    const container = document.getElementById('modal-container');
    if (!container) return;

    container.innerHTML = `
        <div class="modal-overlay" id="quote-modal" onclick="if(event.target === this) toggleModal()">
            <div class="modal">
                <div class="modal-header">
                    <div>
                        <div class="modal-subtitle">TECHNOTRAY B2B AJÁNLATKÉRÉS</div>
                        <h2>Kiválasztott tételek</h2>
                    </div>
                    <button class="close-btn" onclick="toggleModal()">&times;</button>
                </div>

                <div class="quote-list" id="quote-items-list"></div>

                <form id="quote-form" onsubmit="submitQuoteRequest(event)">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="q-name">Név / Kapcsolattartó *</label>
                            <input type="text" id="q-name" required placeholder="Pl. Nagy Péter">
                        </div>
                        <div class="form-group">
                            <label for="q-company">Cégnév / Adószám</label>
                            <input type="text" id="q-company" placeholder="Pl. Villamos Kivitelező Kft.">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="q-email">E-mail cím *</label>
                            <input type="email" id="q-email" required placeholder="nev@ceg.hu">
                        </div>
                        <div class="form-group">
                            <label for="q-phone">Telefonszám *</label>
                            <input type="tel" id="q-phone" required placeholder="+36 30 123 4567">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="q-note">Projekt megjegyzés (pl. kívánt szélesség, szálhossz, E30–E90 igény)</label>
                        <textarea id="q-note" rows="3" placeholder="Írja meg a kívánt szélességi méreteket (pl. 200 mm / 400 mm) vagy egyéb műszaki igényt..."></textarea>
                    </div>
                    <button type="submit" class="submit-quote-btn">Ajánlatkérés elküldése</button>
                </form>
            </div>
        </div>
    `;
    renderQuoteModalContent();
}

function renderQuoteModalContent() {
    const listEl = document.getElementById('quote-items-list');
    if (!listEl) return;

    if (quoteCart.length === 0) {
        listEl.innerHTML = `<div class="empty-cart-msg">Az ajánlatkérő lista jelenleg üres. Válasszon termékeket a katalógusból!</div>`;
        return;
    }

    listEl.innerHTML = quoteCart.map(item => `
        <div class="quote-item">
            <div>
                <div class="quote-item-code">${item.code}</div>
                <strong>${item.name}</strong>
            </div>
            <div class="qty-controls">
                <button type="button" class="qty-btn" onclick="updateItemQty(${item.id}, -1)">−</button>
                <span style="min-width: 45px; text-align: center; font-weight: 700;">${item.qty} db/szál</span>
                <button type="button" class="qty-btn" onclick="updateItemQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
}

function toggleModal() {
    const modal = document.getElementById('quote-modal');
    if (!modal) return;

    if (modal.style.display === 'flex') {
        modal.style.display = 'none';
    } else {
        renderQuoteModalContent();
        modal.style.display = 'flex';
    }
}

async function submitQuoteRequest(event) {
    event.preventDefault();
    if (quoteCart.length === 0) {
        alert("Kérjük, adjon hozzá legalább egy terméket az ajánlatkéréshez!");
        return;
    }

    const form = event.target;
    const submitBtn = form.querySelector('.submit-quote-btn');
    const originalBtnText = submitBtn.innerText;

    const name = document.getElementById('q-name').value.trim();
    const company = document.getElementById('q-company').value.trim();
    const email = document.getElementById('q-email').value.trim();
    const phone = document.getElementById('q-phone').value.trim();
    const note = document.getElementById('q-note').value.trim();

    const itemsFormatted = quoteCart
        .map(item => `• [${item.code}] ${item.name} — ${item.qty} db/szál`)
        .join("\n");

    submitBtn.disabled = true;
    submitBtn.innerText = "Küldés folyamatban...";

    try {
        const response = await fetch("https://formspree.io/f/xoewlekp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                _subject: `Új TechnoTray ajánlatkérés – ${name}${company ? ' (' + company + ')' : ''}`,
                Nev: name,
                Cegnev: company || "Nincs megadva",
                email: email,
                Telefonszam: phone,
                Megjegyzes: note || "Nincs megjegyzés",
                Kert_termekek: itemsFormatted
            })
        });

        if (response.ok) {
            alert(`Köszönjük, ${name}! Ajánlatkérését sikeresen elküldtük, műszaki csapatunk hamarosan felveszi Önnel a kapcsolatot.`);
            quoteCart = [];
            saveCart();
            form.reset();
            toggleModal();
        } else {
            alert("Hiba történt az ajánlatkérés küldésekor. Kérjük, próbálja újra, vagy írjon az info@technosolar.hu címre!");
        }
    } catch (error) {
        alert("Hálózati hiba történt. Ellenőrizze az internetkapcsolatot, és próbálja újra!");
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = originalBtnText;
    }
}

// =========================================================================
// 6. INDÍTÁS OLDALBETÖLTÉSKOR
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('osszes');
    renderProductDetail();
    initModal();
    updateCartCount();
});