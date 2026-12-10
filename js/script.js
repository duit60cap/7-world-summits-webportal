const STORAGE_KEYS = {
  SUMMITS: "w7s_summits_v1",
  BOOKINGS: "w7s_bookings_v1",
  PAYMENTS: "w7s_payments_v1",
  PROMO: "w7s_promo_v1",
  USERS: "w7s_users_v1",
  USER: "w7s_user_v1",
  ADMIN: "w7s_admin_v1",
  PENDING_CHECKOUT: "w7s_pending_checkout_v1",
  RESERVATION_DRAFT: "w7s_reservation_draft_v1"
};

const DEFAULT_SUMMITS = [
  {
    id: "everest",
    code: "W7S-01",
    name: "Gunung Everest",
    continent: "Asia",
    elevation: "8.849 mdpl",
    image: "puncak everest.jpg",
    location: "Himalaya (Perbatasan Nepal & Tibet)",
    description:
      "Puncak tertinggi di dunia dengan tantangan udara tipis zona kematian serta gletser curam. Akses resmi umumnya via EBC Sisi Selatan (Nepal via Lukla) atau Basecamp Sisi Utara (Tibet).",
    standardDays: 7,
    standardLabel: "7 Hari 6 Malam",
    campPrice: 125000000,
    tripDailyPrice: 18500000,
    campFacilities: "Permit ekspedisi, Basecamp & tenda ekspedisi, logistik, guide/sherpa, transfer rute",
    tripFacilities: "Izin akses harian, briefing jalur & safety, guide pendamping, logistik harian",
    campGearAddOn: 2500000,
    tripGearAddOn: 750000,
    maxQuota: 40,
    bookedQuota: 8,
    status: "Buka Normal"
  },
  {
    id: "aconcagua",
    code: "W7S-02",
    name: "Gunung Aconcagua",
    continent: "Amerika Selatan",
    elevation: "6.961 mdpl",
    image: "puncak aconcagua.jpg",
    location: "Pegunungan Andes, Argentina",
    description:
      "Puncak tertinggi di Benua Amerika yang terkenal dengan angin dingin kencang meski tanpa panjat tebing teknis. Rute resmi dimulai lewat Horcones menuju Plaza de Mulas atau Plaza Argentina.",
    standardDays: 6,
    standardLabel: "6 Hari 5 Malam",
    campPrice: 68000000,
    tripDailyPrice: 11500000,
    campFacilities: "Permit Andes, tenda & basecamp, makan & logistik, guide gunung, transfer darat",
    tripFacilities: "Permit harian, pendamping jalur, air & logistik harian, briefing cuaca",
    campGearAddOn: 1800000,
    tripGearAddOn: 550000,
    maxQuota: 60,
    bookedQuota: 12,
    status: "Buka Normal"
  },
  {
    id: "denali",
    code: "W7S-03",
    name: "Gunung Denali",
    continent: "Amerika Utara",
    elevation: "6.190 mdpl",
    image: "puncak denali.jpg",
    location: "Alaska, Amerika Serikat",
    description:
      "Puncak tertinggi di Amerika Utara dengan suhu arktik ekstrem dan medan gletser curam. Jalur utama West Buttress diakses pesawat kecil ber-ski dari Talkeetna ke Kahiltna Glacier Basecamp.",
    standardDays: 7,
    standardLabel: "7 Hari 6 Malam",
    campPrice: 98000000,
    tripDailyPrice: 15000000,
    campFacilities: "Permit gletser, penerbangan ski-plane Talkeetna, tenda arktik, logistik, guide",
    tripFacilities: "Akses rute terjadwal, briefing keselamatan gletser, guide & logistik harian",
    campGearAddOn: 2200000,
    tripGearAddOn: 650000,
    maxQuota: 45,
    bookedQuota: 6,
    status: "Waspada Cuaca"
  },
  {
    id: "kilimanjaro",
    code: "W7S-04",
    name: "Gunung Kilimanjaro",
    continent: "Afrika",
    elevation: "5.895 mdpl",
    image: "puncak kilimanjaro.jpg",
    location: "Tanzania, Afrika Timur",
    description:
      "Gunung berapi tidur berdiri bebas tertinggi di dunia dengan transisi lima zona iklim. Pintu masuk resmi populer meliputi Marangu, Machame, Lemosho, dan Rongai.",
    standardDays: 5,
    standardLabel: "5 Hari 4 Malam",
    campPrice: 46000000,
    tripDailyPrice: 9200000,
    campFacilities: "Permit Taman Nasional Kilimanjaro, tenda/hut, makan & logistik, guide & kru",
    tripFacilities: "Permit harian, guide resmi, makan siang & air minum jalur, antar jemput gerbang",
    campGearAddOn: 1500000,
    tripGearAddOn: 450000,
    maxQuota: 80,
    bookedQuota: 18,
    status: "Buka Normal"
  },
  {
    id: "elbrus",
    code: "W7S-05",
    name: "Gunung Elbrus",
    continent: "Eropa",
    elevation: "5.642 mdpl",
    image: "puncak elbrus.jpg",
    location: "Pegunungan Kaukasus, Rusia",
    description:
      "Gunung berapi tidak aktif berkubah es ganda di Kaukasus, titik tertinggi di Eropa. Pendakian resmi umumnya mulai dari Lembah Baksan menuju Garabashi (selatan) atau Emmanuel Glade (utara).",
    standardDays: 5,
    standardLabel: "5 Hari 4 Malam",
    campPrice: 44000000,
    tripDailyPrice: 8800000,
    campFacilities: "Permit & registrasi jalur, akomodasi/tenda basecamp, logistik, guide, lift/transfer",
    tripFacilities: "Izin jalur harian, guide pendamping, logistik perjalanan & briefing cuaca",
    campGearAddOn: 1400000,
    tripGearAddOn: 450000,
    maxQuota: 70,
    bookedQuota: 10,
    status: "Buka Normal"
  },
  {
    id: "vinson",
    code: "W7S-06",
    name: "Gunung Vinson",
    continent: "Antartika",
    elevation: "4.892 mdpl",
    image: "puncak vinson.jpg",
    location: "Pegunungan Sentinel, Antartika",
    description:
      "Puncak tertinggi dan paling terpencil di Antartika dengan hamparan es abadi dan suhu beku ekstrem. Ekspedisi resmi diakses lewat penerbangan dari Chili ke Union Glacier lalu Vinson Basecamp.",
    standardDays: 7,
    standardLabel: "7 Hari 6 Malam",
    campPrice: 165000000,
    tripDailyPrice: 24000000,
    campFacilities: "Permit ekspedisi Antartika, penerbangan Union Glacier–Vinson, tenda & logistik, guide",
    tripFacilities: "Akses & briefing ekspedisi terjadwal, komunikasi darurat, logistik & guide",
    campGearAddOn: 2800000,
    tripGearAddOn: 850000,
    maxQuota: 30,
    bookedQuota: 4,
    status: "Buka Normal"
  },
  {
    id: "jaya",
    code: "W7S-07",
    name: "Puncak Jaya (Carstensz Pyramid)",
    continent: "Australasia",
    elevation: "4.884 mdpl",
    image: "puncak jaya.jpg",
    location: "Pegunungan Sudirman, Papua, Indonesia",
    description:
      "Puncak tertinggi di Oseania sekaligus paling teknis di Seven Summits berupa tebing batu karst vertikal. Akses resmi melalui penerbangan perintis ke Sugapa/Ilaga lalu Basecamp Lembah Kuning.",
    standardDays: 6,
    standardLabel: "6 Hari 5 Malam",
    campPrice: 52000000,
    tripDailyPrice: 9800000,
    campFacilities: "Simaksi & izin kawasan, penerbangan perintis/akses, tenda & logistik, guide teknis",
    tripFacilities: "Izin akses harian, guide teknis & peralatan pengaman dasar, logistik perjalanan",
    campGearAddOn: 1600000,
    tripGearAddOn: 500000,
    maxQuota: 50,
    bookedQuota: 14,
    status: "Buka Normal"
  }
];

const SOP_GEAR = [
  { title: "Carrier / Pack Ekspedisi (50L–80L)", sub: "Disesuaikan kapasitas beban & cuaca ekstrem" },
  { title: "Sistem Lapisan Pakaian (Base, Mid & Shell)", sub: "Thermal/insulated, windproof & waterproof" },
  { title: "Sepatu Gunung / Mountaineering Boot", sub: "Sol anti-slip & kompatibel crampon sesuai medan" },
  { title: "Sleeping Bag & Matras Insulasi", sub: "Rating suhu rendah sesuai zona ketinggian & salju" },
  { title: "Headlamp / Senter + Baterai Cadangan", sub: "Tahan suhu dingin & pencahayaan summit push" },
  { title: "Jas Hujan / Raincoat Setelan", sub: "Perlindungan tambahan saat badai/hujan gunung" },
  { title: "Obat Pribadi & P3K Standar Ekspedisi", sub: "Termasuk pertolongan pertama & antisipasi ketinggian" },
  { title: "Hidrasi & Logistik Berkalori Tinggi", sub: "Min. 3 liter air/cairan elektrolit + camilan energi" }
];

function formatIDR(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isFutureOrTodayISO(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr || "")) return false;
  return dateStr >= getTodayISO();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((email || "").trim());
}

function isValidFullName(name) {
  const cleaned = (name || "").trim();
  if (cleaned.length < 2) return false;
  return /^[A-Za-zÀ-ÖØ-öø-ÿ\s'.-]+$/.test(cleaned);
}

function passesLuhn(digits) {
  if (!/^\d{13,19}$/.test(digits)) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i]);
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function isValidSwiftRef(val) {
  const cleaned = (val || "").trim().toUpperCase();
  const bicRegex = /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/;
  const refRegex = /^SWIFT-[A-Z0-9]{2,8}-\d{4,10}$/;
  return bicRegex.test(cleaned) || refRegex.test(cleaned);
}

function isValidPayPalRef(val) {
  const cleaned = (val || "").trim();
  const ppRefRegex = /^PP-[A-Z0-9]{2,8}-\d{4,10}$/i;
  return isValidEmail(cleaned) || ppRefRegex.test(cleaned);
}

function getSummits() {
  const saved = localStorage.getItem(STORAGE_KEYS.SUMMITS);
  if (!saved) {
    localStorage.setItem(STORAGE_KEYS.SUMMITS, JSON.stringify(DEFAULT_SUMMITS));
    return [...DEFAULT_SUMMITS];
  }
  try {
    return JSON.parse(saved);
  } catch {
    return [...DEFAULT_SUMMITS];
  }
}

function saveSummits(data) {
  localStorage.setItem(STORAGE_KEYS.SUMMITS, JSON.stringify(data));
}

function getPromo() {
  const saved = localStorage.getItem(STORAGE_KEYS.PROMO);
  if (!saved) {
    const def = { code: "SUMMIT2027", discountAmount: 500000, active: true };
    localStorage.setItem(STORAGE_KEYS.PROMO, JSON.stringify(def));
    return def;
  }
  const parsed = JSON.parse(saved);
  if (parsed.code === "SUMMIT2026") {
    parsed.code = "SUMMIT2027";
    localStorage.setItem(STORAGE_KEYS.PROMO, JSON.stringify(parsed));
  }
  return parsed;
}

function getBookings() {
  const saved = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
  if (!saved) {
    const def = [
      {
        invoice: "INV-801101",
        bookedAt: "10/12/2026, 09.30.00",
        paidAt: "10/12/2026, 09.42.15",
        climbDate: "2027-01-15",
        leader: "Sigit Janarto",
        customerEmail: "sigit@example.com",
        participants: 6,
        summitId: "kilimanjaro",
        summitName: "Gunung Kilimanjaro (5.895 mdpl)",
        mode: "pendakian",
        days: 5,
        paymentMethod: "International Card (Visa / Mastercard)",
        paymentStatus: "Lunas",
        total: 248400000,
        discount: 27600000
      }
    ];
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(def));
    return def;
  }
  const list = JSON.parse(saved);
  return list.map((b) => ({
    ...b,
    paymentStatus: b.paymentStatus || "Lunas"
  }));
}

function saveBookings(list) {
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(list));
}

/* ===== LOGIKA KUOTA HARIAN PER TANGGAL PENDAKIAN ===== */
function getBookedQuotaForDate(summitId, dateStr) {
  if (!dateStr) return 0;
  const bookings = getBookings();
  return bookings.reduce((sum, b) => {
    const isSameSummit = b.summitId === summitId;
    const isSameDate = b.climbDate === dateStr;
    const isActive = (b.paymentStatus || "Lunas") !== "Dibatalkan";
    if (isSameSummit && isSameDate && isActive) {
      return sum + Number(b.participants || 0);
    }
    return sum;
  }, 0);
}

function getRemainingQuotaForDate(summit, dateStr) {
  const maxQ = Number(summit.maxQuota || 0);
  const bookedOnDate = getBookedQuotaForDate(summit.id, dateStr);
  return Math.max(0, maxQ - bookedOnDate);
}

function getPayments() {
  const saved = localStorage.getItem(STORAGE_KEYS.PAYMENTS);
  if (!saved) {
    const def = [
      {
        invoice: "INV-411685",
        customerName: "Budi Santoso",
        method: "International Card (Visa / Mastercard)",
        category: "card",
        discount: 500000,
        netAmount: 11550000
      },
      {
        invoice: "INV-801101",
        customerName: "Sigit Janarto",
        method: "International Card (Visa / Mastercard)",
        category: "card",
        discount: 27600000,
        netAmount: 248400000
      }
    ];
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(def));
    return def;
  }
  return JSON.parse(saved);
}

function savePayments(list) {
  localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(list));
}

function getUsers() {
  const saved = localStorage.getItem(STORAGE_KEYS.USERS);
  if (!saved) {
    const def = [
      {
        name: "Sigit Janarto",
        email: "sigit@example.com",
        password: "user123",
        country: "Indonesia",
        dialCode: "+62",
        phone: "81234567890"
      }
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(def));
    return def;
  }
  return JSON.parse(saved);
}

function saveUsers(list) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(list));
}

function getActiveUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || "null");
  } catch {
    return null;
  }
}

function renderUserNavAuth() {
  const navAuth = document.getElementById("userNavAuth");
  if (!navAuth) return;
  const user = getActiveUser();
  if (user && user.name) {
    navAuth.innerHTML = `<button class="nav-btn danger" type="button" onclick="logoutUser()">Logout (${user.name})</button>`;
  } else {
    navAuth.innerHTML = `
      <a class="nav-btn" href="login.html">Login</a>
      <a class="nav-btn" href="login.html?mode=register">Daftar</a>
    `;
  }
}

function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.USER);
  location.reload();
}

function getStatusBadgeClass(status) {
  if (status === "Waspada Cuaca" || status === "Menunggu Pembayaran") return "status-waspada";
  if (status === "Ditutup" || status === "Dibatalkan") return "status-tutup";
  return "status-normal";
}

/* ================= BERANDA (index.html) ================= */
function initHomePage() {
  const grid = document.getElementById("summitsGrid");
  const tariffBody = document.getElementById("tariffTableBody");
  const sopGrid = document.getElementById("sopGrid");
  if (!grid || !tariffBody || !sopGrid) return;

  const isGuestView = new URLSearchParams(window.location.search).get("guest") === "1";
  const navAuth = document.getElementById("userNavAuth");
  if (isGuestView && navAuth) {
    navAuth.innerHTML = `
      <a class="nav-btn" href="login.html">Login</a>
      <a class="nav-btn" href="login.html?mode=register">Daftar</a>
    `;
  } else {
    renderUserNavAuth();
  }

  const summits = getSummits();
  const refDate = getTodayISO();

  grid.innerHTML = summits
    .map((s) => {
      const remaining = getRemainingQuotaForDate(s, refDate);
      return `
        <article class="summit-box">
          <div>
            <div class="square-img-wrap">
              <img src="${encodeURI(s.image)}" alt="${s.name}">
            </div>
            <span class="status-pill ${getStatusBadgeClass(s.status)}">${s.status}</span>
            <h3 class="summit-name">${s.name}</h3>
            <div class="summit-meta">${s.continent} • ${s.elevation}</div>
            <p class="summit-desc">${s.description}</p>
          </div>
          <div class="summit-quota">
            Kuota (${refDate}): ${remaining} / ${s.maxQuota} slot tersisa
          </div>
        </article>
      `;
    })
    .join("");

  window.renderTariffMode = function (mode) {
    document.querySelectorAll("[data-tariff-mode]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tariff-mode") === mode);
    });

    tariffBody.innerHTML = summits
      .map((s) => {
        const isCamp = mode === "pendakian";
        const durationText = isCamp ? s.standardLabel : "Harian (1–N Hari)";
        const priceText = isCamp
          ? `${formatIDR(s.campPrice)} / orang`
          : `${formatIDR(s.tripDailyPrice)} / orang / hari`;
        const facilitiesText = isCamp ? s.campFacilities : s.tripFacilities;
        return `
          <tr>
            <td><strong>${s.code}</strong></td>
            <td><strong>${s.name}</strong><br><small>${s.continent}</small></td>
            <td>${s.elevation}</td>
            <td>${durationText}</td>
            <td><strong>${priceText}</strong></td>
            <td>${facilitiesText}</td>
          </tr>
        `;
      })
      .join("");
  };

  renderTariffMode("pendakian");

  sopGrid.innerHTML = SOP_GEAR.map(
    (g) => `
      <div class="sop-item">
        ${g.title}
        <span class="sop-sub">${g.sub}</span>
      </div>
    `
  ).join("");
}

/* ================= RESERVASI (reservasi.html) ================= */
function initReservationPage() {
  const form = document.getElementById("reservationForm");
  if (!form) return;

  renderUserNavAuth();

  const summits = getSummits();
  const promo = getPromo();
  const selectSummit = document.getElementById("summitSelect");
  const modeSelect = document.getElementById("modeSelect");
  const daysInput = document.getElementById("daysInput");
  const participantsInput = document.getElementById("participantsInput");
  const gearSelect = document.getElementById("gearSelect");
  const promoInput = document.getElementById("promoInput");
  const leaderInput = document.getElementById("leaderName");
  const dateInput = document.getElementById("climbDate");
  const itineraryList = document.getElementById("itineraryList");
  const btnGenerateItinerary = document.getElementById("btnGenerateItinerary");
  const btnResetItinerary = document.getElementById("btnResetItinerary");

  const preModal = document.getElementById("prePaymentModal");
  const accModal = document.getElementById("requireAccountModal");

  const todayISO = getTodayISO();
  dateInput.min = todayISO;
  dateInput.value = todayISO;

  const draftRaw =
    localStorage.getItem(STORAGE_KEYS.PENDING_CHECKOUT) ||
    localStorage.getItem(STORAGE_KEYS.RESERVATION_DRAFT);

  const activeUser = getActiveUser();
  let parsedDraft = null;
  if (draftRaw) {
    try {
      parsedDraft = JSON.parse(draftRaw);
    } catch {
      parsedDraft = null;
    }
  }

  if (parsedDraft) {
    if (parsedDraft.climbDate && isFutureOrTodayISO(parsedDraft.climbDate)) {
      dateInput.value = parsedDraft.climbDate;
    }
  }

  function refreshSummitOptions(keepSummitId) {
    const activeDate = dateInput.value || todayISO;
    const currentVal = keepSummitId || selectSummit.value;
    selectSummit.innerHTML = summits
      .map((s) => {
        const rem = getRemainingQuotaForDate(s, activeDate);
        return `<option value="${s.id}">${s.name} (${s.elevation}) — Sisa ${rem} slot (${activeDate})</option>`;
      })
      .join("");
    if (currentVal && summits.some((s) => s.id === currentVal)) {
      selectSummit.value = currentVal;
    }
  }

  refreshSummitOptions(parsedDraft && parsedDraft.summitId);

  if (parsedDraft) {
    if (parsedDraft.mode) modeSelect.value = parsedDraft.mode;
    if (parsedDraft.days) daysInput.value = parsedDraft.days;
    if (parsedDraft.participants) participantsInput.value = parsedDraft.participants;
    if (typeof parsedDraft.withGear === "boolean") gearSelect.value = parsedDraft.withGear ? "yes" : "no";
    if (parsedDraft.promoCode) promoInput.value = parsedDraft.promoCode;
    leaderInput.value = parsedDraft.leader || (activeUser && activeUser.name) || "";
  } else if (activeUser && activeUser.name) {
    leaderInput.value = activeUser.name;
  }

  function getSelectedSummit() {
    return summits.find((s) => s.id === selectSummit.value) || summits[0];
  }

  function saveDraftState() {
    const s = getSelectedSummit();
    const draft = {
      leader: leaderInput.value.trim(),
      summitId: s.id,
      mode: modeSelect.value,
      days: Math.max(1, Number(daysInput.value) || 1),
      climbDate: dateInput.value,
      participants: Math.max(1, Number(participantsInput.value) || 1),
      withGear: gearSelect.value === "yes",
      promoCode: promoInput.value.trim()
    };
    localStorage.setItem(STORAGE_KEYS.RESERVATION_DRAFT, JSON.stringify(draft));
  }

  function syncModeAndDuration() {
    const s = getSelectedSummit();
    const isCamp = modeSelect.value === "pendakian";
    if (isCamp) {
      daysInput.value = s.standardDays;
      daysInput.min = s.standardDays;
      daysInput.readOnly = true;
    } else {
      daysInput.readOnly = false;
      daysInput.min = 1;
      if (Number(daysInput.value) < 1) daysInput.value = 1;
    }
    generateItinerary();
    calculateEstimate();
    saveDraftState();
  }

  function generateItinerary() {
    const s = getSelectedSummit();
    const mode = modeSelect.value;
    const totalDays = Math.max(1, Number(daysInput.value) || 1);
    const titleEl = document.getElementById("itineraryHeading");
    if (titleEl) {
      titleEl.textContent = `Rencana Perjalanan (${totalDays} Hari — ${
        mode === "pendakian" ? "Pendakian & Camp" : "Trip Harian"
      }):`;
    }

    const items = [];
    for (let d = 1; d <= totalDays; d++) {
      let desc = "";
      if (mode === "pendakian") {
        if (d === 1) {
          desc = `Registrasi, pengecekan perlengkapan SOP & briefing ekspedisi ${s.name}.`;
        } else if (d === totalDays) {
          desc = `Turun ke basecamp/pos akhir, rekap logistik & penutupan jalur ${s.name}.`;
        } else if (d === totalDays - 1) {
          desc = `Summit push / pergerakan menuju titik puncak ${s.name} & camp lanjutan.`;
        } else {
          desc = `Aklimatisasi ketinggian & pergerakan camp tahap ke-${d} di ${s.name}.`;
        }
      } else {
        desc = `Sesi trip harian (${d}/${totalDays}): briefing keselamatan, eksplorasi rute terukur & evaluasi kondisi cuaca ${s.name}.`;
      }
      items.push(`<div class="itinerary-item"><strong>Hari ke-${d}:</strong> ${desc}</div>`);
    }
    itineraryList.innerHTML = items.join("");
  }

  function getDiscountRate(count) {
    if (count >= 10) return 0.15;
    if (count >= 5) return 0.10;
    return 0;
  }

  function calculateEstimate() {
    const s = getSelectedSummit();
    const mode = modeSelect.value;
    const days = Math.max(1, Number(daysInput.value) || 1);
    const pax = Math.max(1, Number(participantsInput.value) || 1);
    const withGear = gearSelect.value === "yes";

    const basePerPax = mode === "pendakian" ? s.campPrice : s.tripDailyPrice * days;
    const gearPerPax = withGear
      ? mode === "pendakian"
        ? s.campGearAddOn
        : s.tripGearAddOn * days
      : 0;

    const subtotal = (basePerPax + gearPerPax) * pax;
    const groupRate = getDiscountRate(pax);
    const groupDiscount = Math.round(subtotal * groupRate);

    const enteredPromo = (promoInput.value || "").trim().toUpperCase();
    const promoDiscount =
      promo.active && enteredPromo && enteredPromo === promo.code.toUpperCase()
        ? Number(promo.discountAmount)
        : 0;

    const totalDiscount = groupDiscount + promoDiscount;
    const grandTotal = Math.max(0, subtotal - totalDiscount);

    document.getElementById("sumModeLabel").textContent =
      mode === "pendakian"
        ? `Pendakian & Camp (${s.standardLabel})`
        : `Trip (${days} Hari)`;
    document.getElementById("sumBasePax").textContent = `${formatIDR(basePerPax)} x ${pax} org`;
    document.getElementById("sumGear").textContent = withGear
      ? `${formatIDR(gearPerPax)} x ${pax} org (${formatIDR(gearPerPax * pax)})`
      : "Rp 0 (Bawa Sendiri)";
    document.getElementById("sumDiscount").textContent = `- ${formatIDR(totalDiscount)} (${Math.round(
      groupRate * 100
    )}% rombongan${promoDiscount > 0 ? " + promo" : ""})`;
    document.getElementById("sumTotal").textContent = formatIDR(grandTotal);

    return {
      summit: s,
      mode,
      days,
      pax,
      withGear,
      subtotal,
      discount: totalDiscount,
      total: grandTotal
    };
  }

  selectSummit.addEventListener("change", syncModeAndDuration);
  modeSelect.addEventListener("change", syncModeAndDuration);
  dateInput.addEventListener("change", () => {
    refreshSummitOptions(selectSummit.value);
    saveDraftState();
  });
  daysInput.addEventListener("input", () => {
    generateItinerary();
    calculateEstimate();
    saveDraftState();
  });
  participantsInput.addEventListener("input", () => {
    calculateEstimate();
    saveDraftState();
  });
  gearSelect.addEventListener("change", () => {
    calculateEstimate();
    saveDraftState();
  });
  promoInput.addEventListener("input", () => {
    calculateEstimate();
    saveDraftState();
  });
  leaderInput.addEventListener("input", saveDraftState);

  btnGenerateItinerary.addEventListener("click", generateItinerary);
  btnResetItinerary.addEventListener("click", () => {
    daysInput.value = modeSelect.value === "pendakian" ? getSelectedSummit().standardDays : 1;
    generateItinerary();
    calculateEstimate();
    saveDraftState();
  });

  let pendingPayloadToConfirm = null;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = getActiveUser();
    if (!user || !user.email) {
      saveDraftState();
      accModal.classList.add("open");
      return;
    }

    const leaderName = leaderInput.value.trim();
    if (!isValidFullName(leaderName)) {
      alert("Nama ketua rombongan minimal 2 huruf dan tidak boleh berisi angka/simbol tidak valid.");
      return;
    }

    const climbDate = dateInput.value;
    if (!isFutureOrTodayISO(climbDate)) {
      alert(`Rencana tanggal pendakian tidak valid atau sudah lewat. Pilih tanggal mulai dari ${todayISO}.`);
      return;
    }

    const calc = calculateEstimate();

    if (calc.summit.status === "Ditutup") {
      alert("Jalur gunung ini sedang ditutup. Silakan pilih gunung lain.");
      return;
    }

    const remaining = getRemainingQuotaForDate(calc.summit, climbDate);
    if (calc.pax > remaining) {
      alert(`Kuota tidak mencukupi untuk tanggal ${climbDate}. Sisa kuota: ${remaining} slot.`);
      return;
    }

    pendingPayloadToConfirm = {
      leader: leaderName,
      customerEmail: user.email,
      climbDate,
      summitId: calc.summit.id,
      summitName: `${calc.summit.name} (${calc.summit.elevation})`,
      mode: calc.mode,
      days: calc.days,
      participants: calc.pax,
      withGear: calc.withGear,
      promoCode: promoInput.value.trim(),
      subtotal: calc.subtotal,
      discount: calc.discount,
      total: calc.total
    };

    document.getElementById("prePaymentSummary").innerHTML = `
      <div class="summary-row"><span>Ketua Rombongan:</span><strong>${pendingPayloadToConfirm.leader}</strong></div>
      <div class="summary-row"><span>Email Terdaftar:</span><strong>${pendingPayloadToConfirm.customerEmail}</strong></div>
      <div class="summary-row"><span>Destinasi:</span><strong>${pendingPayloadToConfirm.summitName}</strong></div>
      <div class="summary-row"><span>Paket &amp; Durasi:</span><strong>${
        pendingPayloadToConfirm.mode === "pendakian" ? "Pendakian & Camp" : "Trip"
      } (${pendingPayloadToConfirm.days} Hari)</strong></div>
      <div class="summary-row"><span>Jumlah Peserta:</span><strong>${pendingPayloadToConfirm.participants} Orang</strong></div>
      <div class="summary-row"><span>Rencana Tanggal Pendakian:</span><strong>${pendingPayloadToConfirm.climbDate}</strong></div>
      <div class="summary-total"><span>Estimasi Total:</span><span>${formatIDR(pendingPayloadToConfirm.total)}</span></div>
    `;

    preModal.classList.add("open");
  });

  document.getElementById("btnCancelPrePayment").addEventListener("click", () => {
    preModal.classList.remove("open");
  });

  document.getElementById("btnConfirmGoPayment").addEventListener("click", () => {
    if (!pendingPayloadToConfirm) return;
    localStorage.setItem(STORAGE_KEYS.PENDING_CHECKOUT, JSON.stringify(pendingPayloadToConfirm));
    localStorage.setItem(STORAGE_KEYS.RESERVATION_DRAFT, JSON.stringify(pendingPayloadToConfirm));
    window.location.href = "payment.html";
  });

  document.getElementById("btnCloseAccountModal").addEventListener("click", () => {
    accModal.classList.remove("open");
  });

  syncModeAndDuration();
}

/* ================= PAYMENT (payment.html) ================= */
function getPaymentGatewayProfile(methodValue, summitCode) {
  const codeTag = (summitCode || "W7S").replace(/[^A-Z0-9]/gi, "").toUpperCase();
  if (methodValue.includes("Card")) {
    return {
      refCode: `CARD-AUTH-${codeTag}-9482`,
      otpCode: "482910",
      otpLabel: "Kode OTP 3D Secure (6 digit angka)",
      html: `
        <strong>Nomor Referensi Gateway Kartu:</strong>
        <div>Masukkan 13–19 digit nomor kartu internasional yang valid (contoh: <code>4532015112830366</code>).</div>
        <span class="gateway-code">REF: CARD-AUTH-${codeTag}-9482</span>
      `
    };
  }
  if (methodValue.includes("SWIFT")) {
    return {
      refCode: `SWIFT-${codeTag}-771088`,
      otpCode: `TRX-${codeTag}-8819`,
      otpLabel: "Nomor Referensi Transfer SWIFT (Format: SWIFT-W7S01-8819)",
      html: `
        <strong>Detail Rekening &amp; Nomor Referensi SWIFT:</strong>
        <div>Gunakan kode SWIFT/BIC bank (8 atau 11 huruf/angka, contoh: <code>W7SIDJAXXX</code>) atau referensi <code>SWIFT-${codeTag}-771088</code>.</div>
        <div>Nomor Rekening / IBAN: <code>ID89 0090 8820 7710 00</code></div>
        <span class="gateway-code">NO. REFERENSI: SWIFT-${codeTag}-771088</span>
      `
    };
  }
  return {
    refCode: `PP-${codeTag}-552100`,
    otpCode: `PP-${codeTag}-552100`,
    otpLabel: "ID Transaksi PayPal / E-Wallet (Format: PP-W7S01-552100 atau email)",
    html: `
      <strong>Nomor Referensi Global E-Wallet / PayPal:</strong>
      <div>Masukkan alamat email akun PayPal/E-Wallet valid atau ID transaksi berformat <code>PP-${codeTag}-552100</code>.</div>
      <span class="gateway-code">PAY ID: PP-${codeTag}-552100</span>
    `
  };
}

function initPaymentPage() {
  const box = document.getElementById("checkoutSummary");
  const form = document.getElementById("paymentForm");
  const instructionBox = document.getElementById("gatewayInstructionBox");
  const extraFieldsBox = document.getElementById("gatewayExtraFields");
  const backBtn = document.getElementById("btnBackToReservation");
  if (!box || !form) return;

  renderUserNavAuth();

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      const pendingRaw = localStorage.getItem(STORAGE_KEYS.PENDING_CHECKOUT);
      if (pendingRaw) {
        localStorage.setItem(STORAGE_KEYS.RESERVATION_DRAFT, pendingRaw);
      }
      window.location.href = "reservasi.html";
    });
  }

  const activeUser = getActiveUser();
  const pendingRaw = localStorage.getItem(STORAGE_KEYS.PENDING_CHECKOUT);

  if (!activeUser || !activeUser.email) {
    box.innerHTML = `
      <p style="margin-bottom:12px;">Anda belum login dengan akun terdaftar. Silakan login atau daftar akun terlebih dahulu.</p>
      <a href="login.html" class="btn-primary" style="text-decoration:none; display:inline-block;">Login Akun</a>
      <a href="login.html?mode=register" class="btn-secondary" style="display:inline-block; margin-left:8px;">Daftar Akun</a>
    `;
    document.getElementById("paymentFormSection").style.display = "none";
    return;
  }

  if (!pendingRaw) {
    box.innerHTML = `<p>Belum ada data reservasi aktif. Silakan buka <a href="reservasi.html">Simulasi Biaya &amp; Reservasi</a>.</p>`;
    document.getElementById("paymentFormSection").style.display = "none";
    return;
  }

  const pending = JSON.parse(pendingRaw);
  const targetEmail = pending.customerEmail || activeUser.email;
  const summitObj = getSummits().find((s) => s.id === pending.summitId);
  const summitCode = summitObj ? summitObj.code : "W7S";

  box.innerHTML = `
    <div class="summary-row"><span>Ketua Rombongan:</span><strong>${pending.leader}</strong></div>
    <div class="summary-row"><span>Email Tujuan Invoice &amp; E-Ticket:</span><strong>${targetEmail}</strong></div>
    <div class="summary-row"><span>Destinasi:</span><strong>${pending.summitName}</strong></div>
    <div class="summary-row"><span>Jenis &amp; Durasi:</span><strong>${
      pending.mode === "pendakian" ? "Pendakian & Camp" : "Trip"
    } (${pending.days} Hari)</strong></div>
    <div class="summary-row"><span>Jumlah Peserta:</span><strong>${pending.participants} Orang</strong></div>
    <div class="summary-row"><span>Rencana Tanggal Pendakian:</span><strong>${pending.climbDate}</strong></div>
    <div class="summary-row"><span>Potongan Diskon/Promo:</span><strong>- ${formatIDR(pending.discount)}</strong></div>
    <div class="summary-total"><span>Total Tagihan:</span><span>${formatIDR(pending.total)}</span></div>
  `;

  const methodSelect = document.getElementById("paymentMethod");
  const payerRefInput = document.getElementById("payerRef");
  if (!payerRefInput.value && activeUser.name) {
    payerRefInput.value = activeUser.name;
  }

  function renderGatewayInstruction() {
    const profile = getPaymentGatewayProfile(methodSelect.value, summitCode);
    instructionBox.innerHTML = profile.html;

    if (methodSelect.value.includes("Card")) {
      extraFieldsBox.innerHTML = `
        <div class="form-group">
          <label for="cardNumberSim">Nomor Kartu (Simulasi — 13–19 digit valid)</label>
          <input id="cardNumberSim" type="text" class="form-control" placeholder="4532 0151 1283 0366" required />
        </div>
      `;
    } else if (methodSelect.value.includes("SWIFT")) {
      extraFieldsBox.innerHTML = `
        <div class="form-group">
          <label for="paymentRefInput">Kode SWIFT / Nomor Referensi Transfer</label>
          <input id="paymentRefInput" type="text" class="form-control" placeholder="Contoh: W7SIDJAXXX atau ${profile.refCode}" required />
        </div>
      `;
    } else {
      extraFieldsBox.innerHTML = `
        <div class="form-group">
          <label for="paymentRefInput">Email PayPal / ID Transaksi E-Wallet</label>
          <input id="paymentRefInput" type="text" class="form-control" placeholder="Contoh: ${targetEmail} atau ${profile.refCode}" required />
        </div>
      `;
    }
  }

  methodSelect.addEventListener("change", renderGatewayInstruction);
  renderGatewayInstruction();

  const confirmPayModal = document.getElementById("confirmPayModal");
  const simPayModal = document.getElementById("simulatingPayModal");
  let selectedPayInfo = null;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const payerName = payerRefInput.value.trim();
    if (!isValidFullName(payerName)) {
      alert("Nama pemegang kartu / referensi pengirim minimal 2 huruf dan tidak boleh berisi angka/simbol tidak valid.");
      return;
    }

    const methodEl = methodSelect.options[methodSelect.selectedIndex];
    const profile = getPaymentGatewayProfile(methodSelect.value, summitCode);

    let paymentIdentifier = "";
    if (methodSelect.value.includes("Card")) {
      const cardRaw = (document.getElementById("cardNumberSim").value || "").replace(/[\s-]/g, "");
      if (!passesLuhn(cardRaw)) {
        alert("Nomor kartu tidak valid. Masukkan 13–19 digit nomor kartu internasional yang valid (contoh: 4532015112830366).");
        return;
      }
      paymentIdentifier = `•••• ${cardRaw.slice(-4)}`;
    } else if (methodSelect.value.includes("SWIFT")) {
      const swiftVal = (document.getElementById("paymentRefInput").value || "").trim().toUpperCase();
      if (!isValidSwiftRef(swiftVal)) {
        alert(`Kode SWIFT atau referensi tidak valid. Gunakan format BIC/SWIFT (8–11 huruf/angka, contoh: W7SIDJAXXX) atau ${profile.refCode}.`);
        return;
      }
      paymentIdentifier = swiftVal;
    } else {
      const ppVal = (document.getElementById("paymentRefInput").value || "").trim();
      if (!isValidPayPalRef(ppVal)) {
        alert(`Input PayPal / Global E-Wallet tidak valid. Masukkan email valid atau ID berformat ${profile.refCode}.`);
        return;
      }
      paymentIdentifier = ppVal;
    }

    selectedPayInfo = {
      method: methodSelect.value,
      category: methodEl.getAttribute("data-cat") || "card",
      payerRef: payerName,
      paymentIdentifier,
      profile
    };

    document.getElementById("confirmPayDetails").innerHTML = `
      <div class="summary-row"><span>Pemesan:</span><strong>${pending.leader}</strong></div>
      <div class="summary-row"><span>Email Terdaftar:</span><strong>${targetEmail}</strong></div>
      <div class="summary-row"><span>Metode Pembayaran:</span><strong>${selectedPayInfo.method}</strong></div>
      <div class="summary-row"><span>Nomor / Referensi:</span><strong>${selectedPayInfo.paymentIdentifier}</strong></div>
      <div class="summary-row"><span>Pemegang / Pengirim:</span><strong>${selectedPayInfo.payerRef}</strong></div>
      <div class="summary-total"><span>Total Bayar:</span><span>${formatIDR(pending.total)}</span></div>
    `;
    confirmPayModal.classList.add("open");
  });

  document.getElementById("btnCancelPayModal").addEventListener("click", () => {
    confirmPayModal.classList.remove("open");
  });

  document.getElementById("btnProcessPayment").addEventListener("click", () => {
    confirmPayModal.classList.remove("open");
    const prof = selectedPayInfo.profile;
    document.getElementById("simGatewayBox").innerHTML = `
      ${prof.html}
      <div class="summary-row" style="margin-top:8px;"><span>Nominal Tagihan:</span><strong>${formatIDR(pending.total)}</strong></div>
      <div class="summary-row"><span>Nomor / Ref Diinput:</span><strong>${selectedPayInfo.paymentIdentifier}</strong></div>
      <div class="summary-row"><span>Email Penerima E-Ticket:</span><strong>${targetEmail}</strong></div>
    `;
    const otpInput = document.getElementById("simOtpOrRef");
    otpInput.placeholder = prof.otpLabel;
    otpInput.value = prof.otpCode;
    simPayModal.classList.add("open");
  });

  document.getElementById("btnCancelSimulation").addEventListener("click", () => {
    simPayModal.classList.remove("open");
  });

  document.getElementById("btnCompleteSimulation").addEventListener("click", () => {
    const otpVal = document.getElementById("simOtpOrRef").value.trim();
    if (selectedPayInfo.method.includes("Card") && !/^\d{6}$/.test(otpVal)) {
      alert("Kode OTP 3D Secure simulasi harus terdiri dari 6 digit angka (contoh: 482910).");
      return;
    }
    if (!selectedPayInfo.method.includes("Card") && !/^[A-Za-z0-9@._-]{6,30}$/.test(otpVal)) {
      alert("Nomor referensi bukti bayar simulasi tidak valid (minimal 6 karakter alfanumerik).");
      return;
    }

    simPayModal.classList.remove("open");

    const invoice = "INV-" + Math.floor(100000 + Math.random() * 900000);
    const ticketCode = "ETKT-" + Math.floor(100000 + Math.random() * 900000);
    const nowStr = new Date().toLocaleString("id-ID");

    const bookings = getBookings();
    bookings.unshift({
      invoice,
      ticketCode,
      bookedAt: nowStr,
      paidAt: nowStr,
      climbDate: pending.climbDate,
      leader: pending.leader,
      customerEmail: targetEmail,
      participants: Number(pending.participants),
      summitId: pending.summitId,
      summitName: pending.summitName,
      mode: pending.mode,
      days: pending.days,
      paymentMethod: selectedPayInfo.method,
      paymentStatus: "Lunas",
      paymentRef: otpVal,
      total: Number(pending.total),
      discount: Number(pending.discount)
    });
    saveBookings(bookings);

    const payments = getPayments();
    payments.unshift({
      invoice,
      customerName: pending.leader,
      method: selectedPayInfo.method,
      category: selectedPayInfo.category,
      discount: Number(pending.discount),
      netAmount: Number(pending.total)
    });
    savePayments(payments);

    localStorage.removeItem(STORAGE_KEYS.PENDING_CHECKOUT);
    localStorage.removeItem(STORAGE_KEYS.RESERVATION_DRAFT);

    document.getElementById("paymentFormSection").style.display = "none";
    const receiptSec = document.getElementById("finalReceiptSection");
    receiptSec.style.display = "block";
    receiptSec.innerHTML = `
      <span class="status-pill status-normal">PEMBAYARAN BERHASIL</span>
      <h2 class="section-title" style="margin-top:6px;">Invoice &amp; E-Ticket Telah Dikirim</h2>
      <p style="font-size:14px; color:var(--text);">
        Pembayaran telah terverifikasi. Notifikasi resmi beserta <strong>Invoice (${invoice})</strong> dan <strong>E-Ticket (${ticketCode})</strong> telah dikirimkan ke email terdaftar: <strong>${targetEmail}</strong>.
      </p>

      <div class="eticket-box">
        <div class="summary-row"><span>No. Invoice:</span><strong>${invoice}</strong></div>
        <div class="summary-row"><span>Kode E-Ticket:</span><strong>${ticketCode}</strong></div>
        <div class="summary-row"><span>Nama Pemesan:</span><strong>${pending.leader}</strong></div>
        <div class="summary-row"><span>Email Terdaftar:</span><strong>${targetEmail}</strong></div>
        <div class="summary-row"><span>Destinasi:</span><strong>${pending.summitName}</strong></div>
        <div class="summary-row"><span>Rencana Tanggal Pendakian:</span><strong>${pending.climbDate}</strong></div>
        <div class="summary-row"><span>Peserta &amp; Durasi:</span><strong>${pending.participants} Orang • ${pending.days} Hari</strong></div>
        <div class="summary-row"><span>Metode &amp; Ref Bayar:</span><strong>${selectedPayInfo.method} (${otpVal})</strong></div>
        <div class="summary-total"><span>Total Dibayar:</span><span>${formatIDR(pending.total)}</span></div>
      </div>

      <div style="display:flex; gap:10px; margin-top:18px; flex-wrap:wrap;">
        <a href="index.html" class="btn-primary" style="text-decoration:none;">Kembali ke Beranda</a>
        <a href="reservasi.html" class="btn-secondary">Buat Reservasi Baru</a>
      </div>
    `;
  });
}

/* ================= LOGIN & DAFTAR USER (login.html) ================= */
function initUserLogin() {
  const loginForm = document.getElementById("userLoginForm");
  const regForm = document.getElementById("userRegisterForm");
  if (!loginForm || !regForm) return;

  const countrySelect = document.getElementById("regCountry");
  const dialInput = document.getElementById("regDialCode");
  const phoneInput = document.getElementById("regPhone");
  const phoneHint = document.getElementById("regPhoneHint");

  window.switchAuthTab = function (tab) {
    const isLogin = tab === "login";
    document.getElementById("loginPanel").style.display = isLogin ? "block" : "none";
    document.getElementById("registerPanel").style.display = isLogin ? "none" : "block";
    document.getElementById("tabLoginBtn").classList.toggle("active", isLogin);
    document.getElementById("tabRegisterBtn").classList.toggle("active", !isLogin);
  };

  const params = new URLSearchParams(window.location.search);
  if (params.get("mode") === "register") {
    switchAuthTab("register");
  } else {
    switchAuthTab("login");
  }

  function syncCountryPhoneFormat() {
    const opt = countrySelect.options[countrySelect.selectedIndex];
    const dial = opt.getAttribute("data-dial") || "+62";
    const ex = opt.getAttribute("data-example") || "";
    const fmt = opt.getAttribute("data-format") || "";
    dialInput.value = dial;
    phoneInput.placeholder = ex;
    phoneHint.textContent = `Format ${opt.value} (${dial}): ${fmt}`;
  }

  countrySelect.addEventListener("change", syncCountryPhoneFormat);
  syncCountryPhoneFormat();

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    if (!isValidEmail(email)) {
      alert("Format email tidak valid. Masukkan alamat email yang benar.");
      return;
    }
    if (!password || password.trim().length < 6) {
      alert("Password harus minimal 6 karakter.");
      return;
    }

    const users = getUsers();
    const found = users.find((u) => u.email.toLowerCase() === email && u.password === password);

    if (!found) {
      alert("Email atau password tidak sesuai dengan akun terdaftar. Silakan periksa kembali atau klik 'Daftar Akun'.");
      return;
    }

    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(found));
    const hasDraft =
      localStorage.getItem(STORAGE_KEYS.RESERVATION_DRAFT) ||
      localStorage.getItem(STORAGE_KEYS.PENDING_CHECKOUT);
    window.location.href = hasDraft ? "reservasi.html" : "index.html";
  });

  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const opt = countrySelect.options[countrySelect.selectedIndex];
    const country = opt.value;
    const dialCode = opt.getAttribute("data-dial") || "+62";
    const patternStr = opt.getAttribute("data-pattern") || "^[0-9]{7,14}$";
    const fmt = opt.getAttribute("data-format") || "";
    const cleanPhone = document.getElementById("regPhone").value.replace(/[^0-9]/g, "");

    if (!isValidFullName(name)) {
      alert("Nama lengkap minimal 2 huruf dan hanya boleh berisi huruf/spasi/tanda baca nama yang sah.");
      return;
    }
    if (!isValidEmail(email)) {
      alert("Format email tidak valid. Masukkan alamat email yang benar.");
      return;
    }
    if (!password || password.trim().length < 6) {
      alert("Password harus minimal 6 karakter dan tidak boleh hanya spasi.");
      return;
    }

    const regex = new RegExp(patternStr);
    if (!regex.test(cleanPhone)) {
      alert(`Nomor telepon tidak sesuai format ${country} (${dialCode}): ${fmt}`);
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      alert("Email sudah terdaftar. Silakan login.");
      switchAuthTab("login");
      return;
    }

    const newUser = { name, email, password, country, dialCode, phone: cleanPhone };
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
    alert("Pendaftaran berhasil! Akun Anda telah aktif.");
    const hasDraft =
      localStorage.getItem(STORAGE_KEYS.RESERVATION_DRAFT) ||
      localStorage.getItem(STORAGE_KEYS.PENDING_CHECKOUT);
    window.location.href = hasDraft ? "reservasi.html" : "index.html";
  });
}

function initAdminLogin() {
  const form = document.getElementById("adminLoginForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("adminUserInput").value.trim();
    const pass = document.getElementById("adminPassInput").value.trim();
    if (user === "admin" && pass === "adminjosjisBHAP!") {
      localStorage.setItem(STORAGE_KEYS.ADMIN, "true");
      window.location.href = "admin.html";
    } else {
      alert("Username atau password admin tidak sesuai.");
    }
  });
}

/* ================= ADMIN PANEL (admin.html) ================= */
function initAdminPage() {
  const root = document.getElementById("adminContent");
  if (!root) return;

  if (localStorage.getItem(STORAGE_KEYS.ADMIN) !== "true") {
    localStorage.setItem(STORAGE_KEYS.ADMIN, "true");
  }

  window.switchAdminTab = function (tabKey) {
    document.querySelectorAll(".admin-menu-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-admin-tab") === tabKey);
    });

    if (tabKey === "dashboard") renderAdminDashboard(root);
    if (tabKey === "reservations") renderAdminReservations(root);
    if (tabKey === "finance") renderAdminFinance(root);
    if (tabKey === "quota") renderAdminQuota(root);
    if (tabKey === "promo") renderAdminPromo(root);
  };

  switchAdminTab("dashboard");
}

function renderAdminDashboard(root) {
  const bookings = getBookings();
  const summits = getSummits();

  const paidBookings = bookings.filter((b) => (b.paymentStatus || "Lunas") === "Lunas");
  const totalTx = paidBookings.length;
  const totalPax = paidBookings.reduce((acc, b) => acc + Number(b.participants || 0), 0);
  const totalIncome = paidBookings.reduce((acc, b) => acc + Number(b.total || 0), 0);

  const paxBySummit = {};
  const incomeBySummit = {};
  const countBySummit = {};

  summits.forEach((s) => {
    paxBySummit[s.id] = 0;
    incomeBySummit[s.id] = 0;
    countBySummit[s.id] = 0;
  });

  paidBookings.forEach((b) => {
    if (paxBySummit[b.summitId] !== undefined) {
      paxBySummit[b.summitId] += Number(b.participants || 0);
      incomeBySummit[b.summitId] += Number(b.total || 0);
      countBySummit[b.summitId] += 1;
    }
  });

  let favText = "-";
  let maxFavPax = -1;
  summits.forEach((s) => {
    if (paxBySummit[s.id] > maxFavPax) {
      maxFavPax = paxBySummit[s.id];
      favText = `${s.name} (${s.elevation}) (${paxBySummit[s.id]} org)`;
    }
  });

  root.innerHTML = `
    <div class="card-box" style="margin-bottom:18px;">
      <h3 class="section-title">1. Dashboard Ringkasan</h3>
      <p style="font-size:12.5px; color:var(--muted); margin-bottom:10px;">
        Ringkasan dihitung otomatis dari transaksi berstatus <strong>Lunas</strong> pada Data Reservasi &amp; E-Ticket serta Laporan Keuangan.
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <input type="month" class="form-control" style="max-width:200px;">
        <input type="text" class="form-control" style="max-width:160px;" placeholder="dd/mm/yyyy">
        <input type="text" class="form-control" style="max-width:160px;" placeholder="dd/mm/yyyy">
        <button class="btn-primary" type="button">Terapkan Filter</button>
        <button class="btn-secondary" type="button">Semua Periode</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Total Transaksi Lunas</div>
        <div class="kpi-value">${totalTx}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Rombongan Pendaki Terdaftar</div>
        <div class="kpi-value">${totalPax} Org (${totalTx} Tim)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Total Pemasukan</div>
        <div class="kpi-value">${formatIDR(totalIncome)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Destinasi Terfavorit</div>
        <div class="kpi-value" style="font-size:15px;">${favText}</div>
      </div>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:12px; color:var(--navy);">Rekapitulasi Performa 7 World Summits</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Destinasi Gunung</th>
              <th>Jumlah Rombongan</th>
              <th>Total Pendaki</th>
              <th>Subtotal Pemasukan</th>
            </tr>
          </thead>
          <tbody>
            ${summits
              .map(
                (s) => `
              <tr>
                <td><strong>${s.name}</strong> (${s.elevation})</td>
                <td>${countBySummit[s.id]} Rombongan</td>
                <td>${paxBySummit[s.id]} Pendaki</td>
                <td><strong>${formatIDR(incomeBySummit[s.id])}</strong></td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAdminReservations(root) {
  const bookings = getBookings();
  const summits = getSummits();

  root.innerHTML = `
    <div class="card-box">
      <h3 class="section-title">2. Data Reservasi &amp; E-Ticket</h3>
      <div style="display:flex; gap:10px; margin-bottom:14px; flex-wrap:wrap;">
        <input id="resSearchInput" type="text" class="form-control" style="max-width:300px;" placeholder="Cari Ketua Rombongan atau No. Invoice...">
        <select id="resSummitFilter" class="form-control" style="max-width:230px;">
          <option value="all">Semua Gunung (7 Summits)</option>
          ${summits.map((s) => `<option value="${s.id}">${s.name}</option>`).join("")}
        </select>
        <select id="resStatusFilter" class="form-control" style="max-width:210px;">
          <option value="all">Semua Status Pembayaran</option>
          <option value="Lunas">Lunas</option>
          <option value="Menunggu Pembayaran">Menunggu Pembayaran</option>
          <option value="Dibatalkan">Dibatalkan</option>
        </select>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>No. Invoice</th>
              <th>Waktu Booking</th>
              <th>Waktu Pelunasan</th>
              <th>Tanggal Pendakian</th>
              <th>Ketua Rombongan</th>
              <th>Peserta</th>
              <th>Destinasi</th>
              <th>Metode Bayar</th>
              <th>Status Pembayaran</th>
              <th>Total Tagihan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody id="resTableBody"></tbody>
        </table>
      </div>
    </div>
  `;

  function drawRows() {
    const currentBookings = getBookings();
    const q = (document.getElementById("resSearchInput").value || "").toLowerCase().trim();
    const sumFilter = document.getElementById("resSummitFilter").value;
    const statusFilter = document.getElementById("resStatusFilter").value;

    const filtered = currentBookings
      .map((b, realIndex) => ({ b, realIndex }))
      .filter(({ b }) => {
        const matchSum = sumFilter === "all" || b.summitId === sumFilter;
        const matchStatus =
          statusFilter === "all" || (b.paymentStatus || "Lunas") === statusFilter;
        const matchText =
          !q ||
          (b.invoice || "").toLowerCase().includes(q) ||
          (b.leader || "").toLowerCase().includes(q);
        return matchSum && matchStatus && matchText;
      });

    document.getElementById("resTableBody").innerHTML = filtered
      .map(({ b, realIndex }, i) => {
        const st = b.paymentStatus || "Lunas";
        return `
          <tr>
            <td>${i + 1}</td>
            <td><strong>${b.invoice}</strong></td>
            <td>${b.bookedAt}</td>
            <td>${st === "Lunas" ? b.paidAt : "-"}</td>
            <td>${b.climbDate}</td>
            <td>${b.leader}</td>
            <td>${b.participants} Org</td>
            <td>${b.summitName}</td>
            <td>${b.paymentMethod}</td>
            <td>
              <span class="status-pill ${getStatusBadgeClass(st)}" style="margin-bottom:6px;">${st}</span>
              <select class="form-control" style="width:170px; font-size:12.5px; padding:6px 8px;" onchange="updateReservationStatus(${realIndex}, this.value)">
                <option value="Lunas" ${st === "Lunas" ? "selected" : ""}>Lunas</option>
                <option value="Menunggu Pembayaran" ${st === "Menunggu Pembayaran" ? "selected" : ""}>Menunggu Pembayaran</option>
                <option value="Dibatalkan" ${st === "Dibatalkan" ? "selected" : ""}>Dibatalkan</option>
              </select>
            </td>
            <td><strong>${formatIDR(b.total)}</strong></td>
            <td>
              <button class="btn-danger" type="button" onclick="deleteReservationRow(${realIndex})">Hapus</button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  window.updateReservationStatus = function (realIndex, newStatus) {
    const list = getBookings();
    const item = list[realIndex];
    if (!item) return;

    item.paymentStatus = newStatus;
    item.paidAt = newStatus === "Lunas" ? (item.paidAt || new Date().toLocaleString("id-ID")) : "-";
    saveBookings(list);

    const payments = getPayments();
    const payIdx = payments.findIndex((p) => p.invoice === item.invoice);
    if (newStatus === "Lunas" && payIdx === -1) {
      const cat = (item.paymentMethod || "").includes("SWIFT")
        ? "swift"
        : (item.paymentMethod || "").includes("PayPal")
        ? "wallet"
        : "card";
      payments.unshift({
        invoice: item.invoice,
        customerName: item.leader,
        method: item.paymentMethod,
        category: cat,
        discount: Number(item.discount || 0),
        netAmount: Number(item.total || 0)
      });
      savePayments(payments);
    } else if (newStatus !== "Lunas" && payIdx !== -1) {
      payments.splice(payIdx, 1);
      savePayments(payments);
    }

    drawRows();
  };

  window.deleteReservationRow = function (realIndex) {
    const list = getBookings();
    const item = list[realIndex];
    if (!item) return;

    const yakin = confirm(
      `Apakah Anda yakin ingin menghapus reservasi ${item.invoice} atas nama "${item.leader}"? Data yang dihapus akan memengaruhi rekap Dashboard Ringkasan & kuota tanggal terkait.`
    );
    if (!yakin) return;

    list.splice(realIndex, 1);
    saveBookings(list);

    const payments = getPayments().filter((p) => p.invoice !== item.invoice);
    savePayments(payments);

    drawRows();
  };

  document.getElementById("resSearchInput").addEventListener("input", drawRows);
  document.getElementById("resSummitFilter").addEventListener("change", drawRows);
  document.getElementById("resStatusFilter").addEventListener("change", drawRows);
  drawRows();
}

function renderAdminFinance(root) {
  const payments = getPayments();
  const cardSum = payments.filter((p) => p.category === "card");
  const swiftSum = payments.filter((p) => p.category === "swift");
  const walletSum = payments.filter((p) => p.category === "wallet");

  const sumNet = (arr) => arr.reduce((a, b) => a + Number(b.netAmount || 0), 0);

  root.innerHTML = `
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">International Card (Visa / Mastercard)</div>
        <div class="kpi-value">${formatIDR(sumNet(cardSum))}</div>
        <small>${cardSum.length} Transaksi</small>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">SWIFT / International Transfer</div>
        <div class="kpi-value">${formatIDR(sumNet(swiftSum))}</div>
        <small>${swiftSum.length} Transaksi</small>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">PayPal / Global E-Wallet</div>
        <div class="kpi-value">${formatIDR(sumNet(walletSum))}</div>
        <small>${walletSum.length} Transaksi</small>
      </div>
    </div>

    <div class="card-box" style="margin-bottom:18px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; gap:10px; flex-wrap:wrap;">
        <h3 class="section-title" style="margin-bottom:0; border-bottom:none;">3. Laporan Keuangan &amp; Payment</h3>
        <button id="btnResetFinance" class="btn-secondary" type="button">Reset Laporan Keuangan</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>No. Invoice</th>
              <th>Nama Pemesan</th>
              <th>Metode Pembayaran</th>
              <th>Potongan Diskon &amp; Promo</th>
              <th>Nominal Bersih Diterima</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${payments
              .map(
                (p, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td><strong>${p.invoice}</strong></td>
                <td><strong>${p.customerName || "-"}</strong></td>
                <td>${p.method}</td>
                <td>- ${formatIDR(p.discount)}</td>
                <td><strong>${formatIDR(p.netAmount)}</strong></td>
                <td>
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    <button class="btn-primary" type="button" onclick="openEditFinanceRow(${idx})">Edit</button>
                    <button class="btn-danger" type="button" onclick="deleteFinanceRow(${idx})">Hapus</button>
                  </div>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div id="editFinancePanel" class="card-box" style="display:none;">
      <h4 style="margin-bottom:12px; color:var(--navy);">Edit Data Laporan Keuangan</h4>
      <form id="editFinanceForm">
        <input type="hidden" id="editFinIndex" />
        <div class="form-group">
          <label for="editFinInvoice">No. Invoice</label>
          <input id="editFinInvoice" type="text" class="form-control" readonly />
        </div>
        <div class="form-group">
          <label for="editFinCustomer">Nama Pemesan</label>
          <input id="editFinCustomer" type="text" class="form-control" required />
        </div>
        <div class="form-group">
          <label for="editFinMethod">Metode Pembayaran</label>
          <select id="editFinMethod" class="form-control">
            <option value="International Card (Visa / Mastercard)" data-cat="card">International Card (Visa / Mastercard)</option>
            <option value="SWIFT / International Wire Transfer" data-cat="swift">SWIFT / International Wire Transfer</option>
            <option value="PayPal / Global E-Wallet" data-cat="wallet">PayPal / Global E-Wallet</option>
          </select>
        </div>
        <div class="form-group">
          <label for="editFinDiscount">Potongan Diskon &amp; Promo (Rp)</label>
          <input id="editFinDiscount" type="number" class="form-control" min="0" required />
        </div>
        <div class="form-group">
          <label for="editFinNet">Nominal Bersih Diterima (Rp)</label>
          <input id="editFinNet" type="number" class="form-control" min="0" required />
        </div>
        <div style="display:flex; gap:10px;">
          <button class="btn-primary" type="submit">Simpan Perubahan</button>
          <button class="btn-secondary" type="button" onclick="document.getElementById('editFinancePanel').style.display='none';">Batal</button>
        </div>
      </form>
    </div>
  `;

  window.openEditFinanceRow = function (idx) {
    const item = getPayments()[idx];
    if (!item) return;
    document.getElementById("editFinIndex").value = idx;
    document.getElementById("editFinInvoice").value = item.invoice;
    document.getElementById("editFinCustomer").value = item.customerName || "";
    document.getElementById("editFinMethod").value = item.method;
    document.getElementById("editFinDiscount").value = Number(item.discount || 0);
    document.getElementById("editFinNet").value = Number(item.netAmount || 0);
    document.getElementById("editFinancePanel").style.display = "block";
  };

  window.deleteFinanceRow = function (idx) {
    const list = getPayments();
    const item = list[idx];
    if (!item) return;

    const yakin = confirm(
      `Yakin ingin menghapus data keuangan invoice ${item.invoice} (${item.customerName || "-"})? Tindakan ini juga akan memperbarui status/data reservasi terkait di Dashboard Ringkasan.`
    );
    if (!yakin) return;

    list.splice(idx, 1);
    savePayments(list);

    const bookings = getBookings().map((b) =>
      b.invoice === item.invoice ? { ...b, paymentStatus: "Menunggu Pembayaran", paidAt: "-" } : b
    );
    saveBookings(bookings);

    renderAdminFinance(root);
  };

  document.getElementById("editFinanceForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const idx = Number(document.getElementById("editFinIndex").value);
    const list = getPayments();
    if (!list[idx]) return;

    const methodSelect = document.getElementById("editFinMethod");
    const category = methodSelect.options[methodSelect.selectedIndex].getAttribute("data-cat") || "card";

    list[idx].customerName = document.getElementById("editFinCustomer").value.trim();
    list[idx].method = methodSelect.value;
    list[idx].category = category;
    list[idx].discount = Math.max(0, Number(document.getElementById("editFinDiscount").value) || 0);
    list[idx].netAmount = Math.max(0, Number(document.getElementById("editFinNet").value) || 0);

    savePayments(list);

    const bookings = getBookings().map((b) =>
      b.invoice === list[idx].invoice
        ? {
            ...b,
            leader: list[idx].customerName,
            paymentMethod: list[idx].method,
            discount: list[idx].discount,
            total: list[idx].netAmount
          }
        : b
    );
    saveBookings(bookings);

    alert("Perubahan laporan keuangan berhasil disimpan.");
    renderAdminFinance(root);
  });

  document.getElementById("btnResetFinance").addEventListener("click", () => {
    const yakin = confirm("Yakin ingin mereset seluruh data Laporan Keuangan & Reservasi?");
    if (!yakin) return;
    savePayments([]);
    saveBookings([]);
    renderAdminFinance(root);
  });
}

function renderAdminQuota(root) {
  const summits = getSummits();
  const defaultDate = getTodayISO();

  root.innerHTML = `
    <div class="card-box">
      <h3 class="section-title">4. Manajemen Kuota &amp; Jalur</h3>
      <p style="font-size:13px; color:var(--muted); margin-bottom:12px;">
        Kuota maksimal berlaku per hari, sedangkan slot terisi &amp; sisa kuota dihitung berdasarkan tanggal pendakian yang dipilih.
      </p>
      <div style="display:flex; gap:10px; align-items:center; margin-bottom:14px; flex-wrap:wrap;">
        <label for="quotaDatePicker" style="font-size:13px; font-weight:600; color:var(--navy);">Tanggal Pantau Kuota:</label>
        <input id="quotaDatePicker" type="date" class="form-control" style="max-width:200px;" value="${defaultDate}">
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Gunung &amp; Ketinggian</th>
              <th>Kuota Maksimal / Hari</th>
              <th>Slot Terisi (Tanggal)</th>
              <th>Sisa Kuota (Tanggal)</th>
              <th>Status Jalur Operasional</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody id="quotaTableBody"></tbody>
        </table>
      </div>
    </div>
  `;

  const datePicker = document.getElementById("quotaDatePicker");

  function drawQuotaRows() {
    const activeDate = datePicker.value || defaultDate;
    const currentSummits = getSummits();
    document.getElementById("quotaTableBody").innerHTML = currentSummits
      .map((s) => {
        const bookedOnDate = getBookedQuotaForDate(s.id, activeDate);
        const rem = Math.max(0, Number(s.maxQuota) - bookedOnDate);
        return `
          <tr>
            <td><strong>${s.name}</strong><br><small>${s.elevation}</small></td>
            <td><input id="qMax-${s.id}" type="number" class="form-control" style="width:95px;" value="${s.maxQuota}" min="1"></td>
            <td>${bookedOnDate} Org <small>(${activeDate})</small></td>
            <td><strong>${rem} Slot</strong></td>
            <td>
              <select id="qStatus-${s.id}" class="form-control" style="width:165px;">
                <option value="Buka Normal" ${s.status === "Buka Normal" ? "selected" : ""}>Buka Normal</option>
                <option value="Waspada Cuaca" ${s.status === "Waspada Cuaca" ? "selected" : ""}>Waspada Cuaca</option>
                <option value="Ditutup" ${s.status === "Ditutup" ? "selected" : ""}>Ditutup</option>
              </select>
            </td>
            <td><button class="btn-primary" type="button" onclick="saveQuotaRow('${s.id}')">Simpan</button></td>
          </tr>
        `;
      })
      .join("");
  }

  datePicker.addEventListener("change", drawQuotaRows);

  window.saveQuotaRow = function (id) {
    const list = getSummits();
    const target = list.find((item) => item.id === id);
    if (!target) return;
    target.maxQuota = Math.max(1, Number(document.getElementById(`qMax-${id}`).value) || 1);
    target.status = document.getElementById(`qStatus-${id}`).value;
    saveSummits(list);
    alert(`Pengaturan ${target.name} berhasil disimpan.`);
    drawQuotaRows();
  };

  drawQuotaRows();
}

function renderAdminPromo(root) {
  const promo = getPromo();
  const summits = getSummits();

  root.innerHTML = `
    <div class="card-box" style="margin-bottom:20px;">
      <h3 class="section-title">5. Pengaturan Promo &amp; Tarif</h3>
      <div class="summary-box" style="margin-top:0;">
        <span class="status-pill status-normal">STATUS: AKTIF</span>
        <div style="font-size:16px; font-weight:700; color:var(--navy); margin-top:4px;">
          Kode Promo: ${promo.code}
        </div>
        <p style="font-size:13px; margin-top:4px;">
          Potongan langsung sebesar <strong>${formatIDR(promo.discountAmount)}</strong> per transaksi reservasi di halaman Form Reservasi.
        </p>
      </div>
    </div>

    <div class="card-box">
      <h4 style="margin-bottom:12px; color:var(--navy);">Tabel Referensi Tarif 7 World Summits &amp; Aturan Diskon</h4>
      <p style="font-size:13px; color:var(--muted); margin-bottom:12px;">
        Diskon rombongan: <strong>10%</strong> jika ≥ 5 orang, <strong>15%</strong> jika ≥ 10 orang.
      </p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Destinasi 7 World Summits</th>
              <th>Ketinggian</th>
              <th>Tarif Pendakian &amp; Camp / Org</th>
              <th>Tarif Trip Harian / Org</th>
              <th>Sewa Alat Tim / Org (Camp / Trip)</th>
            </tr>
          </thead>
          <tbody>
            ${summits
              .map(
                (s) => `
              <tr>
                <td><strong>${s.name}</strong></td>
                <td>${s.elevation}</td>
                <td>${formatIDR(s.campPrice)} (${s.standardLabel})</td>
                <td>${formatIDR(s.tripDailyPrice)} / hari</td>
                <td>${formatIDR(s.campGearAddOn)} / ${formatIDR(s.tripGearAddOn)} per hari</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  initHomePage();
  initReservationPage();
  initPaymentPage();
  initUserLogin();
  initAdminLogin();
  initAdminPage();
});