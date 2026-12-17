/* Ligentia WorkSpace — Tab 2: Bảng kê Sunjune (Form chuẩn 18/19 cột, gộp thông minh & tính Tariff tự động) */
(function () {
  const STORAGE_KEY = "lg_sunjune_v2";
  const ARCHIVE_KEY = "lg_sunjune_archive_v1";
  const LEGACY_KEY = "lg_sunjune_v1";

  const TRUCK_COLS = [
    "1.25T",
    "2.5T",
    "3.5T",
    "5T",
    "8T",
    "10T",
    "12T",
    "13T",
    "20'",
    "40'/40HC",
    "45HC/40HCNOR",
  ];

  // Bảng giá Vietnam Domestic Tariff (Valid 01 Apr – 31 Dec 2026, ưu tiên VND)
  const VN_TARIFF = [
    { key: "everviet", desc: "WS - Everviet", local: "Everviet", vnd: [913500, 1044000, 1174500, 1305000, 1566000, 1774800, 2218500, 2544750, 2218500, 2610000, 2871000] },
    { key: "everviet_new", desc: "WS - Everviet - new adress", local: "Everviet New", vnd: [2218500, 2349000, 2479500, 2610000, 2871000, 3079800, 3523500, 3849750, 3523500, 3915000, 4176000] },
    { key: "everrich", desc: "WS - EverRich(New)", local: "EverRich(New)", vnd: [1174500, 1435500, 1566000, 1957500, 2218500, 2610000, 3132000, 4648410, 3523500, 3784500, 4176000] },
    { key: "tht", desc: "TH - THT", local: "Tâm Hưng Thành", vnd: [1696500, 2088000, 2349000, 2740500, 3393000, 3784500, 4306500, 5724386.503, 4073121.166, 4403374.233, 5079321] },
    { key: "binh_nguyen_hd", desc: "TH - 平源(New)", local: "Bình Nguyên (Hải Dương)", vnd: [1435500, 1827000, 1957500, 2349000, 2610000, 3001500, 3523500, 4579509.202, 3393000, 3654000, 4176000] },
    { key: "lucky", desc: "Lucky", local: "LUCKY - Tiểu Trà", vnd: [913500, 1044000, 1096200, 1305000, 1651265.337, 1774800, 2296800, 2544750, 2610000, 2610000, 3132000] },
    { key: "lucky_new", desc: "Lucky - New", local: "LUCKY - New", vnd: [913500, 1044000, 1096200, 1210927.914, 1431096.626, 1774800, 2296800, 2544750, 2610000, 2610000, 3132000] },
    { key: "fantastics", desc: "MH - Fantastic -KIM THÀNH", local: "Fantastics", vnd: [1044000, 1200600, 1409400, 1651265.337, 2192400, 2401200, 2923200, 3732300, 2871000, 3132000, 3673836] },
    { key: "fantastics_paper", desc: "MH - Fantastic -Tiền Hải", local: "Fantastics - Kho Giấy", vnd: [1566000, 1722600, 1931400, 2173265.337, 2714400, 2923200, 3445200, 4254300, 3393000, 3654000, 4195836] },
    { key: "fantasy_tb", desc: "MH - Fantasy -THÁI BÌNH", local: "Fantasy - Thái Bình", vnd: [1513800, 1931400, 2091602.761, 2642024.54, 3132000, 3340800, 3862800, 4698000, 3680100, 4176000, 5079321] },
    { key: "sambound", desc: "Acctron - Sambound", local: "Sambound", vnd: [1122300, 1461600, 1592100, 2035800, 2296800, 2505600, 3027600, 3915000, 3302530.675, 3632783.742, 4075515] },
    { key: "grandbound", desc: "Acctron - Grandbound(New)", local: "Grandbound(New)", vnd: [1122300, 1461600, 1592100, 2035800, 2296800, 2505600, 3027600, 3915000, 3302530.675, 3632783.742, 4075515] },
    { key: "hung_luen", desc: "MGB - Hung Luen", local: "Hùng Lũng", vnd: [1305000, 1722600, 1931400, 2349000, 2844900, 3001500, 3523500, 4437000, 3654000, 3862800, 4978836] },
    { key: "coronet_pn", desc: "Coronet - Phu Ninh Factory", local: "Coronet - Phú Ninh", vnd: [2453400, 3393000, 3601800, 4437000, 5284049.08, 5724386.503, 6246386.503, 7308000, 6605061.35, 6935314.417, 8091000] },
    { key: "coronet_ph", desc: "Coronet - Phu Ha Factory", local: "Coronet - Phú Hà", vnd: [2349000, 3210300, 3340800, 4437000, 5284049.08, 5724386.503, 6246386.503, 7308000, 6605061.35, 6935314.417, 8091000] },
    { key: "vietmei", desc: "WLH - Vietmei", local: "Vietmei", vnd: [913500, 1044000, 1174500, 1435500, 1566000, 1696500, 2218500, 2578680, 2009700, 2531700, 2610000] },
    { key: "sun_vigor", desc: "Sun Vigor(VN)/Sun shing", local: "Sun Vigor", vnd: [1174500, 1305000, 1409400, 1774800, 2244600, 2610000, 3132000, 3577741.564, 2421855.828, 3262500, 3784500] },
    { key: "longshore", desc: "Longshore(VN)", local: "VN Vinh Phát", vnd: [913500, 1200600, 1409400, 1774800, 2192400, 2401200, 2923200, 3732300, 2714400, 2871000, 3673836] },
    { key: "yuhong", desc: "YuHong(VN)", local: "YuHong(VN)", vnd: [1513800, 1931400, 2140200, 2662200, 3132000, 3340800, 3862800, 4698000, 4220370, 4442220, 5380515] },
    { key: "dream2", desc: "Dream(VN) - factory 2", local: "Dream 2", vnd: [1513800, 1931400, 2140200, 2662200, 3132000, 3340800, 3862800, 4959000, 4698000, 5481000, 5742000] },
    { key: "dream9", desc: "Dream(VN) - factory 9", local: "Dream 9", vnd: [2583900, 3158100, 3588750, 4137111, 4846248, 5213736, 5750613, 6037713, 6037713, 6342039, 6913368] },
    { key: "dream8", desc: "Dream(VN) - factory 8", local: "Dream 8", vnd: [1644300, 2061900, 2270700, 2792700, 3262500, 3471300, 3993300, 5089500, 4828500, 5611500, 5872500] },
    { key: "haichuang", desc: "Keng Fung - Haichuang", local: "Haichuang", vnd: [1644300, 2061900, 2270700, 2792700, 3262500, 3471300, 3993300, 5089500, 4828500, 5611500, 5872500] },
    { key: "nebula", desc: "Nebula", local: "Nebula", vnd: [1761349.693, 2244600, 2311771.472, 2862193.252, 3412615.031, 3852952.454, 4374952.454, 5220000, 4489200, 4802400, 5380515] },
    { key: "sunjune", desc: "Sunjune", local: "SUNJUNE (Mặc định)", vnd: [1044000, 1305000, 1409400, 1774800, 2192400, 2401200, 2923200, 3732300, 2714400, 2871000, 3673836] },
    { key: "first_union", desc: "Firts Union", local: "First Union", vnd: [1210927.914, 1722600, 1871434.049, 2311771.472, 2752108.896, 3132000, 3654000, 4865728.528, 3412615.031, 3742868.098, 3673836] },
    { key: "charter", desc: "Charter", local: "SINTE", vnd: [1409400, 1981512, 2091654, 2531961, 3236400, 3445200, 3967200, 4828500, 4073166, 4403331, 5079321] },
    { key: "caile", desc: "Caile Interlligent Packaging", local: "CAILE", vnd: [1305000, 1722600, 1931400, 2349000, 2844900, 3001500, 3523500, 4437000, 3654000, 3862800, 4978836] },
    { key: "sambound_air", desc: "SAMBOUND to airport", local: "SAMBOUND to airport", vnd: [1275507, 1800900, 1970811, 2322900, 2666115, 2871000, 3393000, 3915000, 0, 0, 0] },
    { key: "sunjune_air", desc: "Sunjune to airport", local: "Sunjune to airport", vnd: [913500, 1200600, 1409400, 1774800, 2192400, 2401200, 2923200, 3732300, 0, 3588750, 0] },
    { key: "dream2_air", desc: "Dream(VN) - 2 to Airport", local: "Dream 2 to Airport", vnd: [1348587, 1819170, 2017791, 2349000, 2610000, 3132000, 3654000, 4959000, 0, 0, 0] },
    { key: "dream9_air", desc: "Dream(VN) - 9 to Airport", local: "Dream 9 to Airport", vnd: [3129390, 3703590, 4335210, 5081670, 5541030, 6000390, 6574590, 7177500, 0, 0, 0] },
    { key: "dream8_air", desc: "Dream(VN) - 8 to Airport", local: "Dream 8 to Airport", vnd: [3129390, 3703590, 4335210, 5081670, 5541030, 6000390, 6574590, 7177500, 0, 0, 0] },
    { key: "lucky_air", desc: "Lucky to Airport", local: "Lucky to Airport", vnd: [3129390, 3473910, 3990690, 4679730, 5081670, 5541030, 6115230, 6603300, 0, 0, 0] },
    { key: "lucky_new_air", desc: "Lucky - New to Airport", local: "Lucky New to Airport", vnd: [3129390, 3473910, 3990690, 4679730, 5081670, 5541030, 6115230, 6603300, 0, 0, 0] },
    { key: "everviet_air", desc: "WS - Everviet to Airport", local: "Everviet to Airport", vnd: [2871000, 3301650, 3588750, 3875850, 5024250, 5742000, 6316200, 6890400, 0, 0, 0] },
    { key: "fantastics_air", desc: "MH - Fantastic (New Factory) - Airport", local: "Fantastics - Airport", vnd: [1827000, 2088000, 2349000, 2610000, 3393000, 3784500, 4437000, 5481000, 0, 0, 0] },
    { key: "binh_nguyen_hp", desc: "Binh Nguyen TM Co., Ltd.", local: "Bình Nguyên (Hải Phòng)", vnd: [2283750, 2610000, 3105900, 3719250, 4110750, 4724100, 5154750, 6003000, 5454900, 5768100, 6551100] },
  ];

  const VEHICLE_OPTIONS = [
    { code: "1.25T", label: "1.25T (Hàng lẻ ≤ 5 CBM)", truckCell: "1.25T", defaultVol: "", colIdx: 0, isFcl: false, waitRate: 100000 },
    { code: "2.5T", label: "2.5T (Hàng lẻ ≤ 10 CBM)", truckCell: "2.5T", defaultVol: "", colIdx: 1, isFcl: false, waitRate: 100000 },
    { code: "3.5T", label: "3.5T (Hàng lẻ ≤ 15 CBM)", truckCell: "3.5T", defaultVol: "", colIdx: 2, isFcl: false, waitRate: 100000 },
    { code: "5T", label: "5T (Hàng lẻ ≤ 18 CBM)", truckCell: "5T", defaultVol: "", colIdx: 3, isFcl: false, waitRate: 120000 },
    { code: "8T", label: "8T (Hàng lẻ ≤ 28 CBM)", truckCell: "8T", defaultVol: "", colIdx: 4, isFcl: false, waitRate: 120000 },
    { code: "10T", label: "10T (Hàng lẻ ≤ 33 CBM)", truckCell: "10T", defaultVol: "", colIdx: 5, isFcl: false, waitRate: 120000 },
    { code: "12T", label: "12T (Hàng lẻ ≤ 40 CBM)", truckCell: "12T", defaultVol: "", colIdx: 6, isFcl: false, waitRate: 120000 },
    { code: "13T", label: "13T (Hàng lẻ ≤ 45 CBM)", truckCell: "13T", defaultVol: "", colIdx: 7, isFcl: false, waitRate: 120000 },
    { code: "FCL-20GP", label: "FCL · 20GP / 20'", truckCell: "FCL", defaultVol: "20GP", colIdx: 8, isFcl: true, waitRate: 200000 },
    { code: "FCL-40GP", label: "FCL · 40GP", truckCell: "FCL", defaultVol: "40GP", colIdx: 9, isFcl: true, waitRate: 200000 },
    { code: "FCL-40HC", label: "FCL · 40HC", truckCell: "FCL", defaultVol: "40HC", colIdx: 9, isFcl: true, waitRate: 200000 },
    { code: "FCL-40DC", label: "FCL · 40DC", truckCell: "FCL", defaultVol: "40DC", colIdx: 9, isFcl: true, waitRate: 200000 },
    { code: "FCL-40NOR", label: "FCL · 40NOR", truckCell: "FCL", defaultVol: "40NOR", colIdx: 10, isFcl: true, waitRate: 200000 },
    { code: "FCL-40HCNOR", label: "FCL · 40HCNOR", truckCell: "FCL", defaultVol: "40HCNOR", colIdx: 10, isFcl: true, waitRate: 200000 },
    { code: "FCL-45HC", label: "FCL · 45HC", truckCell: "FCL", defaultVol: "45HC", colIdx: 10, isFcl: true, waitRate: 200000 },
  ];

  const TENDA_FEE = 1000000;
  const SHELL_FEE_PER_DAY = 1800000;
  const FUEL_FACTOR = 1.25;

  const getTariff = (key) => VN_TARIFF.find((t) => t.key === key) || VN_TARIFF.find((t) => t.key === "sunjune");
  const getVehicle = (code) => VEHICLE_OPTIONS.find((v) => v.code === code) || VEHICLE_OPTIONS[4];

  function detectFclCodeFromToken(raw) {
    const orig = String(raw || "").trim().toUpperCase();
    if (!orig) return null;
    const hasFootMark = /['"]/.test(orig);
    const s = orig
      .replace(/^\d+\s*[*X×]\s*/i, "")
      .replace(/['"\s\-_]+/g, "");
    if (!s) return null;
    if (s === "FCL20GP" || s === "20GP" || s === "20DC" || s === "20FT" || (hasFootMark && s === "20")) return "FCL-20GP";
    if (s === "FCL40GP" || s === "40GP") return "FCL-40GP";
    if (s === "FCL40DC" || s === "40DC") return "FCL-40DC";
    if (s === "FCL40HCNOR" || s === "40HCNOR" || s === "40HQNOR") return "FCL-40HCNOR";
    if (s === "FCL40NOR" || s === "40NOR") return "FCL-40NOR";
    if (s === "FCL40HC" || s === "40HC" || s === "40HQ" || s === "40FT" || (hasFootMark && s === "40")) return "FCL-40HC";
    if (s === "FCL45HC" || s === "45HC" || s === "45HQ" || (hasFootMark && s === "45")) return "FCL-45HC";
    return null;
  }

  function resolveVehicleCode(rawToken, volumeToken = "", fallbackCode = "8T") {
    const raw = String(rawToken || "").trim();
    const volFcl = detectFclCodeFromToken(volumeToken);

    // Nếu cột Volume ghi rõ cỡ Cont (VD: 40HCNOR, 40HC, 40GP, 20GP, 40') -> luôn ưu tiên nhận diện FCL tương ứng
    if (volFcl) return volFcl;

    if (raw) {
      const exact = VEHICLE_OPTIONS.find((v) => v.code.toUpperCase() === raw.toUpperCase());
      if (exact) return exact.code;
      const fcl = detectFclCodeFromToken(raw);
      if (fcl) return fcl;

      const cleaned = raw.toUpperCase().replace(/,/g, ".").replace(/\s+/g, "");
      if (cleaned === "FCL") return "FCL-40HC";

      const lclMatch = /^(\d+(?:\.\d+)?)T?$/.exec(cleaned);
      if (lclMatch) {
        const num = parseFloat(lclMatch[1]);
        const foundLcl = VEHICLE_OPTIONS.find((v) => !v.isFcl && parseFloat(v.code) === num);
        if (foundLcl) return foundLcl.code;
      }
    }

    const fb = VEHICLE_OPTIONS.find((v) => v.code === fallbackCode);
    return fb ? fb.code : "8T";
  }

  function splitTruckTokens(str) {
    const pre = String(str || "")
      .replace(/(\d+)\s*[*xX×]\s*/g, "")
      .replace(/40\s*['"]?\s*HC\s+NOR/gi, "40HCNOR")
      .replace(/40\s*['"]?\s*(HC|GP|DC|NOR|HQ)/gi, "40$1")
      .replace(/20\s*['"]?\s*(GP|DC)/gi, "20$1")
      .replace(/45\s*['"]?\s*(HC|HQ)/gi, "45$1")
      .replace(/FCL\s*-\s*/gi, "FCL-");
    return pre
      .split(/[\s,;|\n\r]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function isKnownVehicleToken(tok) {
    const raw = String(tok || "").trim();
    if (!raw) return false;
    if (VEHICLE_OPTIONS.some((v) => v.code.toUpperCase() === raw.toUpperCase())) return true;
    if (detectFclCodeFromToken(raw)) return true;
    const cleaned = raw.toUpperCase().replace(/,/g, ".").replace(/\s+/g, "");
    if (cleaned === "FCL") return true;
    const m = /^(\d+(?:\.\d+)?)T$/.exec(cleaned);
    if (m) return VEHICLE_OPTIONS.some((v) => !v.isFcl && parseFloat(v.code) === parseFloat(m[1]));
    return false;
  }

  let sjState = {
    title: "BẢNG TỔNG HỢP PHÁT SINH",
    sheetName: "",
    fileName: "",
    defaultFactory: "sunjune",
    vatOn: true,
    vatRate: 8,
    activeArchiveId: "",
    trips: [],
  };

  let sjArchives = [];
  let editingTripId = null;
  let draft = null;
  let manualLocks = { extraTrucks: false, waitHours: false, overnightCount: false, note: false };
  let searchQuery = "";
  let composerCollapsed = false;
  let activeSubPage = "work"; // "work" | "archive" | "tariff"
  let stmtViewMode = "modern"; // "modern" | "excel"
  let showSpotlight = false;
  let showQuickMenu = false;
  let showDateCal = false;
  let calViewYear = new Date().getFullYear();
  let calViewMonth = new Date().getMonth();
  let auditExpanded = false;
  let tariffSearchQuery = "";
  let archiveFilter = "all"; // "all" | "manual" | "auto"
  let highlightTripId = null;
  let entryMode = "form"; // "form" | "batch"
  let batchState = {
    rawText: "",
    defaultTenda: true,
    autoCombineEmptyTruck: true,
    deductLunch: true,
    rows: [],
  };
  let undoStack = [];
  let inlineDateEditTripId = null;

  const MONTHS_EN = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  function parseDateInfo(raw) {
    const s = String(raw || "").trim();
    if (!s) return null;

    let day = 0;
    let month = 0;
    let year = null;

    // 1. ISO YYYY-MM-DD hoặc YYYY/MM/DD
    const iso = /^(\d{4})[\/.\-](\d{1,2})[\/.\-](\d{1,2})$/.exec(s);
    if (iso) {
      year = +iso[1];
      month = +iso[2];
      day = +iso[3];
    } else {
      // 2. DD/MM, DD.MM, DD-MM (có hoặc không có năm)
      const dm = /^(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?$/.exec(s);
      if (dm) {
        day = +dm[1];
        month = +dm[2];
        if (dm[3]) year = dm[3].length === 2 ? 2000 + +dm[3] : +dm[3];
      } else {
        // 3. DD.MMM / D.MMM / DD MMM / DDMmm (VD: 17.NOV, 3.nov, 15 NOV, 03.NOV.26)
        const dMon = /^(\d{1,2})[\s.\-\/]*([A-Za-z]{3})(?:[\s.\-\/]*(\d{2,4}))?$/.exec(s);
        if (dMon) {
          day = +dMon[1];
          const moIdx = MONTHS_EN.indexOf(dMon[2].toUpperCase());
          if (moIdx >= 0) month = moIdx + 1;
          if (dMon[3]) year = dMon[3].length === 2 ? 2000 + +dMon[3] : +dMon[3];
        }
      }
    }

    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    const label = `${String(day).padStart(2, "0")}.${MONTHS_EN[month - 1]}`;
    return { day, month, year, label };
  }

  function formatShortDate(iso) {
    const info = parseDateInfo(iso);
    return info ? info.label : "";
  }

  function normalizeDateLabel(str) {
    const raw = String(str || "").trim();
    if (!raw) return "";
    const info = parseDateInfo(raw);
    return info ? info.label : raw.toUpperCase();
  }

  function buildDateSortKeyMap(datesRaw) {
    const parsed = datesRaw.map((d) => parseDateInfo(d));
    const monthsYearless = parsed.filter((p) => p && p.year == null).map((p) => p.month);
    const spansYearEnd = monthsYearless.some((m) => m >= 10) && monthsYearless.some((m) => m <= 3);
    const baseYear = new Date().getFullYear();

    return parsed.map((p) => {
      if (!p) return Number.MAX_SAFE_INTEGER;
      const effYear = p.year != null ? p.year : spansYearEnd && p.month <= 3 ? baseYear + 1 : baseYear;
      return effYear * 10000 + p.month * 100 + p.day;
    });
  }

  function sortTripsChronologically(tripsList) {
    const list = Array.isArray(tripsList) ? tripsList : [];
    const keys = buildDateSortKeyMap(list.map((t) => t.date));
    return list
      .map((trip, origIdx) => ({ trip, origIdx, sortKey: keys[origIdx] }))
      .sort((a, b) => a.sortKey - b.sortKey || a.origIdx - b.origIdx)
      .map((x) => x.trip);
  }

  function shortDateToIso(str) {
    const info = parseDateInfo(str);
    if (!info) return todayIso();
    const yr = info.year != null ? info.year : new Date().getFullYear();
    return `${yr}-${String(info.month).padStart(2, "0")}-${String(info.day).padStart(2, "0")}`;
  }

  function shiftShortDate(str, deltaDays) {
    const iso = shortDateToIso(str);
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!m) return formatShortDate(todayIso());
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    d.setDate(d.getDate() + deltaDays);
    return `${String(d.getDate()).padStart(2, "0")}.${MONTHS_EN[d.getMonth()]}`;
  }

  function normalizeTimeStr(str) {
    return String(str || "")
      .trim()
      .replace(/(\d{1,2})\s*[:hHgG]\s*(\d{1,2})(?:\s*:\s*(\d{1,2}))?/g, (_, h, m, s) =>
        s !== undefined ? `${h}:${m}:${s}` : `${h}:${m}`
      );
  }

  function splitTokens(str) {
    return String(str || "")
      .split(/[\s,;|\n\r]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function splitTimeTokens(str) {
    const cleaned = String(str || "").replace(
      /(\d{1,2})\s*[:hHgG]\s*(\d{1,2})(?:\s*:\s*(\d{1,2}))?/g,
      (_, h, m, s) => (s !== undefined ? `${h}:${m}:${s}` : `${h}:${m}`)
    );
    return splitTokens(cleaned).filter((s) => /\d/.test(s));
  }

  function parseTimeToMins(str) {
    const m = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/.exec(normalizeTimeStr(str));
    if (!m) return null;
    const h = +m[1];
    const mi = +m[2];
    const s = +(m[3] || 0);
    if (h < 0 || h > 23 || mi < 0 || mi > 59 || s < 0 || s > 59) return null;
    return h * 60 + mi + (s >= 30 ? 1 : 0);
  }

  function fmtTimeStr(str) {
    const m = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/.exec(normalizeTimeStr(str));
    if (!m) return String(str || "").trim();
    return `${String(+m[1]).padStart(2, "0")}:${String(+m[2]).padStart(2, "0")}:${String(+(m[3] || 0)).padStart(2, "0")}`;
  }

  function timeStrToExcelFraction(str) {
    const m = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/.exec(normalizeTimeStr(str));
    if (!m) return null;
    const secs = +m[1] * 3600 + +m[2] * 60 + +(m[3] || 0);
    return secs / 86400;
  }

  function fmtDuration(mins) {
    if (mins == null || mins < 0) return "";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`;
  }

  function fmtHmShort(mins) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h${String(m).padStart(2, "0")}'`;
  }

  function lunchOverlapMins(startMin, endMin) {
    if (endMin <= startMin) return 0;
    let total = 0;
    const maxDay = Math.floor(endMin / 1440);
    for (let d = 0; d <= maxDay; d++) {
      const lStart = d * 1440 + 12 * 60;
      const lEnd = d * 1440 + 13 * 60;
      const ov = Math.min(endMin, lEnd) - Math.max(startMin, lStart);
      if (ov > 0) total += ov;
    }
    return total;
  }

  function formatIsoToDdMm(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || "").trim());
    if (!m) return "";
    return `${m[3]}/${m[2]}`;
  }

  function parseShellDateInput(raw, refYear) {
    const s = String(raw ?? "").trim();
    if (!s) return "";
    const yNow = Number(refYear) > 2000 ? Number(refYear) : new Date().getFullYear();
    const pad = (n) => String(n).padStart(2, "0");
    const makeIso = (y, mo, d) => {
      if (mo < 1 || mo > 12 || d < 1 || d > 31) return "";
      const dt = new Date(y, mo - 1, d);
      if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return "";
      return `${y}-${pad(mo)}-${pad(d)}`;
    };
    let m;
    if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s))) {
      return makeIso(+m[1], +m[2], +m[3]);
    }
    if ((m = /^(\d{2})(\d{2})$/.exec(s))) {
      return makeIso(yNow, +m[2], +m[1]);
    }
    if ((m = /^(\d{2})(\d{2})(\d{2})$/.exec(s))) {
      return makeIso(2000 + +m[3], +m[2], +m[1]);
    }
    if ((m = /^(\d{2})(\d{2})(\d{4})$/.exec(s))) {
      return makeIso(+m[3], +m[2], +m[1]);
    }
    if ((m = /^(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?$/.exec(s))) {
      const y = m[3] ? (m[3].length === 2 ? 2000 + +m[3] : +m[3]) : yNow;
      return makeIso(y, +m[2], +m[1]);
    }
    if (parseDateInfo(s)) {
      return shortDateToIso(normalizeDateLabel(s));
    }
    return "";
  }

  function calcShellRange(fromIso, toIso) {
    const f = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fromIso || "");
    const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(toIso || "");
    if (!f || !t) return { days: 0, label: "" };
    const start = new Date(+f[1], +f[2] - 1, +f[3]);
    const end = new Date(+t[1], +t[2] - 1, +t[3]);
    if (end < start) return { days: 0, label: "" };
    // Đếm đủ cả ngày đầu và ngày cuối
    const days = Math.round((end - start) / 86400000) + 1;
    const list = [];
    const cap = Math.min(days, 31);
    const months = new Set();
    for (let i = 0; i < cap; i++) {
      const cur = new Date(start);
      cur.setDate(start.getDate() + i);
      list.push({ d: cur.getDate(), m: cur.getMonth() + 1 });
      months.add(cur.getMonth() + 1);
    }
    let label = "";
    if (months.size === 1) {
      const mo = list[0].m;
      label = `ngày ${list.map((x) => x.d).join(", ")}/${mo}`;
    } else {
      label = `ngày ${list.map((x) => `${x.d}/${x.m}`).join(", ")}`;
    }
    return { days, label };
  }

  /* ---------- Phân tích cụm dòng từ dữ liệu nhập (Hỗ trợ nhiều loại xe / FCL+LCL lẫn nhau, Merge vs Split chuẩn) ---------- */
  function expandDraftRows(t) {
    // Nếu có mảng explicitRows (từ Nhập hàng loạt / nạp lại Excel có ô Ref/Shipment xen kẽ trống)
    if (Array.isArray(t.explicitRows) && t.explicitRows.length > 1) {
      const vehCode = resolveVehicleCode(t.truckCode, t.explicitRows[0]?.volume || "", "8T");
      const veh = getVehicle(vehCode);
      const rawIns = splitTimeTokens(t.inTimesText);
      const rawOuts = splitTimeTokens(t.outTimesText);
      const inVal = rawIns[0] || "";
      const outVal = rawOuts[0] || (rawIns.length === 2 ? rawIns[1] : "");
      const rows = t.explicitRows.map((er) => ({
        ref: er.ref || "",
        shipment: er.shipment || "",
        booking: er.booking || "",
        contNo: er.contNo || "",
        truckCode: veh.code,
        veh,
        volume: er.volume || (veh.isFcl ? veh.defaultVol : ""),
        inTime: inVal,
        outTime: outVal,
      }));
      let maxVolIdx = 0;
      let maxVol = -Infinity;
      rows.forEach((r, idx) => {
        const s = String(r.volume || "").trim();
        if (/^\d+(?:[.,]\d+)?$/.test(s)) {
          const n = parseFloat(s.replace(",", "."));
          if (isFinite(n) && n > maxVol) {
            maxVol = n;
            maxVolIdx = idx;
          }
        }
      });
      const hasMaxVol = maxVol > -Infinity;
      rows.forEach((r, idx) => {
        r.isMaxVol = hasMaxVol && idx === maxVolIdx;
      });
      return {
        rows,
        rowCount: rows.length,
        mergeCont: true,
        mergeTime: true,
        mergeCost: false,
        mergeMeta: true,
        costRowIdx: maxVolIdx,
        splitCosts: false,
        isSplitByTruck: false,
        isSplitByCont: false,
        isSplitByMixedFclVol: false,
      };
    }

    const refs = splitTokens(t.bookingRefsText);
    const ships = splitTokens(t.shipmentsText);
    const bks = splitTokens(t.bookingsText);
    const conts = splitTokens(t.contsText);
    const vols = splitTokens(t.volumesText);
    const truckTokens = splitTruckTokens(t.truckCode);
    const rawIns = splitTimeTokens(t.inTimesText);
    const rawOuts = splitTimeTokens(t.outTimesText);

    // Nếu người dùng dán/nhập cả giờ In & Out (2 mốc giờ) vào riêng ô In trong khi ô Out đang trống -> ghép thành 1 cặp In–Out
    const singlePairInOneBox =
      conts.length <= 1 &&
      truckTokens.length <= 1 &&
      rawOuts.length === 0 &&
      rawIns.length === 2 &&
      parseTimeToMins(rawIns[0]) !== null &&
      parseTimeToMins(rawIns[1]) !== null;
    const ins = singlePairInOneBox ? [rawIns[0]] : rawIns;
    const outs = singlePairInOneBox ? [rawIns[1]] : rawOuts;

    const validIns = ins.filter((s) => parseTimeToMins(s) !== null);
    const validOuts = outs.filter((s) => parseTimeToMins(s) !== null);
    const timeRowCount = Math.max(validIns.length, validOuts.length);

    const volFclCodes = vols.map((v) => detectFclCodeFromToken(v));
    const distinctVolFcl = new Set(volFclCodes.filter(Boolean));

    const rowCount = Math.max(
      1,
      bks.length,
      conts.length,
      truckTokens.length,
      timeRowCount,
      refs.length > 1 ? refs.length : 1,
      ships.length > 1 ? ships.length : 1,
      distinctVolFcl.size > 1 ? vols.length : 1
    );

    const isSplitByTruck = truckTokens.length > 1;
    const isSplitByCont = conts.length > 1;
    const isSplitByTime = validIns.length > 1 || validOuts.length > 1;
    const isSplitByMixedFclVol = distinctVolFcl.size > 1;
    const splitCosts = isSplitByTruck || isSplitByCont || isSplitByTime || isSplitByMixedFclVol;

    const fallbackCode = resolveVehicleCode(truckTokens[0] || t.truckCode, vols[0] || "", "8T");
    const rows = [];
    for (let i = 0; i < rowCount; i++) {
      // Nếu 1 Booking / 1 Ref / 1 Shipment đi cùng nhiều Cont FCL -> lặp mã sang từng Cont như bảng kê chuẩn
      const repeatSingleId = isSplitByCont && !isSplitByTruck;
      const refVal = refs.length === 1 ? (repeatSingleId || i === 0 ? refs[0] : "") : refs[i] || "";
      const shipVal = ships.length === 1 ? (repeatSingleId || i === 0 ? ships[0] : "") : ships[i] || "";
      const bkVal = bks.length === 1 ? (repeatSingleId || i === 0 ? bks[0] : "") : bks[i] || "";
      const contVal = conts.length <= 1 ? (conts[0] || "") : conts[i] || "";

      const rawTruckForRow = truckTokens.length > 1 ? truckTokens[i] || truckTokens[truckTokens.length - 1] : truckTokens[0] || "";
      const rawVol = vols[i] || "";
      const rowTruckCode = resolveVehicleCode(rawTruckForRow, rawVol, fallbackCode);
      const rowVeh = getVehicle(rowTruckCode);
      const volVal = rawVol || (rowVeh.isFcl ? rowVeh.defaultVol : "");

      const inVal = ins.length <= 1 ? (splitCosts && ins.length === 0 ? "" : ins[0] || "") : ins[i] || "";
      const outVal = outs.length <= 1 ? (splitCosts && outs.length === 0 ? "" : outs[0] || "") : outs[i] || "";
      rows.push({
        ref: refVal,
        shipment: shipVal,
        booking: bkVal,
        contNo: contVal,
        truckCode: rowTruckCode,
        veh: rowVeh,
        volume: volVal,
        inTime: inVal,
        outTime: outVal,
      });
    }

    // Tìm 1 dòng duy nhất có Volume lớn nhất trong cụm combine để in đậm & đặt toàn bộ cột tiền
    let maxVolIdx = 0;
    let maxVol = -Infinity;
    const numericVols = rows.map((r) => {
      const s = String(r.volume || "").trim();
      if (!/^\d+(?:[.,]\d+)?$/.test(s)) return null;
      const n = parseFloat(s.replace(",", "."));
      return isFinite(n) ? n : null;
    });
    numericVols.forEach((v, idx) => {
      if (v !== null && v > maxVol) {
        maxVol = v;
        maxVolIdx = idx;
      }
    });
    const hasMaxVol = !splitCosts && rowCount > 1 && maxVol > -Infinity;
    rows.forEach((r, idx) => {
      r.isMaxVol = hasMaxVol && idx === maxVolIdx;
    });

    const isCombine = !splitCosts && rowCount > 1;
    return {
      rows,
      rowCount,
      mergeCont: isCombine,
      mergeTime: isCombine, // Chỉ merge In/Out/Loading khi thực sự là combine, KHÔNG merge nhầm khi tách nhiều Cont
      mergeCost: false, // 6 cột tiền (Cước xe..Tổng trả) KHÔNG bao giờ merge
      mergeMeta: isCombine, // NOTE, Hoá đơn Misa, Tiền Misa merge khi combine
      costRowIdx: splitCosts ? -1 : maxVolIdx,
      splitCosts,
      isSplitByTruck,
      isSplitByCont,
      isSplitByMixedFclVol,
    };
  }

  function computeTimingForPair(inStr, outStr, truckCode, deductLunch, nextDay) {
    const veh = getVehicle(truckCode);
    const inM = parseTimeToMins(inStr);
    const outM0 = parseTimeToMins(outStr);
    if (inM == null || outM0 == null) {
      return {
        hasTime: false,
        rawMins: 0,
        loadingTime: "",
        lunchMins: 0,
        netMins: 0,
        freeMins: veh.isFcl ? 240 : 120,
        excessMins: 0,
        extraTrucks: 0,
        waitHours: 0,
        overnightCount: 0,
      };
    }

    let outM = outM0;
    const crossedMidnight = nextDay || outM0 < inM;
    if (crossedMidnight && outM <= inM) outM += 1440;
    if (nextDay && outM - inM < 0) outM += 1440;

    const rawMins = Math.max(0, outM - inM);
    const lunchMins = deductLunch ? lunchOverlapMins(inM, outM) : 0;
    const netMins = Math.max(0, rawMins - lunchMins);
    const freeMins = veh.isFcl ? 240 : 120;
    const excessMins = Math.max(0, netMins - freeMins);

    // Làm tròn theo mốc 55 phút (2h55' -> 1h chờ, 2h54' -> 0h chờ; cứ 4h = 1 truck)
    const billableHours = Math.floor((excessMins + 5) / 60);
    const extraTrucks = Math.floor(billableHours / 4);
    const waitHours = billableHours % 4;
    const overnightCount = crossedMidnight || outM0 >= 22 * 60 ? 1 : 0;

    return {
      hasTime: true,
      rawMins,
      loadingTime: fmtDuration(rawMins),
      lunchMins,
      netMins,
      freeMins,
      excessMins,
      extraTrucks,
      waitHours,
      overnightCount,
    };
  }

  function parseVndInput(raw) {
    let s = String(raw ?? "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "");
    if (!s) return 0;

    let mult = 1;
    if (/(?:triệu|trieu|tr|m)$/.test(s)) {
      mult = 1000000;
      s = s.replace(/(?:triệu|trieu|tr|m)$/, "");
    } else if (/k$/.test(s)) {
      mult = 1000;
      s = s.replace(/k$/, "");
    } else if (/(?:vnd|đ|d)$/.test(s)) {
      s = s.replace(/(?:vnd|đ|d)$/, "");
    }

    if (!s) return 0;
    if (mult === 1) {
      if (/^\d{1,3}(?:[.,]\d{3})+$/.test(s)) {
        s = s.replace(/[.,]/g, "");
      } else {
        s = s.replace(/,/g, "");
      }
    } else {
      if (/^\d{1,3}(?:\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
      else s = s.replace(/,/g, ".");
    }
    const n = parseFloat(s);
    if (!isFinite(n) || n <= 0) return 0;
    return Math.max(0, Math.round(n * mult));
  }

  const VI_ACRONYMS = new Set(["CFS", "FCL", "LCL", "VAT", "CONT", "GPS", "MISA", "VCB", "HQ", "DO", "CO", "BL", "HC", "GP", "DC", "NOR"]);

  function toTitleCaseVi(str) {
    return String(str || "")
      .trim()
      .replace(/\s+/g, " ")
      .split(" ")
      .filter(Boolean)
      .map((w) => {
        const up = w.toLocaleUpperCase("vi-VN");
        if (VI_ACRONYMS.has(up)) return up;
        const chars = Array.from(w);
        return chars[0].toLocaleUpperCase("vi-VN") + chars.slice(1).join("").toLocaleLowerCase("vi-VN");
      })
      .join(" ");
  }

  function parseOtherFeeInput(raw) {
    const str = String(raw ?? "").trim();
    if (!str) return { raw: "", label: "", amount: 0, active: false };

    let matchedToken = "";
    let rest = str;

    const trailRe = /(?:^|[\s:,\-–—])(\d+(?:[.,]\d+)*\s*(?:triệu|trieu|tr|k|m|vnd|đ|d)?)\s*$/i;
    const trailM = trailRe.exec(str);
    if (trailM) {
      matchedToken = trailM[1];
      rest = str.slice(0, trailM.index).trim();
    } else {
      const leadRe = /^\s*(\d+(?:[.,]\d+)*\s*(?:triệu|trieu|tr|k|m|vnd|đ|d)?)(?:[\s:,\-–—]+|$)/i;
      const leadM = leadRe.exec(str);
      if (leadM) {
        matchedToken = leadM[1];
        rest = str.slice(leadM[0].length).trim();
      }
    }

    const amount = matchedToken ? parseVndInput(matchedToken) : 0;
    const cleanLabelRaw = rest.replace(/^[:\-–—,\s]+|[:\-–—,\s]+$/g, "");
    const label = cleanLabelRaw ? toTitleCaseVi(cleanLabelRaw) : "";
    return {
      raw: String(raw ?? ""),
      label,
      amount,
      active: Boolean(label && amount > 0),
    };
  }

  function formatKAmount(amount) {
    const n = Math.round(Number(amount) || 0);
    if (n <= 0) return "";
    if (n % 1000 === 0) return `${n / 1000}K`;
    if (n >= 1000 && n % 100 === 0) return `${n / 1000}K`;
    return fmt(n);
  }

  function buildAutoNote(t, rowOverride) {
    const parts = [];
    if (t.tendaOn) parts.push("Tenda");

    const cancelCount = Math.max(0, Number(t.cancelCount) || 0);
    if (cancelCount === 1) parts.push("Cancel");
    else if (cancelCount > 1) parts.push(`${cancelCount} Cancel`);

    const ovn = rowOverride ? rowOverride.overnightCount : Math.max(0, Number(t.overnightCount) || 0);
    if (ovn > 0) parts.push(`${ovn} Over Night`);

    const extra = rowOverride ? rowOverride.extraTrucks : Math.max(0, Number(t.extraTrucks) || 0);
    if (extra > 0) parts.push(`${extra} Truck`);

    const wait = rowOverride ? rowOverride.waitHours : Math.max(0, Number(t.waitHours) || 0);
    if (wait > 0) parts.push(`${wait} Giờ chờ`);

    const shellInfo = t.shellFrom && t.shellTo ? calcShellRange(t.shellFrom, t.shellTo) : { days: Math.max(0, Number(t.shellDays) || 0), label: "" };
    if (shellInfo.days > 0) {
      parts.push(`Gửi vỏ ${shellInfo.days} ngày${shellInfo.label ? ` (${shellInfo.label})` : ""}`);
    }

    const toll = Math.max(0, Number(t.tollFee) || 0);
    if (toll > 0) parts.push(`${formatKAmount(toll)} Cao Tốc`);

    const otherAmt = Math.max(0, Number(t.otherFee) || 0);
    const otherLbl = String(t.otherFeeLabel || "").trim();
    if (otherAmt > 0 && otherLbl) parts.push(otherLbl);

    return parts.join(" + ");
  }

  function calcTripDetails(t) {
    const expanded = expandDraftRows(t);
    const veh = expanded.rows[0].veh || getVehicle(resolveVehicleCode(t.truckCode));
    const tariff = getTariff(t.factoryKey || sjState.defaultFactory);
    const baseVnd = Number(tariff.vnd[veh.colIdx]) || 0;
    const truckUnit = round3(baseVnd * FUEL_FACTOR);
    const overnightUnit = round3(baseVnd * FUEL_FACTOR * 0.8);

    const shellInfo = t.shellFrom && t.shellTo ? calcShellRange(t.shellFrom, t.shellTo) : { days: Math.max(0, Number(t.shellDays) || 0), label: "" };
    const shellDays = shellInfo.days;
    const shellFee = round3(shellDays * SHELL_FEE_PER_DAY);
    const tendaFee = t.tendaOn ? TENDA_FEE : 0;
    const tollFee = round3(Math.max(0, Number(t.tollFee) || 0));
    const otherFeeLbl = String(t.otherFeeLabel || "").trim();
    const otherFee = otherFeeLbl && Number(t.otherFee) > 0 ? round3(Number(t.otherFee)) : 0;
    const cancelCount = Math.max(0, Number(t.cancelCount) || 0);

    if (!expanded.splitCosts) {
      // Combine chung 1 chuyến / 1 Cont: chỉ tính 1 lần duy nhất
      const timing = computeTimingForPair(expanded.rows[0].inTime, expanded.rows[0].outTime, veh.code, t.deductLunch, t.nextDay);
      const extraTrucks = Math.max(0, Number(t.extraTrucks) || 0);
      const waitHours = Math.max(0, Number(t.waitHours) || 0);
      const overnightCount = Math.max(0, Number(t.overnightCount) || 0);

      const truckCountTotal = extraTrucks + cancelCount;
      const truckFee = round3(truckCountTotal * truckUnit);
      const waitFee = round3(waitHours * veh.waitRate);
      const overnightFee = round3(overnightCount * overnightUnit);
      const waitAndOvernight = round3(waitFee + overnightFee);
      const totalFee = round3(truckFee + waitAndOvernight + shellFee + tendaFee + tollFee + otherFee);

      const lineCalc = {
        veh,
        baseVnd,
        truckUnit,
        overnightUnit,
        timing,
        extraTrucks,
        cancelCount,
        truckCountTotal,
        waitHours,
        overnightCount,
        shellDays,
        truckFee,
        waitFee,
        overnightFee,
        waitAndOvernight,
        shellFee,
        tendaFee,
        tollFee,
        otherFee,
        otherFeeLabel: otherFee > 0 ? otherFeeLbl : "",
        totalFee,
        note: t.note ?? buildAutoNote(t),
      };

      return {
        expanded,
        veh,
        tariff,
        baseVnd,
        truckUnit,
        overnightUnit,
        lineCalcs: [lineCalc],
        tripTotal: totalFee,
      };
    }

    // Tách theo từng loại xe / từng Cont / từng cặp In-Out: mỗi dòng dùng đúng đơn giá xe/Cont của chính nó
    const lineCalcs = expanded.rows.map((r, idx) => {
      const rowVeh = r.veh || veh;
      const rowBaseVnd = Number(tariff.vnd[rowVeh.colIdx]) || 0;
      const rowTruckUnit = round3(rowBaseVnd * FUEL_FACTOR);
      const rowOvernightUnit = round3(rowBaseVnd * FUEL_FACTOR * 0.8);

      const timing = computeTimingForPair(r.inTime, r.outTime, rowVeh.code, t.deductLunch, t.nextDay);
      const extraTrucks = timing.hasTime ? timing.extraTrucks : Math.max(0, Number(t.extraTrucks) || 0);
      const waitHours = timing.hasTime ? timing.waitHours : Math.max(0, Number(t.waitHours) || 0);
      const overnightCount = timing.hasTime ? timing.overnightCount : Math.max(0, Number(t.overnightCount) || 0);

      const truckCountTotal = extraTrucks + cancelCount;
      const truckFee = round3(truckCountTotal * rowTruckUnit);
      const waitFee = round3(waitHours * rowVeh.waitRate);
      const overnightFee = round3(overnightCount * rowOvernightUnit);
      const waitAndOvernight = round3(waitFee + overnightFee);
      const totalFee = round3(truckFee + waitAndOvernight + shellFee + tendaFee + tollFee + otherFee);

      const customOrAutoNote = idx === 0 && t.note && manualLocks.note ? t.note : buildAutoNote(t, { extraTrucks, waitHours, overnightCount });
      return {
        veh: rowVeh,
        baseVnd: rowBaseVnd,
        truckUnit: rowTruckUnit,
        overnightUnit: rowOvernightUnit,
        timing,
        extraTrucks,
        cancelCount,
        truckCountTotal,
        waitHours,
        overnightCount,
        shellDays,
        truckFee,
        waitFee,
        overnightFee,
        waitAndOvernight,
        shellFee,
        tendaFee,
        tollFee,
        otherFee,
        otherFeeLabel: otherFee > 0 ? otherFeeLbl : "",
        totalFee,
        note: customOrAutoNote,
      };
    });

    const tripTotal = round3(lineCalcs.reduce((s, c) => s + c.totalFee, 0));
    return { expanded, veh, tariff, baseVnd, truckUnit, overnightUnit, lineCalcs, tripTotal };
  }

  function calcStatementSummary(tripsList) {
    const detailed = tripsList.map((t) => ({ trip: t, detail: calcTripDetails(t) }));
    const subtotal = Math.round(detailed.reduce((s, x) => s + x.detail.tripTotal, 0));
    const vatRate = sjState.vatOn ? Math.max(0, Number(sjState.vatRate) || 0) : 0;
    const vatTax = sjState.vatOn && vatRate > 0 ? Math.round((subtotal * vatRate) / 100) : 0;
    const grandTotal = Math.round(subtotal + vatTax);
    const totalBookings = detailed.reduce((s, x) => s + x.detail.expanded.rowCount, 0);
    return { detailed, subtotal, vatRate, vatTax, grandTotal, totalBookings };
  }

  function createEmptyDraft() {
    return {
      id: "sj_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      date: formatShortDate(todayIso()),
      bookingRefsText: "",
      shipmentsText: "",
      bookingsText: "",
      contsText: "",
      truckCode: "8T",
      volumesText: "",
      inTimesText: "",
      outTimesText: "",
      nextDay: false,
      deductLunch: true,
      factoryKey: sjState.defaultFactory || "sunjune",
      extraTrucks: 0,
      cancelCount: 0,
      waitHours: 0,
      overnightCount: 0,
      shellFrom: "",
      shellTo: "",
      shellDays: 0,
      tendaOn: true,
      tollFee: 0,
      tollFeeRaw: "",
      otherFeeRaw: "",
      otherFeeLabel: "",
      otherFee: 0,
      note: "Tenda",
      misaInvoice: "",
      misaAmount: "",
      lineMisa: [],
    };
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw && typeof raw === "object") {
        sjState = {
          title: typeof raw.title === "string" && raw.title ? raw.title : "BẢNG TỔNG HỢP PHÁT SINH",
          sheetName: typeof raw.sheetName === "string" ? raw.sheetName : "",
          fileName: typeof raw.fileName === "string" ? raw.fileName : "",
          defaultFactory: raw.defaultFactory || "sunjune",
          vatOn: typeof raw.vatOn === "boolean" ? raw.vatOn : true,
          vatRate: raw.vatRate !== undefined && !isNaN(Number(raw.vatRate)) ? Number(raw.vatRate) : 8,
          activeArchiveId: typeof raw.activeArchiveId === "string" ? raw.activeArchiveId : "",
          trips: sortTripsChronologically(Array.isArray(raw.trips) ? raw.trips : []),
        };
      } else {
        // Chuyển nhẹ dữ liệu cũ nếu có từ bản v1
        const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "null");
        if (legacy && Array.isArray(legacy.trips) && legacy.trips.length) {
          sjState.title = legacy.title || sjState.title;
          sjState.vatOn = typeof legacy.vatOn === "boolean" ? legacy.vatOn : true;
          sjState.vatRate = legacy.vatRate ?? 8;
          sjState.trips = sortTripsChronologically(
            legacy.trips.map((old) => ({
              id: old.id,
              date: old.date || "",
              bookingRefsText: (old.bookings || []).map((b) => b.ref).filter(Boolean).join(" "),
              shipmentsText: (old.bookings || []).map((b) => b.shipment).filter(Boolean).join(" "),
              bookingsText: (old.bookings || []).map((b) => b.booking).filter(Boolean).join(" "),
              contsText: old.contNo || "",
              truckCode: old.truckCode || "8T",
              volumesText: (old.bookings || []).map((b) => b.volume).filter(Boolean).join(" "),
              inTimesText: old.inTime || "",
              outTimesText: old.outTime || "",
              nextDay: !!old.nextDay,
              deductLunch: old.deductLunch !== false,
              factoryKey: old.factoryKey || "sunjune",
              extraTrucks: Number(old.extraTrucks) || 0,
              cancelCount: Number(old.cancelCount) || 0,
              waitHours: Number(old.waitHours) || 0,
              overnightCount: Number(old.overnightCount) || 0,
              shellFrom: "",
              shellTo: "",
              shellDays: Number(old.shellDays) || 0,
              tendaOn: !!old.tendaOn,
              tollFee: Number(old.tollFee) || 0,
              tollFeeRaw: "",
              otherFeeRaw: "",
              otherFeeLabel: "",
              otherFee: 0,
              note: old.note || "",
              misaInvoice: old.misaInvoice || "",
              misaAmount: "",
              lineMisa: [],
            }))
          );
        }
      }
    } catch {}
    loadArchives();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sjState));
    } catch {}
  }

  function loadArchives() {
    try {
      const raw = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || "[]");
      sjArchives = Array.isArray(raw) ? raw : [];
    } catch {
      sjArchives = [];
    }
  }

  function saveArchives() {
    try {
      localStorage.setItem(ARCHIVE_KEY, JSON.stringify(sjArchives.slice(0, 50)));
    } catch {}
  }

  function pushUndoSnapshot(label) {
    undoStack.push({
      label: label || "thao tác gần nhất",
      trips: JSON.parse(JSON.stringify(sjState.trips)),
    });
    if (undoStack.length > 20) undoStack.shift();
  }

  function undoLastAction() {
    if (!undoStack.length) return false;
    const snap = undoStack.pop();
    sjState.trips = sortTripsChronologically(snap.trips || []);
    saveState();
    renderSunjune();
    toast(`Đã hoàn tác: ${snap.label}`);
    return true;
  }

  function getFactoryShortTag(factoryKey) {
    const t = getTariff(factoryKey || sjState.defaultFactory);
    if (!t || t.key === "sunjune") return "SUNJUNE";
    const clean = String(t.local || t.desc || "SUNJUNE")
      .replace(/\(.*?\)/g, "")
      .replace(/^[\w\s]+-\s*/, "")
      .trim()
      .toUpperCase();
    return clean || "SUNJUNE";
  }

  function autoSheetName(tripsList) {
    const sorted = sortTripsChronologically(tripsList);
    const dates = [];
    const seen = new Set();
    sorted.forEach((t) => {
      const d = normalizeDateLabel(t.date);
      if (d && !seen.has(d)) {
        seen.add(d);
        dates.push(d);
      }
    });
    if (!dates.length) return "Bang_Ke_Phat_Sinh";
    if (dates.length === 1) return dates[0];
    return `${dates[0]} - ${dates[dates.length - 1]}`;
  }

  function autoExportFileName(tripsList) {
    const range = autoSheetName(tripsList);
    const tag = getFactoryShortTag(sjState.defaultFactory);
    if (!tripsList || !tripsList.length || range === "Bang_Ke_Phat_Sinh") {
      return `${safeFileName(sjState.title || "BANG_KE_PHAT_SINH")} ${tag}`.trim();
    }
    return safeFileName(`${range} ${tag}`);
  }

  function safeSheetName(raw) {
    return String(raw || "")
      .replace(/[\\\/?*\[\]:]/g, "-")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 31) || "Bang_Ke_Phat_Sinh";
  }

  function safeFileName(raw) {
    return String(raw || "BẢNG TỔNG HỢP PHÁT SINH")
      .replace(/[\\/:*?"<>|]/g, "-")
      .replace(/\s+/g, " ")
      .trim() || "BẢNG TỔNG HỢP PHÁT SINH";
  }

  function saveCurrentToArchive(options = {}) {
    const { autoBackup = false, customName = "", forceNew = false } = options;
    if (!sjState.trips.length) return null;
    const sum = calcStatementSummary(sjState.trips);
    const defaultName = autoExportFileName(sjState.trips);
    const nowIso = new Date().toISOString();
    const label = customName.trim() || (autoBackup ? `[Dự phòng] ${defaultName}` : defaultName);

    const existingIdx =
      !autoBackup && !forceNew && sjState.activeArchiveId
        ? sjArchives.findIndex((a) => a.id === sjState.activeArchiveId && !a.autoBackup)
        : -1;

    const record = {
      id: existingIdx >= 0 ? sjArchives[existingIdx].id : "arch_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      name: label,
      savedAt: nowIso,
      autoBackup: !!autoBackup,
      tripCount: sjState.trips.length,
      bookingCount: sum.totalBookings,
      grandTotal: sum.grandTotal,
      state: JSON.parse(
        JSON.stringify({
          title: sjState.title,
          sheetName: sjState.sheetName,
          fileName: sjState.fileName,
          defaultFactory: sjState.defaultFactory,
          vatOn: sjState.vatOn,
          vatRate: sjState.vatRate,
          trips: sjState.trips,
        })
      ),
    };

    if (existingIdx >= 0) {
      sjArchives.splice(existingIdx, 1);
    }
    sjArchives.unshift(record);
    if (!autoBackup) sjState.activeArchiveId = record.id;
    saveArchives();
    saveState();
    return record;
  }

  function openArchiveById(id) {
    const found = sjArchives.find((a) => a.id === id);
    if (!found || !found.state) return false;
    if (sjState.trips.length && sjState.activeArchiveId !== found.id) {
      saveCurrentToArchive({ autoBackup: true });
    }
    const st = found.state;
    sjState = {
      title: st.title || "BẢNG TỔNG HỢP PHÁT SINH",
      sheetName: st.sheetName || "",
      fileName: st.fileName || "",
      defaultFactory: st.defaultFactory || "sunjune",
      vatOn: typeof st.vatOn === "boolean" ? st.vatOn : true,
      vatRate: st.vatRate !== undefined ? Number(st.vatRate) : 8,
      activeArchiveId: found.autoBackup ? "" : found.id,
      trips: sortTripsChronologically(JSON.parse(JSON.stringify(st.trips || []))),
    };
    saveState();
    activeSubPage = "work";
    showQuickMenu = false;
    syncHeaderInputs();
    updateSubPageUi();
    renderSunjune();
    toast(`Đã mở bảng kê "${found.name}" (${sjState.trips.length} chuyến).`);
    return true;
  }

  function buildJsonBackupPayload(includeArchives = true) {
    return {
      app: "LigentiaWorkSpace-Sunjune",
      version: 2,
      exportedAt: new Date().toISOString(),
      current: JSON.parse(JSON.stringify(sjState)),
      archives: includeArchives ? JSON.parse(JSON.stringify(sjArchives)) : [],
    };
  }

  function restoreFromJsonPayload(payload, mode = "replace") {
    if (!payload || typeof payload !== "object") throw new Error("File JSON không đúng định dạng sao lưu Ligentia.");
    const incomingState = payload.current && Array.isArray(payload.current.trips)
      ? payload.current
      : Array.isArray(payload.trips)
      ? payload
      : null;
    if (!incomingState) throw new Error("Không tìm thấy danh sách chuyến (trips) trong file sao lưu.");

    if (sjState.trips.length) saveCurrentToArchive({ autoBackup: true });

    if (mode === "merge") {
      sjState.trips = sortTripsChronologically([...sjState.trips, ...incomingState.trips]);
    } else {
      sjState = {
        title: incomingState.title || sjState.title,
        sheetName: incomingState.sheetName || "",
        fileName: incomingState.fileName || "",
        defaultFactory: incomingState.defaultFactory || sjState.defaultFactory,
        vatOn: typeof incomingState.vatOn === "boolean" ? incomingState.vatOn : true,
        vatRate: incomingState.vatRate !== undefined ? Number(incomingState.vatRate) : 8,
        activeArchiveId: "",
        trips: sortTripsChronologically(JSON.parse(JSON.stringify(incomingState.trips || []))),
      };
    }

    if (Array.isArray(payload.archives) && payload.archives.length) {
      const existingIds = new Set(sjArchives.map((a) => a.id));
      payload.archives.forEach((a) => {
        if (a && a.id && !existingIds.has(a.id)) {
          sjArchives.push(a);
          existingIds.add(a.id);
        }
      });
      saveArchives();
    }
    saveState();
    return sjState.trips.length;
  }

  /* ---------- Nạp lại trực tiếp từ file Excel (.xlsx) đã xuất ---------- */
  function excelCellTimeToStr(rawVal) {
    if (rawVal === null || rawVal === undefined || rawVal === "") return "";
    if (typeof rawVal === "number" && isFinite(rawVal)) {
      const frac = rawVal >= 1 ? rawVal % 1 : rawVal;
      const totalSecs = Math.round(frac * 86400);
      const h = Math.floor(totalSecs / 3600) % 24;
      const m = Math.floor((totalSecs % 3600) / 60);
      const s = totalSecs % 60;
      return s > 0
        ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
        : `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    }
    const str = normalizeTimeStr(String(rawVal));
    if (parseTimeToMins(str) !== null) {
      const m = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/.exec(str);
      if (m) {
        const s = +(m[3] || 0);
        return s > 0
          ? `${String(+m[1]).padStart(2, "0")}:${String(+m[2]).padStart(2, "0")}:${String(s).padStart(2, "0")}`
          : `${String(+m[1]).padStart(2, "0")}:${String(+m[2]).padStart(2, "0")}`;
      }
    }
    return "";
  }

  function parseShellNoteToIsoRange(noteStr, fallbackYear) {
    const m = /ngày\s+([\d,\s]+)\/(\d{1,2})/i.exec(String(noteStr || ""));
    if (!m) return { shellFrom: "", shellTo: "" };
    const days = m[1].split(",").map((x) => parseInt(x.trim(), 10)).filter((n) => n >= 1 && n <= 31);
    const mo = parseInt(m[2], 10);
    if (!days.length || mo < 1 || mo > 12) return { shellFrom: "", shellTo: "" };
    const yr = fallbackYear || new Date().getFullYear();
    const pad = (n) => String(n).padStart(2, "0");
    return {
      shellFrom: `${yr}-${pad(mo)}-${pad(days[0])}`,
      shellTo: `${yr}-${pad(mo)}-${pad(days[days.length - 1])}`,
    };
  }

  function parseSunjuneXlsxArrayBuffer(arrayBuf) {
    if (typeof XLSX === "undefined") {
      throw new Error("Thư viện đọc Excel (SheetJS) chưa sẵn sàng.");
    }
    const wb = XLSX.read(arrayBuf, { type: "array" });
    const firstSheetName = wb.SheetNames[0];
    if (!firstSheetName) throw new Error("File Excel không có sheet nào.");
    const ws = wb.Sheets[firstSheetName];
    const grid = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: "" });
    const merges = Array.isArray(ws["!merges"]) ? ws["!merges"] : [];

    // Tìm hàng tiêu đề cột (Booking | Type of Truck | Volume)
    let headerRowIdx = -1;
    for (let r = 0; r < Math.min(grid.length, 15); r++) {
      const row = grid[r].map((c) => norm(String(c || "")));
      if (row.includes("booking") && row.some((c) => c.includes("truck") || c.includes("volume"))) {
        headerRowIdx = r;
        break;
      }
    }
    if (headerRowIdx < 0) {
      throw new Error("Không nhận diện được bảng kê Sunjune 18 cột trong file Excel này.");
    }

    const headerNormRow = grid[headerRowIdx].map((c) => norm(String(c || "")));
    const hasOtherCol = headerNormRow.some((h) => h.includes("phi khac"));
    const maxDataCols = hasOtherCol ? 19 : 18;
    const noteCol0 = hasOtherCol ? 16 : 15;
    const misaInvCol0 = hasOtherCol ? 17 : 16;
    const misaAmtCol0 = hasOtherCol ? 18 : 17;

    const titleText = String(grid[0]?.[0] || "").trim() || "BẢNG TỔNG HỢP PHÁT SINH";
    const tariff = getTariff(sjState.defaultFactory);
    const truckMergeEndByStart = new Map();
    merges.forEach((mg) => {
      if (mg.s.c === 4 && mg.e.c === 4 && mg.e.r > mg.s.r) {
        truckMergeEndByStart.set(mg.s.r, mg.e.r);
      }
    });

    const trips = [];
    let currentDate = "";
    const curYear = new Date().getFullYear();

    const isSummaryLine = (row) => {
      const joined = row.map((x) => norm(String(x || ""))).join(" ");
      return joined.includes("tong truoc thue") || joined.includes("subtotal") || joined.includes("thue suat") || joined.includes("tong sau thue");
    };

    const isBlankDataRow = (row) => {
      for (let c = 0; c < maxDataCols; c++) {
        if (String(row[c] ?? "").trim() !== "") return false;
      }
      return true;
    };

    let r = headerRowIdx + 1;
    while (r < grid.length) {
      const row = grid[r] || [];
      if (isSummaryLine(row)) break;
      if (isBlankDataRow(row)) {
        r++;
        continue;
      }

      const col0 = String(row[0] ?? "").trim();
      const col2 = String(row[2] ?? "").trim();
      const col3 = String(row[3] ?? "").trim();
      const col4 = String(row[4] ?? "").trim();
      const col5 = String(row[5] ?? "").trim();

      // Kiểm tra hàng Ngày (VD: 09.NOV ở cột A, các cột Booking/Cont/Truck/Volume trống)
      const dInfo = parseDateInfo(col0);
      if (dInfo && !col2 && !col3 && !col4 && !col5) {
        currentDate = dInfo.label;
        r++;
        continue;
      }

      // Xác định phạm vi cụm dòng (từ merge cột E hoặc dòng tiếp nối trống Type of Truck + trống Cont)
      let rEnd = truckMergeEndByStart.get(r) ?? r;
      if (rEnd === r && col4 && !/^fcl$/i.test(col4)) {
        while (rEnd + 1 < grid.length) {
          const nxt = grid[rEnd + 1] || [];
          if (isSummaryLine(nxt) || isBlankDataRow(nxt)) break;
          const nA = String(nxt[0] ?? "").trim();
          const nC = String(nxt[2] ?? "").trim();
          const nD = String(nxt[3] ?? "").trim();
          const nE = String(nxt[4] ?? "").trim();
          const nF = String(nxt[5] ?? "").trim();
          if (parseDateInfo(nA) && !nC && !nD && !nE && !nF) break;
          if (!nE && !nD && (nC || nF)) {
            rEnd++;
          } else {
            break;
          }
        }
      }

      const block = [];
      for (let i = r; i <= rEnd; i++) block.push(grid[i] || []);

      const refs = block.map((x) => String(x[0] ?? "").trim());
      const ships = block.map((x) => String(x[1] ?? "").trim());
      const bks = block.map((x) => String(x[2] ?? "").trim());
      const conts = block.map((x) => String(x[3] ?? "").trim()).filter(Boolean);
      const vols = block.map((x) => String(x[5] ?? "").trim());

      const truckCode = resolveVehicleCode(col4, vols[0] || "", "8T");
      const veh = getVehicle(truckCode);
      const baseVnd = Number(tariff.vnd[veh.colIdx]) || 0;
      const truckUnit = round3(baseVnd * FUEL_FACTOR);
      const overnightUnit = round3(baseVnd * FUEL_FACTOR * 0.8);

      const inStr = excelCellTimeToStr(block[0][6]);
      const outStr = excelCellTimeToStr(block[0][7]);
      const numAt = (colIdx) =>
        block.reduce((acc, rowArr) => {
          const raw = rowArr[colIdx];
          if (typeof raw === "number" && isFinite(raw)) return acc + raw;
          const parsed = parseFloat(String(raw || "").replace(/,/g, ""));
          return acc + (!isNaN(parsed) ? parsed : 0);
        }, 0);

      const truckFeeVal = numAt(9);
      const waitOvnVal = numAt(10);
      const shellFeeVal = numAt(11);
      const tendaFeeVal = numAt(12);
      const tollFeeVal = numAt(13);
      const otherFeeVal = hasOtherCol ? numAt(14) : 0;
      const noteText = block.map((x) => String(x[noteCol0] ?? "").trim()).find(Boolean) || "";
      const misaInv = block.map((x) => String(x[misaInvCol0] ?? "").trim()).find(Boolean) || "";
      const misaAmt = block.map((x) => String(x[misaAmtCol0] ?? "").trim()).find(Boolean) || "";

      // Tái tạo số lượng phí từ số tiền & NOTE
      let cancelCount = 0;
      let extraTrucks = 0;
      if (truckFeeVal > 0 && truckUnit > 0) {
        const totalTrucks = Math.max(1, Math.round(truckFeeVal / truckUnit));
        const cancelMatch = /(\d+)?\s*cancel/i.exec(noteText);
        if (cancelMatch) {
          cancelCount = Math.min(totalTrucks, cancelMatch[1] ? parseInt(cancelMatch[1], 10) : 1);
          extraTrucks = Math.max(0, totalTrucks - cancelCount);
        } else {
          extraTrucks = totalTrucks;
        }
      }

      let overnightCount = 0;
      let waitHours = 0;
      if (waitOvnVal > 0) {
        const ovnMatch = /(\d+)?\s*(?:over\s*night|lưu\s*ca)/i.exec(noteText);
        if (ovnMatch && overnightUnit > 0) {
          overnightCount = ovnMatch[1] ? parseInt(ovnMatch[1], 10) : Math.max(1, Math.floor((waitOvnVal + 1) / overnightUnit));
        } else if (overnightUnit > 0 && waitOvnVal >= overnightUnit - 1 && Math.abs(waitOvnVal - Math.round(waitOvnVal / overnightUnit) * overnightUnit) < 2) {
          overnightCount = Math.round(waitOvnVal / overnightUnit);
        }
        const remWait = Math.max(0, waitOvnVal - overnightCount * overnightUnit);
        if (remWait > 1 && veh.waitRate > 0) {
          waitHours = Math.round((remWait / veh.waitRate) * 2) / 2;
        }
      }

      const shellDays = shellFeeVal > 0 ? Math.round(shellFeeVal / SHELL_FEE_PER_DAY) : 0;
      const shellIso = shellDays > 0 ? parseShellNoteToIsoRange(noteText, curYear) : { shellFrom: "", shellTo: "" };

      let otherFeeLabel = "";
      if (otherFeeVal > 0) {
        const customSegs = noteText
          .split(/\s*\+\s*/)
          .map((s) => s.trim())
          .filter(
            (seg) =>
              seg &&
              !/^(?:tenda|\d*\s*cancel|\d+\s*over\s*night|\d+\s*truck|\d+(?:[.,]\d+)?\s*giờ\s*chờ|gửi\s*vỏ|[\d.,]+k?\s*cao\s*tốc)/i.test(
                seg
              )
          );
        otherFeeLabel = customSegs.length ? toTitleCaseVi(customSegs.join(" + ")) : "Phí Khác";
      }

      const joinCol = (arr) => (arr.some(Boolean) ? arr.join(" ") : "");
      const importedTrip = {
        id: "sj_imp_" + Date.now() + "_" + trips.length + "_" + Math.random().toString(36).slice(2, 5),
        date: currentDate || formatShortDate(todayIso()),
        bookingRefsText: joinCol(refs),
        shipmentsText: joinCol(ships),
        bookingsText: joinCol(bks),
        contsText: conts.length ? conts[0] : "",
        truckCode,
        volumesText: joinCol(vols),
        inTimesText: inStr,
        outTimesText: outStr,
        nextDay: false,
        deductLunch: true,
        factoryKey: sjState.defaultFactory || "sunjune",
        extraTrucks,
        cancelCount,
        waitHours,
        overnightCount,
        shellFrom: shellIso.shellFrom,
        shellTo: shellIso.shellTo,
        shellDays,
        tendaOn: tendaFeeVal > 0,
        tollFee: Math.round(tollFeeVal),
        tollFeeRaw: tollFeeVal > 0 ? formatKAmount(tollFeeVal) : "",
        otherFeeRaw: otherFeeVal > 0 ? `${otherFeeLabel} ${formatKAmount(otherFeeVal) || Math.round(otherFeeVal)}` : "",
        otherFeeLabel,
        otherFee: otherFeeVal > 0 ? Math.round(otherFeeVal) : 0,
        note: noteText,
        misaInvoice: misaInv,
        misaAmount: misaAmt,
        lineMisa: [],
      };
      if (block.length > 1) {
        importedTrip.explicitRows = block.map((_, idx) => ({
          ref: refs[idx] || "",
          shipment: ships[idx] || "",
          booking: bks[idx] || "",
          contNo: conts[0] || "",
          volume: vols[idx] || "",
        }));
      }
      trips.push(importedTrip);

      r = rEnd + 1;
    }

    return {
      title: titleText,
      sheetName: firstSheetName,
      trips: sortTripsChronologically(trips),
    };
  }

  /* ---------- Chế độ Nhập nhanh hàng loạt (Dán từ Excel nhiều dòng, nhiều loại xe FCL & LCL) ---------- */
  function isLikelyContNo(str) {
    return /^[A-Z]{4}\d{6,7}$/i.test(String(str || "").trim());
  }

  function parseBatchPasteText(rawText, defaultDate, opts = {}) {
    const defaultTenda = opts.defaultTenda !== false;
    const autoCombine = opts.autoCombineEmptyTruck !== false;
    const lines = String(rawText || "").split(/\r?\n/);
    const parsedRows = [];
    let currentDate = normalizeDateLabel(defaultDate) || formatShortDate(todayIso());

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim()) continue;
      const cols = line.split("\t").map((c) => c.trim());

      // Bỏ qua hàng tiêu đề copy từ Excel
      const joinedNorm = cols.map(norm).join(" ");
      if (joinedNorm.includes("booking ref") || (joinedNorm.includes("type of truck") && joinedNorm.includes("volume"))) {
        continue;
      }

      // Kiểm tra dòng Ngày độc lập (VD: 12.NOV)
      const nonEmptyCols = cols.filter(Boolean);
      if (nonEmptyCols.length === 1 && parseDateInfo(nonEmptyCols[0])) {
        currentDate = parseDateInfo(nonEmptyCols[0]).label;
        continue;
      }

      let dateVal = currentDate;
      let c = cols.slice();

      // Nếu cột 0 là Ngày (VD: 12.NOV hoặc 12/11) và còn nhiều cột phía sau
      if (c.length >= 2 && parseDateInfo(c[0]) && !/^[A-Z]{2}\d+/i.test(c[0])) {
        dateVal = parseDateInfo(c[0]).label;
        currentDate = dateVal;
        c = c.slice(1);
      }

      let ref = "";
      let shipment = "";
      let booking = "";
      let contNo = "";
      let truckRaw = "";
      let volume = "";
      let inTime = "";
      let outTime = "";
      let tollFee = 0;
      let note = "";

      if (c.length >= 6) {
        // Bố cục chuẩn 6–18 cột: Booking Ref | Shipment | Booking | Cont No. | Type of Truck | Volume | In | Out
        ref = c[0] || "";
        shipment = c[1] || "";
        booking = c[2] || "";
        contNo = c[3] || "";
        truckRaw = c[4] || "";
        volume = c[5] || "";
        inTime = c[6] || "";
        outTime = c[7] || "";
        // Nếu người dùng dán từ file bảng kê đầy đủ có thêm cột Cao tốc (col 13) / NOTE (col 15)
        if (c.length >= 14) {
          const maybeToll = parseFloat(String(c[13] || "").replace(/,/g, ""));
          if (!isNaN(maybeToll) && maybeToll > 0) tollFee = Math.round(maybeToll);
        }
        if (c.length >= 16 && c[15]) note = c[15];
      } else {
        // Tự phân loại thông minh khi dán ít hơn 6 cột (VD: Booking | Cont | Truck | Vol | In | Out)
        const leftoverIds = [];
        const times = [];
        c.forEach((tok) => {
          if (!tok) return;
          const tNorm = normalizeTimeStr(tok);
          if (parseTimeToMins(tNorm) !== null) {
            times.push(tNorm);
          } else if (isLikelyContNo(tok) && !contNo) {
            contNo = tok.toUpperCase();
          } else if (isKnownVehicleToken(tok) && !truckRaw) {
            truckRaw = tok;
          } else if (detectFclCodeFromToken(tok) && !volume) {
            volume = tok.toUpperCase();
          } else if (/^\d+(?:[.,]\d+)?$/.test(tok) && !volume) {
            volume = tok.replace(",", ".");
          } else {
            leftoverIds.push(tok);
          }
        });
        inTime = times[0] || "";
        outTime = times[1] || "";
        if (leftoverIds.length === 1) {
          booking = leftoverIds[0];
        } else if (leftoverIds.length === 2) {
          if (/^SE\d/i.test(leftoverIds[0])) {
            ref = leftoverIds[0];
            booking = leftoverIds[1];
          } else {
            booking = leftoverIds[0];
            shipment = leftoverIds[1];
          }
        } else if (leftoverIds.length >= 3) {
          ref = leftoverIds[0];
          shipment = leftoverIds[1];
          booking = leftoverIds[2];
        }
      }

      // Xác định tự gộp Combine với dòng ngay trên nếu dòng này để trống Type of Truck & trống Cont
      const prevRow = parsedRows[parsedRows.length - 1];
      const hasExplicitTruck = !!truckRaw || !!detectFclCodeFromToken(volume);
      const shouldCombine =
        autoCombine &&
        !!prevRow &&
        !hasExplicitTruck &&
        !contNo &&
        !inTime &&
        !outTime &&
        !getVehicle(prevRow.truckCode).isFcl &&
        prevRow.date === dateVal;

      const resolvedCode = shouldCombine
        ? prevRow.truckCode
        : resolveVehicleCode(truckRaw, volume, contNo ? "FCL-40HC" : "8T");
      const veh = getVehicle(resolvedCode);
      const finalVol = volume || (veh.isFcl ? veh.defaultVol : "");

      parsedRows.push({
        id: "br_" + Date.now() + "_" + parsedRows.length + "_" + Math.random().toString(36).slice(2, 5),
        date: dateVal,
        ref,
        shipment,
        booking,
        contNo,
        truckCode: resolvedCode,
        truckInputRaw: truckRaw,
        volume: finalVol,
        inTime: normalizeTimeStr(inTime),
        outTime: normalizeTimeStr(outTime),
        combineWithPrev: shouldCombine,
        tendaOn: defaultTenda,
        tollFee,
        note,
      });
    }

    return parsedRows;
  }

  function collectExistingIdentifiers(tripsList) {
    const bkSet = new Set();
    const contSet = new Set();
    (tripsList || []).forEach((t) => {
      const exp = expandDraftRows(t);
      exp.rows.forEach((r) => {
        if (r.booking) bkSet.add(r.booking.toUpperCase());
        if (r.contNo) contSet.add(r.contNo.toUpperCase());
      });
    });
    return { bkSet, contSet };
  }

  function batchRowsToTrips(rows, opts = {}) {
    const deductLunch = opts.deductLunch !== false;
    const factoryKey = sjState.defaultFactory || "sunjune";
    const groups = [];

    (rows || []).forEach((r) => {
      if (r.combineWithPrev && groups.length > 0 && groups[groups.length - 1][0].date === r.date) {
        groups[groups.length - 1].push(r);
      } else {
        groups.push([r]);
      }
    });

    return groups.map((grp, gIdx) => {
      const first = grp[0];
      const isCombine = grp.length > 1;
      const veh = getVehicle(first.truckCode);
      const timing = computeTimingForPair(first.inTime, first.outTime, veh.code, deductLunch, false);
      const tendaOn = grp.some((x) => x.tendaOn);
      const tollFee = grp.reduce((s, x) => s + (Math.max(0, Number(x.tollFee) || 0)), 0);

      const tripObj = {
        id: "sj_b_" + Date.now() + "_" + gIdx + "_" + Math.random().toString(36).slice(2, 5),
        date: normalizeDateLabel(first.date),
        bookingRefsText: isCombine ? grp.map((x) => x.ref || "").join(" ").trim() : first.ref || "",
        shipmentsText: isCombine ? grp.map((x) => x.shipment || "").join(" ").trim() : first.shipment || "",
        bookingsText: isCombine ? grp.map((x) => x.booking || "").join(" ").trim() : first.booking || "",
        contsText: first.contNo || "",
        truckCode: veh.code,
        volumesText: isCombine ? grp.map((x) => x.volume || "").join(" ").trim() : first.volume || "",
        inTimesText: first.inTime || "",
        outTimesText: first.outTime || "",
        nextDay: false,
        deductLunch,
        factoryKey,
        extraTrucks: timing.hasTime ? timing.extraTrucks : 0,
        cancelCount: 0,
        waitHours: timing.hasTime ? timing.waitHours : 0,
        overnightCount: timing.hasTime ? timing.overnightCount : 0,
        shellFrom: "",
        shellTo: "",
        shellDays: 0,
        tendaOn,
        tollFee,
        tollFeeRaw: tollFee > 0 ? formatKAmount(tollFee) : "",
        otherFeeRaw: "",
        otherFeeLabel: "",
        otherFee: 0,
        note: "",
        misaInvoice: "",
        misaAmount: "",
        lineMisa: [],
      };
      // Lưu đúng mảng căn chỉnh theo từng dòng khi combine có dòng trống Ref/Shipment
      if (isCombine) {
        const hasPartialRefs = grp.some((x) => x.ref) && grp.some((x) => !x.ref);
        const hasPartialShips = grp.some((x) => x.shipment) && grp.some((x) => !x.shipment);
        if (hasPartialRefs || hasPartialShips) {
          tripObj.explicitRows = grp.map((x) => ({
            ref: x.ref || "",
            shipment: x.shipment || "",
            booking: x.booking || "",
            contNo: x.contNo || first.contNo || "",
            volume: x.volume || "",
          }));
        }
      }
      tripObj.note = first.note || buildAutoNote(tripObj);
      return tripObj;
    });
  }

  function validateBatchRows(rows, existingTrips) {
    const { bkSet, contSet } = collectExistingIdentifiers(existingTrips);
    const seenBatchKeys = new Set();
    const errors = [];
    const warnings = [];
    const rowFlags = rows.map((r, idx) => {
      const flags = { error: "", warn: "" };
      const hasId = !!(r.booking || r.ref || r.shipment || r.contNo);
      if (!hasId) {
        flags.error = "Thiếu mã Booking / Ref / Cont";
        errors.push(`Dòng ${idx + 1}: ${flags.error}`);
      } else if (!parseDateInfo(r.date)) {
        flags.error = "Ngày không hợp lệ";
        errors.push(`Dòng ${idx + 1}: ${flags.error} ("${r.date}")`);
      } else if ((r.inTime && parseTimeToMins(r.inTime) === null) || (r.outTime && parseTimeToMins(r.outTime) === null)) {
        flags.error = "Sai định dạng giờ In/Out";
        errors.push(`Dòng ${idx + 1}: ${flags.error}`);
      }

      if (!flags.error) {
        const bkUp = (r.booking || "").toUpperCase();
        const ctUp = (r.contNo || "").toUpperCase();
        const dupKey = ctUp ? `C:${ctUp}` : bkUp ? `B:${bkUp}` : "";
        if (ctUp && contSet.has(ctUp)) {
          flags.warn = `Trùng Cont ${ctUp} đã có trong bảng kê`;
          warnings.push(`Dòng ${idx + 1}: ${flags.warn}`);
        } else if (bkUp && !ctUp && bkSet.has(bkUp)) {
          flags.warn = `Trùng Booking ${bkUp} đã có trong bảng kê`;
          warnings.push(`Dòng ${idx + 1}: ${flags.warn}`);
        } else if (dupKey && seenBatchKeys.has(dupKey)) {
          flags.warn = `Trùng lặp ngay trong danh sách đang dán`;
          warnings.push(`Dòng ${idx + 1}: ${flags.warn}`);
        }
        if (dupKey) seenBatchKeys.add(dupKey);
      }
      return flags;
    });

    const previewTrips = batchRowsToTrips(
      rows.filter((_, idx) => !rowFlags[idx].error),
      { deductLunch: batchState.deductLunch }
    );
    const sum = calcStatementSummary(previewTrips);
    return { rowFlags, errors, warnings, tripCount: previewTrips.length, previewTotal: sum.subtotal };
  }

  function auditStatementTrips(tripsList) {
    const warnings = [];
    const issues = [];
    const flaggedTripIds = new Set();
    const tripSeverityMap = new Map();
    const seenConts = new Map();
    const seenLclBks = new Map();

    const markSeverity = (tripId, sev) => {
      if (!tripId) return;
      const cur = tripSeverityMap.get(tripId);
      if (cur === "err") return;
      tripSeverityMap.set(tripId, sev);
    };

    const addIssue = (type, badge, trip, code, message, sev = "warn") => {
      const dLabel = normalizeDateLabel(trip.date) || "Chưa có ngày";
      issues.push({
        type,
        badge,
        severity: sev,
        date: dLabel,
        code: code || "",
        message,
        tripId: trip.id || "",
      });
      if (trip.id) {
        flaggedTripIds.add(trip.id);
        markSeverity(trip.id, sev);
      }
    };

    (tripsList || []).forEach((t) => {
      const dLabel = normalizeDateLabel(t.date);
      const det = calcTripDetails(t);
      const firstRow = det.expanded.rows[0] || {};
      const mainCode = firstRow.booking || firstRow.contNo || firstRow.ref || "(Chưa có mã)";

      if (!parseDateInfo(t.date)) {
        const msg = `Chuyến ${mainCode} chưa có ngày hợp lệ ("${t.date || ""}")`;
        warnings.push(msg);
        addIssue("missing_date", "Sai / thiếu ngày", t, mainCode, msg, "err");
      }

      if (det.tripTotal === 0) {
        const msg = `Tổng trả = 0 đ (cần rà lại Tenda / chi phí)`;
        warnings.push(`${dLabel || "?"} · ${mainCode}: ${msg}`);
        addIssue("zero_fee", "Tổng trả 0 đ", t, mainCode, msg, "warn");
      }

      det.expanded.rows.forEach((r) => {
        const hasIn = !!String(r.inTime || "").trim();
        const hasOut = !!String(r.outTime || "").trim();
        if (hasIn !== hasOut) {
          const code = r.booking || r.contNo || mainCode;
          const msg = hasIn ? `Có giờ In (${r.inTime}) nhưng thiếu giờ Out` : `Có giờ Out (${r.outTime}) nhưng thiếu giờ In`;
          warnings.push(`${dLabel || "?"} · ${code}: ${msg}`);
          addIssue("time_incomplete", "Thiếu giờ In/Out", t, code, msg, "warn");
        }

        if (r.contNo) {
          const k = r.contNo.toUpperCase();
          if (seenConts.has(k)) {
            const prev = seenConts.get(k);
            const msg = `Trùng Cont ${k} (đã xuất hiện ở ngày ${prev.date})`;
            warnings.push(`Trùng Cont ${k} (${prev.date} & ${dLabel || "?"})`);
            addIssue("dup_cont", "Trùng Cont", t, k, msg, "err");
            if (prev.tripId) {
              flaggedTripIds.add(prev.tripId);
              markSeverity(prev.tripId, "err");
            }
          } else {
            seenConts.set(k, { date: dLabel || "?", tripId: t.id || "" });
          }
        } else if (r.booking) {
          const k = r.booking.toUpperCase();
          if (seenLclBks.has(k)) {
            const prev = seenLclBks.get(k);
            const msg = `Trùng Booking ${k} (đã xuất hiện ở ngày ${prev.date})`;
            warnings.push(`Trùng Booking ${k} (${prev.date} & ${dLabel || "?"})`);
            addIssue("dup_booking", "Trùng Booking", t, k, msg, "err");
            if (prev.tripId) {
              flaggedTripIds.add(prev.tripId);
              markSeverity(prev.tripId, "err");
            }
          } else {
            seenLclBks.set(k, { date: dLabel || "?", tripId: t.id || "" });
          }
        }
      });
    });

    return { warnings, issues, flaggedTripIds, tripSeverityMap, ok: issues.length === 0 };
  }

  /* ---------- HTML Preview & Print Sheet (Đúng 18 cột & Dòng Date ngang theo thứ tự ngày) ---------- */
  function groupTripsByDate(detailed) {
    const keys = buildDateSortKeyMap(detailed.map((x) => x.trip.date));
    const groups = [];
    const map = new Map();
    detailed.forEach((item, idx) => {
      const dKey = normalizeDateLabel(item.trip.date) || "CHƯA GHI NGÀY";
      if (!map.has(dKey)) {
        const g = { dateLabel: dKey, sortKey: keys[idx], order: idx, items: [] };
        map.set(dKey, g);
        groups.push(g);
      }
      map.get(dKey).items.push(item);
    });
    return groups.sort((a, b) => a.sortKey - b.sortKey || a.order - b.order);
  }

  function buildStatementHtml(tripsList, forPrint = false, flaggedIds = null, auditObj = null) {
    const sum = calcStatementSummary(tripsList);
    const groups = groupTripsByDate(sum.detailed);
    const hasOtherFeeCol = sum.detailed.some(({ detail }) => detail.lineCalcs.some((lc) => lc.otherFee > 0 && lc.otherFeeLabel));
    const baseDataCols = hasOtherFeeCol ? 19 : 18;
    const totalCols = forPrint ? baseDataCols : baseDataCols + 2;

    let bodyHtml = "";
    if (!groups.length) {
      bodyHtml = `<tr><td colspan="${totalCols}" style="text-align:center;color:#64748b;padding:32px 16px;">Chưa có chuyến nào. Nhập thông tin ở trên hoặc mở <b>Cài đặt kỳ ▾ → Dữ liệu mẫu</b>.</td></tr>`;
    } else {
      bodyHtml = groups
        .map((grp) => {
          // Hàng Ngày: chữ ngày nằm gọn ở cột A, tô xanh #EBF1DE trải hết hàng
          const dateRow = !forPrint
            ? `<tr class="sj-date-row"><td class="c sj-st-col"></td><td class="c sj-date-cell">${esc(grp.dateLabel)}</td><td colspan="${totalCols - 2}" class="sj-date-fill"></td></tr>`
            : `<tr class="sj-date-row"><td class="c sj-date-cell">${esc(grp.dateLabel)}</td><td colspan="${totalCols - 1}" class="sj-date-fill"></td></tr>`;
          const tripRows = grp.items
            .map(({ trip, detail }) => {
              const { expanded, veh, lineCalcs } = detail;
              const rows = expanded.rows;
              const n = rows.length;
              const span = n > 1 ? ` rowspan="${n}"` : "";
              const isFlagged = !forPrint && flaggedIds && flaggedIds.has(trip.id);
              const isHighlighted = !forPrint && highlightTripId && highlightTripId === trip.id;
              const tripSev = auditObj?.tripSeverityMap?.get(trip.id) || (isFlagged ? "warn" : "ok");
              const tripIssues = (auditObj?.issues || []).filter((it) => it.tripId === trip.id);
              const stTitle =
                tripSev === "ok"
                  ? "Đạt chuẩn"
                  : tripIssues.map((it) => it.message).join(" · ") || (tripSev === "err" ? "Lỗi cần xử lý" : "Cần rà");

              return rows
                .map((r, idx) => {
                  const rowVeh = r.veh || veh;
                  const lc = expanded.splitCosts ? lineCalcs[idx] : lineCalcs[0];
                  const showFeeCells = expanded.splitCosts || idx === expanded.costRowIdx;
                  const showMetaCells = expanded.splitCosts || idx === 0;
                  const metaSpan = expanded.splitCosts ? "" : span;
                  const contSpan = expanded.mergeCont ? span : "";
                  const timeSpan = expanded.mergeTime ? span : "";
                  const truckSpan = !expanded.splitCosts && n > 1 ? span : "";

                  const cells = [];
                  if (!forPrint && idx === 0) {
                    cells.push(
                      `<td${span} class="c sj-st-col" title="${esc(stTitle)}"><span class="sj-st-dot st-${esc(tripSev)}" aria-label="${esc(stTitle)}"></span></td>`
                    );
                  }
                  cells.push(`<td class="c">${esc(r.ref)}</td>`);
                  cells.push(`<td class="c">${esc(r.shipment)}</td>`);
                  cells.push(`<td class="c">${esc(r.booking)}</td>`);
                  if (!expanded.mergeCont || idx === 0) {
                    cells.push(`<td${contSpan} class="c">${esc(r.contNo)}</td>`);
                  }
                  if (expanded.splitCosts || idx === 0) {
                    cells.push(`<td${truckSpan} class="c"><b>${esc(rowVeh.truckCell)}</b></td>`);
                  }
                  cells.push(`<td class="c">${r.isMaxVol ? `<b>${esc(r.volume)}</b>` : esc(r.volume)}</td>`);

                  if (!expanded.mergeTime || idx === 0) {
                    const rowTiming = computeTimingForPair(r.inTime, r.outTime, rowVeh.code, trip.deductLunch, trip.nextDay);
                    cells.push(`<td${timeSpan} class="c">${esc(r.inTime ? fmtTimeStr(r.inTime) : "")}</td>`);
                    cells.push(`<td${timeSpan} class="c">${esc(r.outTime ? fmtTimeStr(r.outTime) : "")}</td>`);
                    cells.push(`<td${timeSpan} class="c">${esc(rowTiming.loadingTime || "")}</td>`);
                  }

                  // Các cột tiền (Cước xe..Tổng trả): KHÔNG BAO GIỜ merge; combine thì đặt ở dòng Volume lớn nhất
                  if (showFeeCells) {
                    cells.push(`<td class="r">${lc.truckFee ? fmt(lc.truckFee) : ""}</td>`);
                    cells.push(`<td class="r">${lc.waitAndOvernight ? fmt(lc.waitAndOvernight) : ""}</td>`);
                    cells.push(`<td class="r">${lc.shellFee ? fmt(lc.shellFee) : ""}</td>`);
                    cells.push(`<td class="r">${lc.tendaFee ? fmt(lc.tendaFee) : ""}</td>`);
                    cells.push(`<td class="r">${lc.tollFee ? fmt(lc.tollFee) : ""}</td>`);
                    if (hasOtherFeeCol) {
                      cells.push(`<td class="r">${lc.otherFee ? fmt(lc.otherFee) : ""}</td>`);
                    }
                    cells.push(`<td class="r sj-total-col"><b>${fmt(lc.totalFee)}</b></td>`);
                  } else {
                    const emptyFeeCols = hasOtherFeeCol ? 7 : 6;
                    for (let k = 0; k < emptyFeeCols; k++) cells.push(`<td class="r"></td>`);
                  }

                  // NOTE, Hoá đơn Misa, Tiền Misa: vẫn merge theo cụm combine (hoặc tách từng dòng nếu splitCosts)
                  if (showMetaCells) {
                    const misaInv = expanded.splitCosts ? (trip.lineMisa?.[idx]?.inv ?? (idx === 0 ? trip.misaInvoice : "")) : (trip.misaInvoice || "");
                    const misaAmt = expanded.splitCosts ? (trip.lineMisa?.[idx]?.amt ?? (idx === 0 ? trip.misaAmount : "")) : (trip.misaAmount || "");
                    const lineIdxAttr = expanded.splitCosts ? idx : 0;

                    cells.push(`<td${metaSpan} class="sj-note-cell">${esc(lc.note)}</td>`);

                    if (forPrint) {
                      cells.push(`<td${metaSpan} class="c">${esc(misaInv)}</td>`);
                      cells.push(`<td${metaSpan} class="r">${misaAmt ? fmt(Number(String(misaAmt).replace(/,/g, "")) || 0) : ""}</td>`);
                    } else {
                      cells.push(
                        `<td${metaSpan} class="c hd-edit" contenteditable="true" data-misa-trip="${esc(trip.id)}" data-misa-idx="${lineIdxAttr}" data-misa-field="inv">${esc(misaInv)}</td>`
                      );
                      cells.push(
                        `<td${metaSpan} class="r hd-edit" contenteditable="true" data-misa-trip="${esc(trip.id)}" data-misa-idx="${lineIdxAttr}" data-misa-field="amt">${esc(misaAmt)}</td>`
                      );
                    }
                  }

                  if (!forPrint && idx === 0) {
                    const isMovingDate = inlineDateEditTripId === trip.id;
                    cells.push(
                      `<td${span} class="c sj-op-col">
                        ${
                          isMovingDate
                            ? `<div class="sj-inline-date-pop">
                                <input type="text" class="sj-inline-date-inp" data-sj-date-inp="${esc(trip.id)}" value="${esc(normalizeDateLabel(trip.date))}" placeholder="13.NOV">
                                <div class="sj-inline-date-acts">
                                  <button type="button" class="sj-op-btn ok" data-sj-date-save="${esc(trip.id)}">Lưu</button>
                                  <button type="button" class="sj-op-btn" data-sj-date-cancel="1">Huỷ</button>
                                </div>
                              </div>`
                            : `<div class="sj-row-ops">
                                <button type="button" class="sj-op-btn" data-sj-edit="${esc(trip.id)}">Sửa</button>
                                <button type="button" class="sj-op-btn" data-sj-move-date="${esc(trip.id)}" title="Đổi ngày">Ngày</button>
                                <button type="button" class="sj-op-btn" data-sj-dup="${esc(trip.id)}">Nhân</button>
                                <button type="button" class="sj-op-btn del" data-sj-del="${esc(trip.id)}">Xoá</button>
                              </div>`
                        }
                      </td>`
                    );
                  }

                  const rowCls = [
                    isFlagged ? (tripSev === "err" ? "sj-row-err" : "sj-row-flagged") : "",
                    isHighlighted ? "sj-row-highlight" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");
                  const rowAttrs = !forPrint
                    ? `${idx === 0 ? ` data-trip-id="${esc(trip.id)}"` : ""}${rowCls ? ` class="${rowCls}"` : ""}`
                    : "";
                  return `<tr${rowAttrs}>${cells.join("")}</tr>`;
                })
                .join("");
            })
            .join("");

          return dateRow + tripRows;
        })
        .join("");
    }

    const leadBlankSpan = (hasOtherFeeCol ? 12 : 11) + (forPrint ? 0 : 1);
    const trailSpan = forPrint ? 3 : 4;
    const vatSpacerRow = `<tr class="sj-vat-gap"><td colspan="${totalCols}"></td></tr>`;
    const vatRowHtml = (labelHtml, valNum, bold = false) =>
      `<tr class="sj-vat-row ${bold ? "gt" : ""}">
        <td colspan="${leadBlankSpan}" class="sj-vat-blank"></td>
        <td colspan="3" class="sj-vat-lbl">${labelHtml}</td>
        <td class="sj-vat-val">${fmt(valNum)}</td>
        <td colspan="${trailSpan}" class="sj-vat-blank"></td>
      </tr>`;

    const vatRowsHtml =
      sjState.vatOn && sum.vatTax > 0
        ? vatSpacerRow +
          vatRowHtml(`Tổng trước thuế <i>(Subtotal)</i>:`, sum.subtotal) +
          vatRowHtml(`Thuế suất GTGT ${esc(String(round3(sum.vatRate)))}% <i>(VAT ${esc(String(round3(sum.vatRate)))}%)</i>:`, sum.vatTax) +
          vatRowHtml(`Tổng sau thuế <i>(Total payment)</i>:`, sum.grandTotal, true)
        : vatSpacerRow + vatRowHtml(`Tổng sau thuế <i>(Total payment)</i>:`, sum.grandTotal, true);

    return `<div class="sheet sj-sheet">
      <div class="sj-sheet-title">${esc(sjState.title || "BẢNG TỔNG HỢP PHÁT SINH")}</div>

      <table class="t sj-table">
        <thead>
          <tr>
            ${!forPrint ? `<th rowspan="2" class="sj-st-col" title="Trạng thái kiểm soát">TT</th>` : ""}
            <th colspan="6" class="sj-gh-info">Thông tin lô hàng</th>
            <th colspan="3" class="sj-gh-time">Thời gian xe</th>
            <th colspan="${hasOtherFeeCol ? 8 : 7}" class="sj-gh-cost">Chi phí phát sinh</th>
            <th colspan="2" class="sj-gh-misa">Misa</th>
            ${!forPrint ? `<th rowspan="2" class="sj-op-col">Thao tác</th>` : ""}
          </tr>
          <tr>
            <th>Booking Ref</th>
            <th>Shipment</th>
            <th>Booking</th>
            <th>Cont No.</th>
            <th>Type of Truck</th>
            <th>Volume</th>
            <th>In</th>
            <th>Out</th>
            <th>Loading time</th>
            <th>Cước xe/Huỷ Xe</th>
            <th>Lưu Ca/Giờ Chờ</th>
            <th>Gửi Vỏ</th>
            <th>Tenda</th>
            <th>Cao tốc</th>
            ${hasOtherFeeCol ? `<th>Phí khác</th>` : ""}
            <th>Tổng trả</th>
            <th>NOTE</th>
            <th>Hoá đơn Misa</th>
            <th>Tiền Misa</th>
          </tr>
        </thead>
        <tbody>${bodyHtml}</tbody>
        <tfoot>${vatRowsHtml}</tfoot>
      </table>
    </div>`;
  }

  function estimateNoteLines(noteText, charsPerLine = 32) {
    const text = String(noteText || "").trim();
    if (!text) return 1;
    return text.split(/\r?\n/).reduce((sum, seg) => {
      const len = seg.trim().length;
      return sum + Math.max(1, Math.ceil(len / charsPerLine));
    }, 0);
  }

  /* ---------- Xuất Excel chuẩn 18 cột, đúng bố cục & màu sắc mẫu (A1:R3, 28pt, căn đều ô NOTE, làm tròn 0) ---------- */
  async function buildSunjuneXlsxBuffer(tripsList) {
    if (typeof ExcelJS === "undefined") {
      throw new Error("Thư viện xuất Excel (ExcelJS) chưa sẵn sàng. Vui lòng kiểm tra kết nối mạng và tải lại trang.");
    }
    const wb = new ExcelJS.Workbook();
    const sheetTitle = safeSheetName(sjState.sheetName.trim() || autoSheetName(tripsList));
    const ws = wb.addWorksheet(sheetTitle, {
      views: [{ showGridLines: true }],
      pageSetup: {
        orientation: "landscape",
        paperSize: 9,
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
        horizontalCentered: true,
        margins: { left: 0.25, right: 0.25, top: 0.35, bottom: 0.35, header: 0.2, footer: 0.2 },
      },
    });

    const sum = calcStatementSummary(tripsList);
    const groups = groupTripsByDate(sum.detailed);
    const hasOtherFeeCol = sum.detailed.some(({ detail }) => detail.lineCalcs.some((lc) => lc.otherFee > 0 && lc.otherFeeLabel));
    const numCols = hasOtherFeeCol ? 19 : 18;
    const totalColIdx = hasOtherFeeCol ? 16 : 15;
    const totalColLetter = hasOtherFeeCol ? "P" : "O";
    const lastFeeLetter = hasOtherFeeCol ? "O" : "N";
    const noteColIdx = hasOtherFeeCol ? 17 : 16;
    const misaInvColIdx = hasOtherFeeCol ? 18 : 17;
    const misaAmtColIdx = hasOtherFeeCol ? 19 : 18;

    const colWidths = [15, 13, 18, 14, 12, 10, 10, 10, 12, 16, 16, 13, 12, 12];
    if (hasOtherFeeCol) colWidths.push(14);
    colWidths.push(16, 40, 14, 15);
    ws.columns = colWidths.map((w) => ({ width: w, style: { font: { name: "Times New Roman", size: 11 } } }));

    // Viền khung đen chuẩn chứng từ (#000000)
    const G = "FF000000";
    const ln = (c) => ({ style: "thin", color: { argb: c } });
    const bd = { top: ln(G), left: ln(G), bottom: ln(G), right: ln(G) };
    const ft = (z = 11, b = false, i = false, c = null) => ({
      name: "Times New Roman",
      size: z,
      bold: !!b,
      italic: !!i,
      ...(c ? { color: { argb: c } } : {}),
    });
    const rt = (...p) => ({ richText: p.map(([t, z, b, i, c]) => ({ text: t, font: ft(z || 11, b, i, c) })) });
    const fill = (a) => ({ type: "pattern", pattern: "solid", fgColor: { argb: a } });
    const BASE_ROW_PT = 28;

    // Tiêu đề A1:R3 (hoặc A1:S3 nếu có Phí khác)
    const r1 = ws.addRow([sjState.title || "BẢNG TỔNG HỢP PHÁT SINH"]);
    const r2 = ws.addRow([]);
    const r3 = ws.addRow([]);
    r1.height = BASE_ROW_PT;
    r2.height = BASE_ROW_PT;
    r3.height = BASE_ROW_PT;
    ws.mergeCells(1, 1, 3, numCols);
    const tc = r1.getCell(1);
    tc.font = ft(22, true);
    tc.alignment = { horizontal: "center", vertical: "middle" };
    [r1, r2, r3].forEach((rr) => {
      for (let c = 1; c <= numCols; c++) rr.getCell(c).border = bd;
    });

    // Row 4: Header nhóm (#FDEADA, #E0F2FE, #FEF3C7, #FDEADA) | Row 5: Header cột (nền trắng)
    const ghRow = ws.addRow([]);
    ghRow.height = BASE_ROW_PT;
    const colHeaders = [
      "Booking Ref",
      "Shipment",
      "Booking",
      "Cont No.",
      "Type of Truck",
      "Volume",
      "In",
      "Out",
      "Loading time",
      "Cước xe/Huỷ Xe",
      "Lưu Ca/Giờ Chờ",
      "Gửi Vỏ",
      "Tenda",
      "Cao tốc",
    ];
    if (hasOtherFeeCol) colHeaders.push("Phí khác");
    colHeaders.push("Tổng trả", "NOTE", "Hoá đơn Misa", "Tiền Misa");
    const chRow = ws.addRow(colHeaders);
    chRow.height = BASE_ROW_PT;
    ws.pageSetup.printTitlesRow = `${ghRow.number}:${chRow.number}`;

    const headerGroups = [
      { title: "Thông tin lô hàng", start: 1, span: 6, bg: "FFFDEADA" },
      { title: "Thời gian xe", start: 7, span: 3, bg: "FFE0F2FE" },
      { title: "Chi phí phát sinh", start: 10, span: hasOtherFeeCol ? 8 : 7, bg: "FFFEF3C7" },
      { title: "Misa", start: misaInvColIdx, span: 2, bg: "FFFDEADA" },
    ];
    headerGroups.forEach((g) => {
      if (g.span > 1) ws.mergeCells(ghRow.number, g.start, ghRow.number, g.start + g.span - 1);
      const cell = ghRow.getCell(g.start);
      cell.value = g.title;
      cell.font = ft(11, true);
      cell.alignment = { horizontal: "center", vertical: "middle" };
      for (let c = g.start; c <= g.start + g.span - 1; c++) {
        ghRow.getCell(c).fill = fill(g.bg);
        ghRow.getCell(c).border = bd;
      }
    });
    for (let c = 1; c <= numCols; c++) {
      const cell = chRow.getCell(c);
      cell.font = ft(11, true);
      cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
      cell.border = bd;
    }

    const totalFormulaRefs = [];

    groups.forEach((grp) => {
      // Dòng Ngày: KHÔNG merge — đặt chữ ngày căn giữa ở cột A, toàn hàng tô nền #EBF1DE
      const dRow = ws.addRow([grp.dateLabel]);
      dRow.height = BASE_ROW_PT;
      dRow.getCell(1).font = ft(11, true);
      dRow.getCell(1).alignment = { horizontal: "center", vertical: "middle" };
      for (let c = 1; c <= numCols; c++) {
        const dc = dRow.getCell(c);
        dc.fill = fill("FFEBF1DE");
        dc.border = bd;
        if (c > 1) {
          dc.font = ft(11, false);
          dc.alignment = { vertical: "middle" };
        }
      }

      grp.items.forEach(({ trip, detail }) => {
        const { expanded, veh, baseVnd, lineCalcs } = detail;
        const rows = expanded.rows;
        const startRowNum = ws.rowCount + 1;

        // Chuẩn chiều cao 28; nếu NOTE nhiều dòng thì kéo đều các dòng combine cho vừa nội dung
        let perRowHeight = BASE_ROW_PT;
        if (expanded.splitCosts) {
          const maxLines = Math.max(1, ...lineCalcs.map((lc) => estimateNoteLines(lc.note, 32)));
          perRowHeight = maxLines > 1 ? Math.max(BASE_ROW_PT, maxLines * 16 + 10) : BASE_ROW_PT;
        } else {
          const linesNeeded = estimateNoteLines(lineCalcs[0].note, 32);
          const minTotalPt = linesNeeded > 1 ? linesNeeded * 16 + 10 : BASE_ROW_PT;
          const neededTotal = Math.max(BASE_ROW_PT * rows.length, minTotalPt);
          perRowHeight = +(neededTotal / rows.length).toFixed(1);
        }

        rows.forEach((r, idx) => {
          const xlRow = ws.addRow([]);
          const rn = xlRow.number;
          xlRow.height = perRowHeight;

          const setC = (col, val, align = "center", bold = false, numFmtStr = null) => {
            const cell = xlRow.getCell(col);
            cell.value = val;
            cell.font = ft(11, bold);
            cell.alignment = { horizontal: align, vertical: "middle", wrapText: true };
            cell.border = bd;
            if (numFmtStr) cell.numFmt = numFmtStr;
            return cell;
          };

          const rowVeh = r.veh || veh;
          const lc = expanded.splitCosts ? lineCalcs[idx] : lineCalcs[0];
          const rowBaseVnd = lc.baseVnd !== undefined ? lc.baseVnd : baseVnd;
          const rowWaitRate = lc.veh ? lc.veh.waitRate : rowVeh.waitRate;

          setC(1, r.ref || "");
          setC(2, r.shipment || "");
          setC(3, r.booking || "");
          setC(4, !expanded.mergeCont || idx === 0 ? r.contNo || "" : "");
          setC(5, !expanded.splitCosts && idx > 0 ? "" : rowVeh.truckCell, "center", true);

          // Volume (nếu là số hợp lệ giữ kiểu số; lớn nhất in đậm!)
          const volTrim = String(r.volume || "").trim();
          const volNum = /^[\d.,]+$/.test(volTrim) ? parseFloat(volTrim.replace(/,/g, "")) : NaN;
          setC(6, !isNaN(volNum) ? volNum : volTrim, "center", !!r.isMaxVol);

          // In / Out / Loading time (=Out - In)
          const showTime = !expanded.mergeTime || idx === 0;
          const inFrac = showTime ? timeStrToExcelFraction(r.inTime) : null;
          const outFrac = showTime ? timeStrToExcelFraction(r.outTime) : null;
          setC(7, inFrac !== null ? inFrac : (showTime ? r.inTime || "" : ""), "center", false, inFrac !== null ? "hh:mm:ss" : null);
          setC(8, outFrac !== null ? outFrac : (showTime ? r.outTime || "" : ""), "center", false, outFrac !== null ? "hh:mm:ss" : null);

          const rowTiming = showTime ? computeTimingForPair(r.inTime, r.outTime, rowVeh.code, trip.deductLunch, trip.nextDay) : null;
          if (showTime && inFrac !== null && outFrac !== null && rowTiming?.hasTime) {
            const ltFormula = trip.nextDay && outFrac >= inFrac
              ? `H${rn}+1-G${rn}`
              : `IF(H${rn}<G${rn},H${rn}+1-G${rn},H${rn}-G${rn})`;
            setC(9, { formula: ltFormula, result: rowTiming.rawMins / 1440 }, "center", false, "[h]:mm:ss");
          } else {
            setC(9, showTime ? rowTiming?.loadingTime || "" : "");
          }

          // 6 cột tiền (cột 10..15): KHÔNG BAO GIỜ merge; combine thì chỉ điền ở dòng Volume lớn nhất
          const showFeeCells = expanded.splitCosts || idx === expanded.costRowIdx;
          if (showFeeCells) {
            if (lc.truckCountTotal > 0) {
              setC(10, { formula: `ROUND(${rowBaseVnd}*${FUEL_FACTOR}*${lc.truckCountTotal},3)`, result: lc.truckFee }, "right", false, xlsxFmt(lc.truckFee));
            } else {
              setC(10, null);
            }

            const waitParts = [];
            if (lc.waitHours > 0) waitParts.push(`${lc.waitHours}*${rowWaitRate}`);
            if (lc.overnightCount > 0) waitParts.push(`${lc.overnightCount}*${rowBaseVnd}*${FUEL_FACTOR}*0.8`);
            if (waitParts.length) {
              setC(11, { formula: `ROUND(${waitParts.join("+")},3)`, result: lc.waitAndOvernight }, "right", false, xlsxFmt(lc.waitAndOvernight));
            } else {
              setC(11, null);
            }

            if (lc.shellDays > 0) {
              setC(12, { formula: `${lc.shellDays}*${SHELL_FEE_PER_DAY}`, result: lc.shellFee }, "right", false, xlsxFmt(lc.shellFee));
            } else {
              setC(12, null);
            }

            setC(13, lc.tendaFee ? lc.tendaFee : null, "right", false, lc.tendaFee ? "#,##0" : null);
            setC(14, lc.tollFee ? lc.tollFee : null, "right", false, lc.tollFee ? xlsxFmt(lc.tollFee) : null);
            if (hasOtherFeeCol) {
              setC(15, lc.otherFee ? lc.otherFee : null, "right", false, lc.otherFee ? xlsxFmt(lc.otherFee) : null);
            }
            setC(totalColIdx, { formula: `ROUND(SUM(J${rn}:${lastFeeLetter}${rn}),3)`, result: lc.totalFee }, "right", true, xlsxFmt(lc.totalFee));
            totalFormulaRefs.push(`${totalColLetter}${rn}`);
          } else {
            for (let col = 10; col <= totalColIdx; col++) setC(col, null);
          }

          // NOTE & Misa: giữ merge khi combine
          const showMetaCells = expanded.splitCosts || idx === 0;
          if (showMetaCells) {
            setC(noteColIdx, lc.note || "", "center");

            const misaInv = expanded.splitCosts ? (trip.lineMisa?.[idx]?.inv ?? (idx === 0 ? trip.misaInvoice : "")) : (trip.misaInvoice || "");
            const misaAmtRaw = expanded.splitCosts ? (trip.lineMisa?.[idx]?.amt ?? (idx === 0 ? trip.misaAmount : "")) : (trip.misaAmount || "");
            const misaNum = parseFloat(String(misaAmtRaw || "").replace(/,/g, ""));
            setC(misaInvColIdx, misaInv || "");
            setC(misaAmtColIdx, !isNaN(misaNum) && misaNum > 0 ? misaNum : (misaAmtRaw || ""), "right", false, !isNaN(misaNum) && misaNum > 0 ? xlsxFmt(misaNum) : null);
          } else {
            for (let col = noteColIdx; col <= misaAmtColIdx; col++) setC(col, null);
          }
        });

        const endRowNum = ws.rowCount;
        if (endRowNum > startRowNum) {
          if (expanded.mergeCont) ws.mergeCells(startRowNum, 4, endRowNum, 4);
          if (!expanded.splitCosts) ws.mergeCells(startRowNum, 5, endRowNum, 5);
          if (expanded.mergeTime) {
            ws.mergeCells(startRowNum, 7, endRowNum, 7);
            ws.mergeCells(startRowNum, 8, endRowNum, 8);
            ws.mergeCells(startRowNum, 9, endRowNum, 9);
          }
          if (expanded.mergeMeta) {
            for (let col = noteColIdx; col <= misaAmtColIdx; col++) {
              ws.mergeCells(startRowNum, col, endRowNum, col);
            }
          }
        }
      });
    });

    // Bảng Thuế 3 dòng nằm ngay dưới cột Tổng trả, nền trắng đúng mẫu & làm tròn 0
    const firstDataRow = chRow.number + 1;
    const lastDataRow = ws.rowCount;
    ws.addRow([]).height = 14;
    const sumFormulaExpr = totalFormulaRefs.length ? `ROUND(SUM(${totalColLetter}${firstDataRow}:${totalColLetter}${lastDataRow}),0)` : "0";
    const vatLblStart = totalColIdx - 3;
    const vatLblEnd = totalColIdx - 1;
    const addVatBoxRow = (labelRich, valOrFormula, numFmtStr) => {
      const r = ws.addRow([]);
      r.height = BASE_ROW_PT;
      ws.mergeCells(r.number, vatLblStart, r.number, vatLblEnd);
      const lc = r.getCell(vatLblStart);
      lc.value = labelRich;
      lc.alignment = { horizontal: "right", vertical: "middle" };
      const vc = r.getCell(totalColIdx);
      vc.value = valOrFormula;
      vc.font = ft(11, true);
      vc.alignment = { horizontal: "right", vertical: "middle" };
      vc.numFmt = numFmtStr;
      for (let c = vatLblStart; c <= totalColIdx; c++) {
        r.getCell(c).border = bd;
      }
      return r;
    };

    const subRow = addVatBoxRow(
      rt(["Tổng trước thuế "], ["(Subtotal)", 11, false, true], [":"]),
      totalFormulaRefs.length ? { formula: sumFormulaExpr, result: sum.subtotal } : 0,
      "#,##0"
    );
    if (sjState.vatOn && sum.vatTax > 0) {
      const rateStr = String(round3(sum.vatRate));
      const vatRow = addVatBoxRow(
        rt([`Thuế suất GTGT ${rateStr}% `], [`(VAT ${rateStr}%)`, 11, false, true], [":"]),
        { formula: `ROUND(${totalColLetter}${subRow.number}*${round3(sum.vatRate) / 100},0)`, result: sum.vatTax },
        "#,##0"
      );
      addVatBoxRow(
        rt(["Tổng sau thuế "], ["(Total payment)", 11, false, true], [":"]),
        { formula: `ROUND(${totalColLetter}${subRow.number}+${totalColLetter}${vatRow.number},0)`, result: sum.grandTotal },
        "#,##0"
      );
    } else {
      addVatBoxRow(
        rt(["Tổng sau thuế "], ["(Total payment)", 11, false, true], [":"]),
        { formula: `${totalColLetter}${subRow.number}`, result: sum.grandTotal },
        "#,##0"
      );
    }

    return wb.xlsx.writeBuffer();
  }

  /* ---------- Giao diện tối ưu: Thanh Ngày nổi bật, 2 chế độ nhập, Kho lưu trữ & Kiểm soát đầu ra ---------- */
  function buildVehicleOptionsHtml(selectedCode = "") {
    return `
      <optgroup label="Hàng lẻ (LCL · Free 2h)">
        ${VEHICLE_OPTIONS.filter((v) => !v.isFcl)
          .map((v) => `<option value="${esc(v.code)}" ${v.code === selectedCode ? "selected" : ""}>${esc(v.label)}</option>`)
          .join("")}
      </optgroup>
      <optgroup label="Hàng nguyên Cont (FCL · Free 4h · 200k/h)">
        ${VEHICLE_OPTIONS.filter((v) => v.isFcl)
          .map((v) => `<option value="${esc(v.code)}" ${v.code === selectedCode ? "selected" : ""}>${esc(v.label)}</option>`)
          .join("")}
      </optgroup>
    `;
  }

  function positionLens(groupSel, lensSel, activeSel) {
    if (typeof document === "undefined") return;
    try {
      const group = $(groupSel);
      const lens = $(lensSel);
      if (!group || !lens) return;
      const active = group.querySelector(activeSel);
      if (!active) {
        lens.style.opacity = "0";
        return;
      }
      const left = active.offsetLeft || 0;
      const width = active.offsetWidth || 0;
      if (width > 0) {
        lens.style.opacity = "1";
        lens.style.width = `${width}px`;
        lens.style.transform = `translateX(${left - 3}px)`;
      }
    } catch {}
  }

  function refreshAllLenses() {
    const run = () => {
      positionLens("#sjSubnav", "#sjSubnavLens", ".sj-subnav-link.on");
      positionLens("#sjModeSwitch", "#sjModeLens", ".sj-mode-btn.on");
      positionLens("#sjViewSwitch", "#sjViewLens", ".sj-view-btn.on");
    };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
    else run();
  }

  function fmtShortVnd(n) {
    const v = Math.round(Number(n) || 0);
    if (!v) return "0 đ";
    if (Math.abs(v) >= 1000000) {
      const tr = Math.round((v / 1000000) * 100) / 100;
      return `${tr}tr`;
    }
    if (Math.abs(v) >= 1000 && v % 1000 === 0) return `${Math.round(v / 1000)}K`;
    return `${fmt(v)} đ`;
  }

  function getWeekdayVi(shortDate) {
    try {
      if (!parseDateInfo(shortDate)) return "";
      const iso = shortDateToIso(shortDate);
      const d = new Date(`${iso}T00:00:00`);
      if (isNaN(d.getTime())) return "";
      return ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][d.getDay()] || "";
    } catch {
      return "";
    }
  }

  function renderTimelineBar() {
    const box = $("#sjTimelineBox");
    if (!box || !draft) return;
    const inTok = splitTokens(draft.inTimesText || "")[0] || "";
    const outTok = splitTokens(draft.outTimesText || "")[0] || "";
    const truckTok = splitTruckTokens(draft.truckCode || "8T")[0] || "8T";
    const inM = parseTimeToMins(inTok);
    const outM0 = parseTimeToMins(outTok);
    const ticks = [6, 9, 12, 15, 18, 21, 24]
      .map((h) => `<span style="left:${(((h * 60 - 360) / 1080) * 100).toFixed(2)}%">${h}h</span>`)
      .join("");

    if (inM === null || outM0 === null) {
      box.innerHTML = `
        <div class="lg-tl-head">
          <span>Timeline đóng hàng (6h–24h)</span>
          <span class="lg-tl-badge muted">Chưa có giờ In / Out</span>
        </div>
        <div class="lg-tl-track">
          <div class="lg-tl-lunch" style="left:${(((720 - 360) / 1080) * 100).toFixed(2)}%;width:${((60 / 1080) * 100).toFixed(2)}%" title="Nghỉ trưa 12:00–13:00"></div>
        </div>
        <div class="lg-tl-ticks">${ticks}</div>
      `;
      return;
    }

    const timing = computeTimingForPair(inTok, outTok, truckTok, draft.deductLunch !== false, !!draft.nextDay);
    const effectiveOutM = outM0 < inM ? outM0 + 1440 : draft.nextDay && outM0 < 720 ? outM0 + 1440 : outM0;
    const minAxis = 360;
    const maxAxis = 1440;
    const clampAxis = (m) => Math.max(minAxis, Math.min(maxAxis, m));
    const toPct = (m) => (((clampAxis(m) - minAxis) / (maxAxis - minAxis)) * 100).toFixed(2);

    const freeEndM = Math.min(effectiveOutM, inM + timing.freeMins + timing.lunchMins);
    const leftPct = parseFloat(toPct(inM));
    const freeEndPct = parseFloat(toPct(freeEndM));
    const outPct = parseFloat(toPct(effectiveOutM));
    const freeW = Math.max(0, freeEndPct - leftPct);
    const overW = Math.max(0, outPct - freeEndPct);
    const badgeCls = timing.waitHours > 0 || timing.extraTrucks > 0 ? "warn" : "ok";
    const statusParts = [`Đóng hàng ${timing.loadingTime || fmtHmShort(timing.rawMins)}`];
    if (timing.lunchMins > 0) statusParts.push(`-${timing.lunchMins}' trưa`);
    if (timing.extraTrucks > 0) statusParts.push(`+${timing.extraTrucks} Truck`);
    if (timing.waitHours > 0) statusParts.push(`+${timing.waitHours}h chờ`);
    else if (timing.extraTrucks === 0) statusParts.push(`Trong định mức ${timing.freeMins / 60}h`);
    if (effectiveOutM > 1440) statusParts.push("+1 ngày");

    box.innerHTML = `
      <div class="lg-tl-head">
        <span>Timeline đóng hàng (${esc(inTok)} → ${esc(outTok)})</span>
        <span class="lg-tl-badge ${badgeCls}">${esc(statusParts.join(" · "))}</span>
      </div>
      <div class="lg-tl-track">
        ${
          draft.deductLunch !== false
            ? `<div class="lg-tl-lunch" style="left:${(((720 - 360) / 1080) * 100).toFixed(2)}%;width:${((60 / 1080) * 100).toFixed(2)}%" title="Nghỉ trưa 12:00–13:00"></div>`
            : ""
        }
        ${freeW > 0 ? `<div class="lg-tl-free" style="left:${leftPct}%;width:${freeW.toFixed(2)}%" title="Định mức miễn phí ${timing.freeMins / 60}h"></div>` : ""}
        ${overW > 0 ? `<div class="lg-tl-over" style="left:${freeEndPct}%;width:${overW.toFixed(2)}%" title="Vượt định mức"></div>` : ""}
      </div>
      <div class="lg-tl-ticks">${ticks}</div>
    `;
  }

  function renderWorkspaceShell() {
    const root = $("#vSunjune");
    if (!root) return;

    root.innerHTML = `
      <div class="sj-shell lg-sj-shell">
        <!-- Single-Row Floating Liquid Glass Topbar + Control Center Popover -->
        <div class="sj-subnav-wrap">
          <header class="lg-topbar-wrap sj-topbar-wrap">
            <div class="lg-topbar">
              <div class="lg-topbar-left">
                <div class="lg-brand-pill glass-clear glass-specular" title="Ligentia WorkSpace · Bảng kê Sunjune">
                  <span class="lg-brand-logo">
                    <img src="brand-logo-ligentia.png?v=20261217i" alt="Ligentia">
                  </span>
                  <span class="lg-brand-sep" aria-hidden="true"></span>
                  <span class="lg-brand-meta">
                    <strong class="lg-brand-name">WorkSpace</strong>
                    <span class="lg-brand-sub">Sunjune</span>
                  </span>
                </div>

                <!-- Floating Glass Date Pill (contains all Date/Calendar controls) -->
                <div class="sj-date-bar lg-date-glass-pill glass-clear glass-specular">
                  <button type="button" class="sj-step-btn lg-icon-btn" id="sjDatePrev" title="Lùi 1 ngày" aria-label="Lùi 1 ngày">‹</button>
                  <input id="sjDate" class="sj-date-hero-inp" type="text" placeholder="12.NOV" aria-label="Ngày làm việc">
                  <div class="sj-cal-wrap" id="sjDateCalWrap">
                    <button type="button" class="sj-step-btn sj-cal-btn lg-icon-btn" id="sjDatePickerBtn" aria-label="Mở lịch chọn ngày" aria-expanded="false" title="Mở lịch chọn ngày">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                    </button>
                    <div id="sjDateCalPop" class="sj-cal-pop glass-sheet-strong" role="dialog" aria-label="Lịch chọn ngày" hidden></div>
                  </div>
                  <button type="button" class="sj-step-btn lg-icon-btn" id="sjDateNext" title="Tăng 1 ngày" aria-label="Tăng 1 ngày">›</button>
                  <span class="lg-group-sep" aria-hidden="true"></span>
                  <span id="sjDateBarStatus" class="sj-date-bar-status"></span>
                </div>

                <button type="button" class="lg-pill-btn glass-clear glass-specular sj-today-btn" id="sjDateToday">Hôm nay</button>
              </div>

              <div class="lg-topbar-right">
                <div class="lg-pill-group glass-clear glass-specular">
                  <button type="button" class="lg-icon-btn sj-top-icon-btn" id="sjSpotlightBtn" title="Tìm nhanh / Lệnh (⌘K)" aria-label="Mở Spotlight">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                  </button>
                  <button type="button" class="lg-icon-btn sj-top-icon-btn" id="sjUndoBtn" disabled title="Hoàn tác thao tác vừa làm" aria-label="Hoàn tác">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="9 14 4 9 9 4"></polyline>
                      <path d="M20 20v-7a4 4 0 0 0-4-4H4"></path>
                    </svg>
                  </button>
                  <span class="lg-group-sep" aria-hidden="true"></span>
                  <button type="button" class="lg-pill-inline-btn sj-btn-save-arch" id="sjSaveArchiveBtn" title="Lưu kỳ đang làm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                      <polyline points="17 21 17 13 7 13 7 21"></polyline>
                      <polyline points="7 3 7 8 15 8"></polyline>
                    </svg>
                    <span>Lưu</span>
                  </button>
                  <button type="button" class="lg-pill-inline-btn" id="sjPrintBtn" title="In hoặc xuất PDF">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="6 9 6 2 18 2 18 9"></polyline>
                      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                      <rect x="6" y="14" width="12" height="8"></rect>
                    </svg>
                    <span>In / PDF</span>
                  </button>
                  <button type="button" class="lg-pill-inline-btn sj-util-trigger" id="sjToggleQuickMenu" aria-expanded="false" title="Cài đặt kỳ, VAT & sao lưu">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="3"></circle>
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                    </svg>
                    <span id="sjQuickMetaLabel">VAT 8%</span>
                  </button>
                </div>

                <div class="lg-goo-wrap">
                  <button type="button" class="btn btn-primary lg-btn lg-btn-primary lg-goo-cta" id="sjExcelBtn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    <span>Xuất Excel</span>
                  </button>
                </div>
              </div>
            </div>
          </header>

          <!-- Control Center Mega-Panel Popover -->
          <div id="sjQuickMenu" class="sj-mega-panel glass-sheet-strong" hidden>
            <div class="sj-mega-grid">
              <div class="sj-mega-col">
                <div class="sj-mega-title">Thông tin bảng kê</div>
                <label class="sj-field">
                  <span>Tiêu đề</span>
                  <input id="sjTitle" type="text" value="${esc(sjState.title)}" placeholder="BẢNG TỔNG HỢP PHÁT SINH">
                </label>
                <label class="sj-field">
                  <span>Tên Sheet</span>
                  <input id="sjSheetName" type="text" value="${esc(sjState.sheetName)}" placeholder="${esc(autoSheetName(sjState.trips))}">
                </label>
              </div>

              <div class="sj-mega-col">
                <div class="sj-mega-title">VAT & Tariff</div>
                <div class="sj-mega-vat-row">
                  <label class="lg-switch-row">
                    <input id="sjVatOn" class="lg-switch" type="checkbox" ${sjState.vatOn ? "checked" : ""}>
                    <span>Tính thuế VAT</span>
                  </label>
                  <div class="sj-mega-rate">
                    <input id="sjVatRate" type="number" min="0" max="100" step="0.5" value="${esc(sjState.vatRate)}">
                    <span>%</span>
                  </div>
                </div>
                <div class="sj-mega-factory-box">
                  <span class="sj-mega-hint">Nhà máy: <b id="sjMegaFactoryName">${esc(getTariff(sjState.defaultFactory).local)}</b></span>
                  <button type="button" class="sj-mega-link" id="sjQuickGoTariff">Mở Bảng giá Tariff →</button>
                </div>
              </div>

              <div class="sj-mega-col">
                <div class="sj-mega-title">Dữ liệu & Sao lưu</div>
                <div class="sj-mega-actions">
                  <button type="button" class="sj-mega-link" id="sjQuickImportXlsx">Nạp Excel (.xlsx)</button>
                  <button type="button" class="sj-mega-link" id="sjQuickExportJson">Sao lưu (.json)</button>
                  <button type="button" class="sj-mega-link" id="sjQuickImportJson">Khôi phục (.json)</button>
                  <button type="button" class="sj-mega-link" id="sjLoadSample">Dữ liệu mẫu</button>
                  <button type="button" class="sj-mega-link danger" id="sjClearAll">Xoá bảng kê</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Elastic Liquid Glass Sub-nav (3 real tabs) -->
          <div class="sj-subnav-bar">
            <nav id="sjSubnav" class="sj-subnav lg-segmented sm glass-clear" aria-label="Phân khu Bảng kê Sunjune">
              <span class="lg-lens" id="sjSubnavLens" aria-hidden="true"></span>
              <button type="button" class="sj-subnav-link lg-seg-btn on is-active" data-sj-page="work">Làm bảng kê</button>
              <button type="button" class="sj-subnav-link lg-seg-btn" data-sj-page="archive">
                Đã lưu <span id="sjNavArchCount" class="sj-nav-count">${sjArchives.length}</span>
              </button>
              <button type="button" class="sj-subnav-link lg-seg-btn" data-sj-page="tariff">Tariff</button>
            </nav>
          </div>

          <input id="sjJsonImportFile" type="file" accept=".json,application/json" hidden>
          <input id="sjXlsxImportFile" type="file" accept=".xlsx,.xls" hidden>
        </div>

        <!-- ==================== TRANG CON 1: LÀM BẢNG KÊ ==================== -->
        <div id="sjPageWork" class="sj-subpage">
          <div id="sjKpis" class="sj-summary-strip glass-regular"></div>

          <!-- KHU VỰC 01: 2-COLUMN TAHOE COMPOSER -->
          <section class="sj-card sj-composer glass-regular">
            <div class="sj-card-head">
              <div class="sj-section-id">
                <span class="sj-step-num">01</span>
                <strong id="sjFormModeTitle">Nhập chuyến</strong>
                <span id="sjModeBadge" class="sj-pill">Mới</span>
                <span id="sjDetectHint" class="sj-detect-hint"></span>
              </div>
              <div class="sj-head-right">
                <div id="sjModeSwitch" class="sj-mode-switch lg-segmented sm glass-clear" role="tablist" aria-label="Chế độ nhập liệu">
                  <span class="lg-lens" id="sjModeLens" aria-hidden="true"></span>
                  <button type="button" class="sj-mode-btn lg-seg-btn on is-active" data-sj-mode="form">Nhập lẻ</button>
                  <button type="button" class="sj-mode-btn lg-seg-btn" data-sj-mode="batch">Dán Excel</button>
                </div>
                <button type="button" class="sj-info-dot" title="Mẹo: Nhập nhiều xe cách nhau dấu cách (VD: 5T 1.25T 40HC), bấm ⌘↵ để thêm nhanh hoặc ⌘K tìm kiếm.">?</button>
                <button type="button" class="sj-quiet-btn" id="sjResetForm">Làm mới</button>
                <button type="button" class="sj-quiet-btn" id="sjToggleComposer" aria-expanded="true">Thu gọn ▴</button>
              </div>
            </div>

            <div id="sjComposerBody">
              <div id="sjDateChips" class="sj-date-chips"></div>

              <!-- Chế độ A: 2-Column Split Composer -->
              <div id="sjFormWrap" class="sj-composer-body lg-composer-split">
                <!-- Left Column: Thông tin lô hàng & Timeline 24h -->
                <div class="lg-composer-col lg-composer-left glass-clear">
                  <div class="lg-col-title">Thông tin lô hàng</div>
                  <div class="sj-form-grid-v2">
                    <label class="sj-field">
                      <span>Booking Ref</span>
                      <textarea id="sjBookingRefs" rows="1" class="sj-multi" placeholder="SE1809260288"></textarea>
                    </label>
                    <label class="sj-field">
                      <span>Shipment</span>
                      <textarea id="sjShipments" rows="1" class="sj-multi" placeholder="S02315494"></textarea>
                    </label>
                    <label class="sj-field">
                      <span>Booking</span>
                      <textarea id="sjBookings" rows="1" class="sj-multi" placeholder="WAL076N05527HN0"></textarea>
                    </label>
                    <label class="sj-field">
                      <span>Cont No.</span>
                      <textarea id="sjConts" rows="1" class="sj-multi" placeholder="FSCU5960847"></textarea>
                    </label>

                    <div class="sj-field">
                      <span>Loại xe</span>
                      <div class="sj-truck-combo">
                        <input id="sjTruckCode" type="text" class="sj-multi-inline" placeholder="8T · 40HC" aria-label="Loại xe">
                        <select id="sjTruckQuick" class="sj-truck-quick" aria-label="Chọn nhanh loại xe" title="Chọn nhanh loại xe / Cont">
                          <option value="">Chọn</option>
                          ${buildVehicleOptionsHtml("")}
                        </select>
                      </div>
                    </div>
                    <label class="sj-field">
                      <span>Volume</span>
                      <textarea id="sjVolumes" rows="1" class="sj-multi" placeholder="5.571 hoặc 40HC"></textarea>
                    </label>
                    <label class="sj-field">
                      <span>Giờ vào</span>
                      <input id="sjInTimes" type="text" placeholder="08:19">
                    </label>
                    <label class="sj-field">
                      <span>Giờ ra</span>
                      <input id="sjOutTimes" type="text" placeholder="16:40">
                    </label>
                  </div>

                  <!-- Live 24h Visual Timeline -->
                  <div id="sjTimelineBox" class="lg-timeline-box"></div>

                  <div class="sj-check-row lg-switch-strip">
                    <label class="lg-switch-row" title="Bật nếu xe ra khỏi nhà máy sau 00:00 ngày hôm sau">
                      <input id="sjNextDay" class="lg-switch" type="checkbox">
                      <span>Qua ngày</span>
                    </label>
                    <label class="lg-switch-row" title="Trừ 1 tiếng nghỉ trưa 12:00–13:00 khi tính giờ chờ">
                      <input id="sjDeductLunch" class="lg-switch" type="checkbox" checked>
                      <span>Trừ trưa</span>
                    </label>
                  </div>

                  <div class="lg-note-row">
                    <label class="sj-field sj-note-field">
                      <span>Ghi chú (NOTE)</span>
                      <input id="sjNote" type="text" placeholder="Tenda + 163K Cao Tốc">
                    </label>
                    <button type="button" class="link-btn sj-recalc-btn" id="sjRecalcAuto">Tính lại</button>
                  </div>
                </div>

                <!-- Right Column: Chi phí phát sinh & Steppers -->
                <div id="sjFeesCard" class="lg-composer-col lg-composer-right glass-clear">
                  <div class="sj-subhead">
                    <div class="sj-subhead-left">
                      <span class="lg-col-title">Chi phí phát sinh</span>
                      <span id="sjCalcExplain" class="sj-calc-summary"></span>
                    </div>
                  </div>

                  <div class="lg-fee-sheet glass-clear">
                    <div class="lg-fee-row is-active" data-fee-row="tenda">
                      <div class="lg-fee-label">
                        <span class="lg-fee-dot" aria-hidden="true"></span>
                        <span>Tenda</span>
                      </div>
                      <small id="sjTendaAmt" class="sj-fee-amt">1,000,000 đ</small>
                      <div class="lg-fee-ctrl">
                        <label class="lg-switch-row">
                          <input id="sjTendaOn" class="lg-switch" type="checkbox" checked aria-label="Áp dụng Tenda">
                        </label>
                      </div>
                    </div>

                    <div class="lg-fee-row" data-fee-row="extra" title="Cứ 4h chờ phát sinh quy đổi 1 Truck">
                      <div class="lg-fee-label">
                        <span class="lg-fee-dot" aria-hidden="true"></span>
                        <span>Phát sinh chuyến</span>
                      </div>
                      <small id="sjExtraTruckAmt" class="sj-fee-amt">0 đ</small>
                      <div class="lg-fee-ctrl">
                        <div class="lg-tahoe-stepper lg-stepper">
                          <button type="button" class="lg-step-btn" data-step-target="sjExtraTrucks" data-step="-1" aria-label="Giảm phát sinh chuyến">−</button>
                          <input id="sjExtraTrucks" type="number" min="0" max="10" step="1" value="0" aria-label="Phát sinh chuyến">
                          <button type="button" class="lg-step-btn" data-step-target="sjExtraTrucks" data-step="1" aria-label="Tăng phát sinh chuyến">+</button>
                        </div>
                      </div>
                    </div>

                    <div class="lg-fee-row" data-fee-row="cancel" title="Chọn 0–5 Truck khi huỷ xe">
                      <div class="lg-fee-label">
                        <span class="lg-fee-dot" aria-hidden="true"></span>
                        <span>Huỷ xe (Truck)</span>
                      </div>
                      <small id="sjCancelAmt" class="sj-fee-amt">0 đ</small>
                      <div class="lg-fee-ctrl">
                        <div class="lg-tahoe-stepper lg-stepper">
                          <button type="button" class="lg-step-btn" data-step-target="sjCancelCount" data-step="-1" aria-label="Giảm huỷ xe">−</button>
                          <input id="sjCancelCount" type="number" min="0" max="5" step="1" value="0" aria-label="Huỷ xe">
                          <button type="button" class="lg-step-btn" data-step-target="sjCancelCount" data-step="1" aria-label="Tăng huỷ xe">+</button>
                        </div>
                      </div>
                    </div>

                    <div class="lg-fee-row" data-fee-row="wait" title="Tự tính từ Giờ vào / Giờ ra theo mốc làm tròn 55 phút">
                      <div class="lg-fee-label">
                        <span class="lg-fee-dot" aria-hidden="true"></span>
                        <span>Giờ chờ</span>
                      </div>
                      <small id="sjWaitAmt" class="sj-fee-amt">0 đ</small>
                      <div class="lg-fee-ctrl">
                        <div class="lg-tahoe-stepper lg-stepper">
                          <button type="button" class="lg-step-btn" data-step-target="sjWaitHours" data-step="-0.5" aria-label="Giảm giờ chờ">−</button>
                          <input id="sjWaitHours" type="number" min="0" step="0.5" value="0" aria-label="Giờ chờ">
                          <button type="button" class="lg-step-btn" data-step-target="sjWaitHours" data-step="0.5" aria-label="Tăng giờ chờ">+</button>
                        </div>
                      </div>
                    </div>

                    <div class="lg-fee-row" data-fee-row="overnight" title="Lưu ca qua đêm (× 0.8 đơn giá chuyến)">
                      <div class="lg-fee-label">
                        <span class="lg-fee-dot" aria-hidden="true"></span>
                        <span>Overnight</span>
                      </div>
                      <small id="sjOvernightAmt" class="sj-fee-amt">0 đ</small>
                      <div class="lg-fee-ctrl">
                        <div class="lg-tahoe-stepper lg-stepper">
                          <button type="button" class="lg-step-btn" data-step-target="sjOvernightCount" data-step="-1" aria-label="Giảm overnight">−</button>
                          <input id="sjOvernightCount" type="number" min="0" max="10" step="1" value="0" aria-label="Overnight">
                          <button type="button" class="lg-step-btn" data-step-target="sjOvernightCount" data-step="1" aria-label="Tăng overnight">+</button>
                        </div>
                      </div>
                    </div>

                    <div class="lg-fee-row lg-fee-shell" data-fee-row="shell" title="1,800,000 đ/ngày · Nhập nhanh VD: 2412 → 24/12">
                      <div class="lg-fee-label">
                        <span class="lg-fee-dot" aria-hidden="true"></span>
                        <span>Gửi vỏ</span>
                      </div>
                      <small id="sjShellAmt" class="sj-fee-amt">0 ngày · 0 đ</small>
                      <div class="lg-fee-ctrl">
                        <div class="sj-date-pair lg-shell-pair">
                          <input id="sjShellFrom" type="text" inputmode="numeric" maxlength="10" placeholder="Từ dd/mm" autocomplete="off" aria-label="Gửi vỏ từ ngày">
                          <span class="lg-shell-arrow" aria-hidden="true">→</span>
                          <input id="sjShellTo" type="text" inputmode="numeric" maxlength="10" placeholder="Đến dd/mm" autocomplete="off" aria-label="Gửi vỏ đến ngày">
                        </div>
                      </div>
                    </div>

                    <div class="lg-fee-row" data-fee-row="toll" title="Nhập số tiền hoặc viết tắt, VD: 163k → 163K Cao Tốc">
                      <div class="lg-fee-label">
                        <span class="lg-fee-dot" aria-hidden="true"></span>
                        <span>Cao tốc</span>
                      </div>
                      <small id="sjTollAmt" class="sj-fee-amt">0 đ</small>
                      <div class="lg-fee-ctrl">
                        <input id="sjTollFee" class="lg-fee-inp" type="text" inputmode="text" placeholder="VD: 163k" aria-label="Cao tốc">
                      </div>
                    </div>

                    <div class="lg-fee-row" data-fee-row="other" title="Nhập tên phí + số tiền, VD: Phí lấy hàng ngày lễ 500K. Cột Phí khác chỉ hiện khi đủ cả tên và tiền.">
                      <div class="lg-fee-label">
                        <span class="lg-fee-dot" aria-hidden="true"></span>
                        <span>Phí khác (Cột 19)</span>
                      </div>
                      <small id="sjOtherFeeAmt" class="sj-fee-amt">0 đ</small>
                      <div class="lg-fee-ctrl">
                        <input id="sjOtherFee" class="lg-fee-inp lg-fee-inp-wide" type="text" placeholder="VD: Phí lễ 500K" aria-label="Phí khác">
                      </div>
                    </div>
                  </div>

                  <div class="sj-composer-foot">
                    <div class="sj-draft-total">
                      <small>Tổng tạm tính</small>
                      <strong id="sjDraftTotal">0 đ</strong>
                    </div>
                    <div class="sj-submit-wrap">
                      <button type="button" class="btn btn-primary sj-cta-main lg-btn-magenta" id="sjSaveTripBtn">+ Thêm chuyến <kbd class="sj-kbd-hint">⌘↵</kbd></button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Chế độ B: Dán hàng loạt từ Excel -->
              <div id="sjBatchWrap" class="sj-composer-body" hidden>
                <div class="sj-batch-top">
                  <label class="sj-field sj-batch-paste-box">
                    <span>Dán bảng Excel</span>
                    <textarea id="sjBatchInput" rows="4" class="sj-multi" placeholder="Copy các dòng từ Excel (Ref | Shipment | Booking | Cont | Truck | Vol | In | Out) rồi dán vào đây..."></textarea>
                  </label>
                  <div class="sj-batch-opts">
                    <label class="lg-switch-row">
                      <input id="sjBatchDefaultTenda" class="lg-switch" type="checkbox" checked>
                      <span>Mặc định Tenda</span>
                    </label>
                    <label class="lg-switch-row">
                      <input id="sjBatchAutoCombine" class="lg-switch" type="checkbox" checked>
                      <span>Tự gộp Combine</span>
                    </label>
                    <label class="lg-switch-row">
                      <input id="sjBatchDeductLunch" class="lg-switch" type="checkbox" checked>
                      <span>Trừ trưa 12h–13h</span>
                    </label>
                    <div class="sj-batch-mini-acts">
                      <button type="button" class="btn btn-sm btn-ghost" id="sjBatchAddRow">+ Thêm dòng</button>
                      <button type="button" class="btn btn-sm btn-ghost" id="sjBatchClear">Xoá nháp</button>
                    </div>
                  </div>
                </div>
                <div id="sjBatchPreviewArea"></div>
              </div>
            </div>
          </section>

          <!-- KHU VỰC 02: BẢNG KÊ CHI TIẾT -->
          <section class="sj-card sj-statement-card glass-regular">
            <div class="sj-statement-top">
              <div class="sj-section-id">
                <span class="sj-step-num">02</span>
                <strong>Bảng kê chi tiết</strong>
                <span id="sjExportFilePreview" class="sj-file-badge" title="Tên file tự động khi Xuất Excel"></span>
              </div>
              <div class="sj-statement-bar">
                <div id="sjViewSwitch" class="sj-view-switch lg-segmented sm glass-clear" role="tablist" aria-label="Kiểu xem bảng kê">
                  <span class="lg-lens" id="sjViewLens" aria-hidden="true"></span>
                  <button type="button" class="sj-view-btn lg-seg-btn on is-active" data-stmt-view="modern">Xem gọn</button>
                  <button type="button" class="sj-view-btn lg-seg-btn" data-stmt-view="excel">Chuẩn Excel 18 cột</button>
                </div>
                <div class="sj-search-box">
                  <input id="sjSearch" type="search" placeholder="Tìm Booking, Cont, Ngày, NOTE..." value="${esc(searchQuery)}">
                </div>
              </div>
            </div>

            <!-- Thanh Kiểm soát dữ liệu -->
            <div id="sjAuditBar" class="sj-audit-panel" hidden></div>

            <div class="paper sj-paper" id="sjPreview"></div>
          </section>
        </div>

        <!-- ==================== TRANG CON 2: BẢNG KÊ ĐÃ LƯU ==================== -->
        <div id="sjPageArchive" class="sj-subpage" hidden>
          <div id="sjArchiveDrawer" class="sj-page-card glass-regular"></div>
        </div>

        <!-- ==================== TRANG CON 3: BẢNG GIÁ TARIFF ==================== -->
        <div id="sjPageTariff" class="sj-subpage" hidden>
          <div id="sjTariffDrawer" class="sj-page-card glass-regular"></div>
        </div>

        <!-- Spotlight Modal (⌘K) -->
        <div id="sjSpotlightModal" class="lg-spotlight-backdrop" hidden>
          <div class="lg-spotlight glass-sheet-strong" role="dialog" aria-modal="true" aria-label="Spotlight Tìm kiếm và Thao tác nhanh">
            <div class="lg-spotlight-input-wrap glass-clear">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input id="sjSpotlightInput" type="search" placeholder="Tìm Booking, Cont, Shipment hoặc gõ lệnh nhanh..." autocomplete="off" aria-label="Tìm kiếm Spotlight">
              <kbd class="lg-kbd">ESC</kbd>
            </div>
            <div class="lg-spotlight-actions-bar" id="sjSpotlightActionsBar"></div>
            <div class="lg-spotlight-results" id="sjSpotlightResults" role="listbox" aria-label="Kết quả Spotlight"></div>
          </div>
        </div>
      </div>
    `;
  }

  function syncHeaderInputs() {
    if ($("#sjTitle")) $("#sjTitle").value = sjState.title || "";
    if ($("#sjSheetName")) $("#sjSheetName").value = sjState.sheetName || "";
    if ($("#sjVatOn")) $("#sjVatOn").checked = !!sjState.vatOn;
    if ($("#sjVatRate")) $("#sjVatRate").value = sjState.vatRate ?? 8;
    renderQuickMenuUi();
  }

  function renderQuickMenuUi() {
    const fac = getTariff(sjState.defaultFactory);
    const metaLbl = $("#sjQuickMetaLabel");
    if (metaLbl) {
      metaLbl.textContent = sjState.vatOn ? `VAT ${round3(sjState.vatRate)}%` : "Không VAT";
    }
    const facName = $("#sjMegaFactoryName");
    if (facName) facName.textContent = fac.local || fac.desc;
    const panel = $("#sjQuickMenu");
    if (panel) panel.hidden = !showQuickMenu;
    const trig = $("#sjToggleQuickMenu");
    if (trig) {
      trig.classList.toggle("on", showQuickMenu);
      trig.setAttribute("aria-expanded", showQuickMenu ? "true" : "false");
    }
  }

  function updateSubPageUi() {
    const pWork = $("#sjPageWork");
    const pArch = $("#sjPageArchive");
    const pTariff = $("#sjPageTariff");
    if (pWork) pWork.hidden = activeSubPage !== "work";
    if (pArch) pArch.hidden = activeSubPage !== "archive";
    if (pTariff) pTariff.hidden = activeSubPage !== "tariff";

    if (typeof document.querySelectorAll === "function") {
      document.querySelectorAll(".sj-subnav-link").forEach((btn) => {
        const isActive = btn.dataset.sjPage === activeSubPage;
        btn.classList.toggle("on", isActive);
        btn.classList.toggle("is-active", isActive);
      });
    }

    if (activeSubPage === "archive") renderArchiveDrawer();
    if (activeSubPage === "tariff") renderTariffDrawer();
    refreshAllLenses();
  }

  function updateStmtViewUi() {
    if (typeof document.querySelectorAll === "function") {
      document.querySelectorAll(".sj-view-btn").forEach((btn) => {
        const isActive = btn.dataset.stmtView === stmtViewMode;
        btn.classList.toggle("on", isActive);
        btn.classList.toggle("is-active", isActive);
      });
    }
    refreshAllLenses();
    renderSunjune();
  }

  function fmtSavedTime(iso) {
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return "";
      const p = (n) => String(n).padStart(2, "0");
      return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
    } catch {
      return "";
    }
  }

  function renderArchiveDrawer() {
    const cnt = $("#sjNavArchCount");
    if (cnt) cnt.textContent = String(sjArchives.length);
    const el = $("#sjArchiveDrawer");
    if (!el || activeSubPage !== "archive") return;

    const filtered = sjArchives.filter((a) => {
      if (archiveFilter === "manual") return !a.autoBackup;
      if (archiveFilter === "auto") return !!a.autoBackup;
      return true;
    });
    const manualCount = sjArchives.filter((a) => !a.autoBackup).length;
    const autoCount = sjArchives.length - manualCount;

    const listHtml = filtered.length
      ? `<div class="sj-arch-list">
          ${filtered
            .map(
              (a) => `<div class="sj-arch-item ${a.id === sjState.activeArchiveId ? "active" : ""}">
                <div class="sj-arch-meta">
                  <div class="sj-arch-title-row">
                    <strong>${esc(a.name)}</strong>
                    <span class="sj-arch-tag ${a.autoBackup ? "auto" : ""}">${a.autoBackup ? "Tự động sao lưu" : a.id === sjState.activeArchiveId ? "Đang mở" : "Đã lưu"}</span>
                  </div>
                  <small>Lưu lúc ${esc(fmtSavedTime(a.savedAt))} · ${a.tripCount || 0} chuyến (${a.bookingCount || 0} Booking) · Tổng sau thuế: <b>${fmt(a.grandTotal || 0)} đ</b></small>
                </div>
                <div class="sj-arch-acts">
                  <button type="button" class="btn btn-sm btn-primary" data-arch-open="${esc(a.id)}">Mở lại</button>
                  <button type="button" class="btn btn-sm btn-ghost" data-arch-dl="${esc(a.id)}">Tải .json</button>
                  <button type="button" class="sj-op-btn del" data-arch-del="${esc(a.id)}">Xoá</button>
                </div>
              </div>`
            )
            .join("")}
        </div>`
      : `<div class="sj-arch-empty">Chưa có bảng kê nào trong mục này. Quay lại <b>Làm bảng kê</b> và bấm <b>Lưu bảng kê</b> để lưu riêng từng kỳ thanh toán, hoặc bấm <b>Nạp lại từ Excel (.xlsx)</b> bên trên.</div>`;

    el.innerHTML = `
      <div class="sj-page-head">
        <div>
          <h2>Kho bảng kê đã lưu</h2>
          <p>Quản lý riêng từng kỳ thanh toán Sunjune. Hệ thống luôn tự tạo bản dự phòng trước khi bạn xoá bảng kê đang làm.</p>
        </div>
        <div class="sj-arch-tools">
          <button type="button" class="btn btn-sm btn-primary" id="sjSaveAsNewArch">+ Lưu bảng kê đang làm</button>
          <button type="button" class="btn btn-sm" id="sjImportXlsxBtn">Nạp từ Excel (.xlsx)</button>
          <button type="button" class="btn btn-sm btn-ghost" id="sjExportJsonBtn">Xuất backup (.json)</button>
          <button type="button" class="btn btn-sm btn-ghost" id="sjImportJsonBtn">Khôi phục (.json)</button>
        </div>
      </div>

      <div class="sj-filter-pills">
        <button type="button" class="sj-filter-pill ${archiveFilter === "all" ? "on" : ""}" data-arch-filter="all">Tất cả (${sjArchives.length})</button>
        <button type="button" class="sj-filter-pill ${archiveFilter === "manual" ? "on" : ""}" data-arch-filter="manual">Lưu thủ công (${manualCount})</button>
        <button type="button" class="sj-filter-pill ${archiveFilter === "auto" ? "on" : ""}" data-arch-filter="auto">Bản dự phòng tự động (${autoCount})</button>
      </div>
      ${listHtml}
    `;
  }

  function renderTariffDrawer() {
    const el = $("#sjTariffDrawer");
    if (!el || activeSubPage !== "tariff") return;
    const t = getTariff(sjState.defaultFactory);
    const q = norm(tariffSearchQuery);
    const list = q
      ? VN_TARIFF.filter((x) => norm(`${x.desc} ${x.local} ${x.key}`).includes(q))
      : VN_TARIFF;

    el.innerHTML = `
      <div class="sj-page-head">
        <div>
          <h2>Bảng giá Vietnam Domestic Tariff (2026)</h2>
          <p>Đang áp dụng mặc định: <b>${esc(t.desc)} (${esc(t.local)})</b> · 1 Truck = VND × ${FUEL_FACTOR} · Overnight = VND × ${FUEL_FACTOR} × 0.8</p>
        </div>
        <div class="sj-tariff-head-right">
          <button type="button" class="btn btn-sm btn-ghost" data-sj-page="work">← Quay lại Làm bảng kê</button>
        </div>
      </div>

      <div class="sj-tariff-legend">
        <span><b>Giờ chờ LCL ≤ 3.5T:</b> 100,000 đ/h</span>
        <span><b>LCL 5T – 13T:</b> 120,000 đ/h</span>
        <span><b>FCL Cont:</b> 200,000 đ/h</span>
        <span><b>Tenda:</b> 1,000,000 đ</span>
        <span><b>Gửi vỏ:</b> 1,800,000 đ/ngày</span>
      </div>

      <div class="sj-tariff-active-box">
        <div class="sj-tariff-box-head">
          <strong>Biểu giá đang áp dụng: ${esc(t.desc)}</strong>
          <select id="sjDefaultFactory" class="sj-tariff-select" aria-label="Đổi nhà máy mặc định">
            ${VN_TARIFF.map((x) => `<option value="${esc(x.key)}" ${x.key === sjState.defaultFactory ? "selected" : ""}>${esc(x.desc)} (${esc(x.local)})</option>`).join("")}
          </select>
        </div>
        <div class="sj-tariff-scroll">
          <table class="sj-tariff-mini">
            <thead>
              <tr><th>Hạng mục</th>${TRUCK_COLS.map((c) => `<th>${esc(c)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              <tr><td><b>VND gốc</b></td>${t.vnd.map((v) => `<td>${v ? fmt(v) : "—"}</td>`).join("")}</tr>
              <tr><td><b>1 Truck (×1.25)</b></td>${t.vnd.map((v) => `<td>${v ? fmt(round3(v * FUEL_FACTOR)) : "—"}</td>`).join("")}</tr>
              <tr><td><b>Overnight (×0.8)</b></td>${t.vnd.map((v) => `<td>${v ? fmt(round3(v * FUEL_FACTOR * 0.8)) : "—"}</td>`).join("")}</tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="sj-tariff-dir-head">
        <strong>Danh mục tất cả nhà máy (${list.length}/${VN_TARIFF.length})</strong>
        <input id="sjTariffSearch" type="search" class="sj-tariff-search" value="${esc(tariffSearchQuery)}" placeholder="Tìm nhanh nhà máy (VD: Sunjune, Dream, Lucky...)">
      </div>
      <div class="sj-tariff-scroll sj-tariff-dir-wrap">
        <table class="sj-tariff-mini sj-tariff-dir">
          <thead>
            <tr>
              <th>Nhà máy</th>
              ${TRUCK_COLS.map((c) => `<th>${esc(c)}</th>`).join("")}
              <th>Áp dụng</th>
            </tr>
          </thead>
          <tbody>
            ${list
              .map(
                (fac) => `<tr class="${fac.key === sjState.defaultFactory ? "is-active" : ""}">
                  <td><b>${esc(fac.local)}</b><small>${esc(fac.desc)}</small></td>
                  ${fac.vnd.map((v) => `<td>${v ? fmt(v) : "—"}</td>`).join("")}
                  <td class="c">
                    ${
                      fac.key === sjState.defaultFactory
                        ? `<span class="sj-active-tag">✓ Đang dùng</span>`
                        : `<button type="button" class="sj-op-btn ok" data-tariff-set="${esc(fac.key)}">Chọn</button>`
                    }
                  </td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function updateEntryModeUi() {
    const formWrap = $("#sjFormWrap");
    const feesCard = $("#sjFeesCard");
    const batchWrap = $("#sjBatchWrap");
    if (formWrap) formWrap.hidden = entryMode !== "form";
    if (feesCard) feesCard.hidden = entryMode !== "form";
    if (batchWrap) batchWrap.hidden = entryMode !== "batch";
    if (typeof document.querySelectorAll === "function") {
      document.querySelectorAll(".sj-mode-btn").forEach((b) => {
        const isActive = b.dataset.sjMode === entryMode;
        b.classList.toggle("on", isActive);
        b.classList.toggle("is-active", isActive);
      });
    }
    if (entryMode === "batch") renderBatchPreview();
    refreshAllLenses();
  }

  function updateComposerCollapseUi() {
    const body = $("#sjComposerBody");
    const btn = $("#sjToggleComposer");
    if (body) body.hidden = composerCollapsed;
    if (btn) {
      btn.textContent = composerCollapsed ? "Mở rộng ▾" : "Thu gọn ▴";
      btn.setAttribute("aria-expanded", composerCollapsed ? "false" : "true");
    }
  }

  function closeDateCal() {
    showDateCal = false;
    const pop = $("#sjDateCalPop");
    if (pop) pop.hidden = true;
    const btn = $("#sjDatePickerBtn");
    if (btn) {
      btn.classList.remove("on");
      btn.setAttribute("aria-expanded", "false");
    }
  }

  function renderDateCal() {
    const pop = $("#sjDateCalPop");
    const btn = $("#sjDatePickerBtn");
    if (!pop) return;
    pop.hidden = !showDateCal;
    if (btn) {
      btn.classList.toggle("on", showDateCal);
      btn.setAttribute("aria-expanded", showDateCal ? "true" : "false");
    }
    if (!showDateCal) return;

    const pad = (n) => String(n).padStart(2, "0");
    const todayStr = todayIso();
    const curLabel = normalizeDateLabel(draft?.date || "");
    const selectedIso = parseDateInfo(curLabel) ? shortDateToIso(curLabel) : "";

    const tripDates = new Set();
    sjState.trips.forEach((t) => {
      const lbl = normalizeDateLabel(t.date);
      if (lbl) tripDates.add(lbl);
    });

    const firstDow = (new Date(calViewYear, calViewMonth, 1).getDay() + 6) % 7; // T2 = 0 .. CN = 6
    const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
    const totalCells = Math.ceil((firstDow + daysInMonth) / 7) * 7;

    const cellsHtml = [];
    for (let i = 0; i < totalCells; i++) {
      const d = new Date(calViewYear, calViewMonth, 1 - firstDow + i);
      const y = d.getFullYear();
      const m = d.getMonth();
      const day = d.getDate();
      const iso = `${y}-${pad(m + 1)}-${pad(day)}`;
      const shortLbl = `${pad(day)}.${MONTHS_EN[m]}`;
      const cls = [
        "sj-cal-day",
        m !== calViewMonth ? "is-out" : "",
        iso === todayStr ? "is-today" : "",
        iso === selectedIso ? "is-sel" : "",
        tripDates.has(shortLbl) ? "has-trip" : "",
      ]
        .filter(Boolean)
        .join(" ");
      cellsHtml.push(`<button type="button" class="${cls}" data-cal-iso="${iso}">${day}</button>`);
    }

    pop.innerHTML = `
      <div class="sj-cal-head">
        <button type="button" class="sj-cal-nav" data-cal-nav="-1" title="Tháng trước">◀</button>
        <strong class="sj-cal-month">Tháng ${calViewMonth + 1}, ${calViewYear}</strong>
        <button type="button" class="sj-cal-nav" data-cal-nav="1" title="Tháng sau">▶</button>
        <button type="button" class="sj-cal-close" data-cal-close="1" title="Đóng lịch" aria-label="Đóng lịch">×</button>
      </div>
      <div class="sj-cal-dow">
        <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
      </div>
      <div class="sj-cal-grid">${cellsHtml.join("")}</div>
      <div class="sj-cal-foot">
        <button type="button" class="sj-cal-foot-btn" data-cal-today="1">Hôm nay</button>
        <button type="button" class="sj-cal-foot-btn" data-cal-close="1">Đóng</button>
      </div>
    `;
  }

  function openDateCal() {
    const curLabel = normalizeDateLabel(draft?.date || "");
    const baseIso = parseDateInfo(curLabel) ? shortDateToIso(curLabel) : todayIso();
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(baseIso);
    if (m) {
      calViewYear = +m[1];
      calViewMonth = +m[2] - 1;
    }
    showDateCal = true;
    renderDateCal();
  }

  function updateDateBarUi() {
    const curLabel = normalizeDateLabel(draft?.date || "") || "";
    if (showDateCal) renderDateCal();
    const statusEl = $("#sjDateBarStatus");
    if (statusEl) {
      if (!curLabel) {
        statusEl.textContent = "Chưa chọn ngày";
        statusEl.className = "sj-date-bar-status warn";
      } else if (!parseDateInfo(curLabel)) {
        statusEl.textContent = "Ngày chưa chuẩn";
        statusEl.className = "sj-date-bar-status warn";
      } else {
        const countOnDate = sjState.trips.filter((t) => normalizeDateLabel(t.date) === curLabel).length;
        statusEl.textContent = countOnDate > 0 ? `${countOnDate} chuyến` : `Ngày mới`;
        statusEl.className = "sj-date-bar-status ok";
      }
    }

    const chipsEl = $("#sjDateChips");
    if (chipsEl) {
      const sorted = sortTripsChronologically(sjState.trips);
      const uniqueDates = [];
      const seen = new Set();
      sorted.forEach((t) => {
        const lbl = normalizeDateLabel(t.date);
        if (lbl && !seen.has(lbl)) {
          seen.add(lbl);
          uniqueDates.push(lbl);
        }
      });
      if (uniqueDates.length) {
        chipsEl.innerHTML = uniqueDates
          .map(
            (d) => `<button type="button" class="sj-date-chip ${d === curLabel ? "on" : ""}" data-sj-pick-date="${esc(d)}">${esc(d)}</button>`
          )
          .join("");
      } else {
        chipsEl.innerHTML = "";
      }
    }

    const saveBtn = $("#sjSaveTripBtn");
    if (saveBtn) {
      const dateSuffix = curLabel ? ` ${curLabel}` : "";
      saveBtn.innerHTML = editingTripId
        ? `Lưu thay đổi${dateSuffix ? ` (${esc(curLabel)})` : ""} <kbd class="sj-kbd-hint">⌘↵</kbd>`
        : `+ Thêm vào${dateSuffix ? ` ${esc(curLabel)}` : ""} <kbd class="sj-kbd-hint">⌘↵</kbd>`;
    }
  }

  function renderBatchPreview() {
    const area = $("#sjBatchPreviewArea");
    if (!area) return;
    if (!batchState.rows.length) {
      area.innerHTML = `<div class="sj-batch-empty">Chưa có dòng dữ liệu nào. Dán từ Excel vào ô phía trên hoặc bấm <b>+ Thêm dòng trống</b> để nhập nhiều chuyến khác loại xe cùng lúc.</div>`;
      return;
    }

    const valRes = validateBatchRows(batchState.rows, sjState.trips);
    const statusBar = `
      <div class="sj-batch-summary">
        <div class="sj-batch-badges">
          <span class="sj-b-pill ok">✓ ${valRes.tripCount} chuyến (${batchState.rows.length} dòng) · Dự kiến: <b>${fmt(valRes.previewTotal)} đ</b></span>
          ${valRes.warnings.length ? `<span class="sj-b-pill warn">⚠ ${valRes.warnings.length} cảnh báo trùng lặp</span>` : ""}
          ${valRes.errors.length ? `<span class="sj-b-pill err">✕ ${valRes.errors.length} dòng lỗi cần sửa</span>` : ""}
        </div>
        <button type="button" class="btn btn-primary" id="sjBatchCommitBtn" ${valRes.tripCount === 0 ? "disabled" : ""}>
          + Thêm ${valRes.tripCount} chuyến vào bảng kê
        </button>
      </div>
    `;

    const rowsHtml = batchState.rows
      .map((r, idx) => {
        const fl = valRes.rowFlags[idx] || {};
        const trCls = fl.error ? "is-err" : fl.warn ? "is-warn" : r.combineWithPrev ? "is-comb" : "";
        const statusTxt = fl.error
          ? `<span class="sj-cell-err" title="${esc(fl.error)}">${esc(fl.error)}</span>`
          : fl.warn
          ? `<span class="sj-cell-warn" title="${esc(fl.warn)}">${esc(fl.warn)}</span>`
          : r.combineWithPrev
          ? `<span class="sj-cell-comb">↳ Gộp dòng trên</span>`
          : `<span class="sj-cell-ok">OK</span>`;
        return `
          <tr class="${trCls}" data-br-idx="${idx}">
            <td class="c">${idx + 1}</td>
            <td><input type="text" class="sj-b-inp w-date" data-br-field="date" value="${esc(r.date)}"></td>
            <td class="c"><input type="checkbox" data-br-field="combineWithPrev" ${r.combineWithPrev ? "checked" : ""} ${idx === 0 ? "disabled" : ""} title="Gộp Combine vào chuyến dòng ngay trên"></td>
            <td><input type="text" class="sj-b-inp w-ref" data-br-field="ref" value="${esc(r.ref)}" placeholder="SE..."></td>
            <td><input type="text" class="sj-b-inp w-ship" data-br-field="shipment" value="${esc(r.shipment)}" placeholder="S02..."></td>
            <td><input type="text" class="sj-b-inp w-bk" data-br-field="booking" value="${esc(r.booking)}" placeholder="Booking"></td>
            <td><input type="text" class="sj-b-inp w-cont" data-br-field="contNo" value="${esc(r.contNo)}" placeholder="Cont No."></td>
            <td>
              <select class="sj-b-sel" data-br-field="truckCode" ${r.combineWithPrev ? "disabled" : ""}>
                ${buildVehicleOptionsHtml(r.truckCode)}
              </select>
            </td>
            <td><input type="text" class="sj-b-inp w-vol" data-br-field="volume" value="${esc(r.volume)}" placeholder="Vol"></td>
            <td><input type="text" class="sj-b-inp w-time" data-br-field="inTime" value="${esc(r.inTime)}" placeholder="08:00" ${r.combineWithPrev ? "disabled" : ""}></td>
            <td><input type="text" class="sj-b-inp w-time" data-br-field="outTime" value="${esc(r.outTime)}" placeholder="11:00" ${r.combineWithPrev ? "disabled" : ""}></td>
            <td class="c"><input type="checkbox" data-br-field="tendaOn" ${r.tendaOn ? "checked" : ""} ${r.combineWithPrev ? "disabled" : ""}></td>
            <td><input type="number" class="sj-b-inp w-toll" data-br-field="tollFee" value="${esc(r.tollFee || 0)}" step="1000" min="0" ${r.combineWithPrev ? "disabled" : ""}></td>
            <td class="sj-b-status">${statusTxt}</td>
            <td class="c"><button type="button" class="sj-op-btn del" data-br-del="${idx}" title="Xoá dòng">×</button></td>
          </tr>
        `;
      })
      .join("");

    area.innerHTML = `
      ${statusBar}
      <div class="sj-batch-table-wrap">
        <table class="sj-batch-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Ngày</th>
              <th title="Gộp Combine với dòng ngay trên">Gộp</th>
              <th>Booking Ref</th>
              <th>Shipment</th>
              <th>Số Booking</th>
              <th>Số Cont</th>
              <th>Type of Truck</th>
              <th>Volume</th>
              <th>In</th>
              <th>Out</th>
              <th>Tenda</th>
              <th>Cao tốc</th>
              <th>Kiểm soát</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  function syncDraftToForm() {
    if (!draft) return;
    const setVal = (sel, v) => {
      const el = $(sel);
      if (el && document.activeElement !== el) el.value = v;
    };
    const setChk = (sel, v) => {
      const el = $(sel);
      if (el) el.checked = !!v;
    };
    setVal("#sjDate", draft.date || "");
    setVal("#sjTruckCode", draft.truckCode || "8T");
    setVal("#sjBookingRefs", draft.bookingRefsText || "");
    setVal("#sjShipments", draft.shipmentsText || "");
    setVal("#sjBookings", draft.bookingsText || "");
    setVal("#sjConts", draft.contsText || "");
    setVal("#sjVolumes", draft.volumesText || "");
    setVal("#sjInTimes", draft.inTimesText || "");
    setVal("#sjOutTimes", draft.outTimesText || "");
    setChk("#sjNextDay", draft.nextDay);
    setChk("#sjDeductLunch", draft.deductLunch);

    setVal("#sjExtraTrucks", draft.extraTrucks ?? 0);
    setVal("#sjCancelCount", String(draft.cancelCount ?? 0));
    setVal("#sjWaitHours", draft.waitHours ?? 0);
    setVal("#sjOvernightCount", draft.overnightCount ?? 0);
    setVal("#sjShellFrom", formatIsoToDdMm(draft.shellFrom));
    setVal("#sjShellTo", formatIsoToDdMm(draft.shellTo));
    setChk("#sjTendaOn", draft.tendaOn);
    const tollDisplay = draft.tollFeeRaw !== undefined && draft.tollFeeRaw !== "" ? draft.tollFeeRaw : (draft.tollFee ? formatKAmount(draft.tollFee) : "");
    setVal("#sjTollFee", tollDisplay);
    const otherDisplay =
      draft.otherFeeRaw !== undefined && draft.otherFeeRaw !== ""
        ? draft.otherFeeRaw
        : draft.otherFeeLabel && draft.otherFee > 0
        ? `${draft.otherFeeLabel} ${formatKAmount(draft.otherFee) || draft.otherFee}`
        : "";
    setVal("#sjOtherFee", otherDisplay);
    setVal("#sjNote", draft.note || "");

    const modeTitle = $("#sjFormModeTitle");
    const modeBadge = $("#sjModeBadge");
    if (editingTripId) {
      if (modeTitle) modeTitle.textContent = "Sửa chuyến";
      if (modeBadge) {
        modeBadge.textContent = "Đang sửa";
        modeBadge.className = "sj-pill edit";
      }
    } else {
      if (modeTitle) modeTitle.textContent = "Nhập chuyến";
      if (modeBadge) {
        modeBadge.textContent = "Mới";
        modeBadge.className = "sj-pill";
      }
    }
    updateDateBarUi();
    updateDraftAmountsUi();
  }

  function applyAutoFromTime(forceAll = false) {
    if (!draft) return;
    const expanded = expandDraftRows(draft);
    if (!expanded.splitCosts) {
      const firstRow = expanded.rows[0];
      const timing = computeTimingForPair(firstRow.inTime, firstRow.outTime, firstRow.veh.code, draft.deductLunch, draft.nextDay);
      if (timing.hasTime) {
        if (forceAll || !manualLocks.extraTrucks) draft.extraTrucks = timing.extraTrucks;
        if (forceAll || !manualLocks.waitHours) draft.waitHours = timing.waitHours;
        if (forceAll || !manualLocks.overnightCount) draft.overnightCount = timing.overnightCount;
      } else if (forceAll) {
        draft.extraTrucks = 0;
        draft.waitHours = 0;
        draft.overnightCount = 0;
      }
    }
    if (forceAll || !manualLocks.note) {
      draft.note = buildAutoNote(draft);
    }
    syncDraftToForm();
  }

  function updateDraftAmountsUi() {
    if (!draft) return;
    const detail = calcTripDetails(draft);
    const { expanded, veh, truckUnit, overnightUnit, lineCalcs, tripTotal } = detail;

    const hintEl = $("#sjDetectHint");
    if (hintEl) {
      if (expanded.rowCount > 1 && !expanded.splitCosts) {
        hintEl.textContent = `Combine ${expanded.rowCount} Booking · Tính phí 1 lần`;
      } else if (expanded.splitCosts) {
        const reasons = [];
        if (expanded.isSplitByTruck) reasons.push("nhiều loại xe");
        if (expanded.isSplitByMixedFclVol) reasons.push("nhiều cỡ Cont");
        if (expanded.isSplitByCont) reasons.push("nhiều Cont");
        if (!reasons.length) reasons.push("nhiều cặp giờ");
        const vehList = expanded.rows.map((r) => (r.veh.isFcl ? r.volume || r.veh.defaultVol : r.veh.truckCell)).join(", ");
        hintEl.textContent = `Tách thành ${expanded.rowCount} chuyến riêng (${reasons.join(" + ")}: ${vehList})`;
      } else {
        hintEl.textContent = "";
      }
    }

    const explainEl = $("#sjCalcExplain");
    if (explainEl) {
      const firstTiming = lineCalcs[0].timing;
      const parts = [
        `${veh.isFcl ? veh.defaultVol || "FCL" : veh.truckCell}: <b>${fmt(truckUnit)} đ/truck</b>`,
        `Chờ: <b>${fmt(veh.waitRate)} đ/h</b>`,
        `Overnight: <b>${fmt(overnightUnit)} đ/đêm</b>`,
      ];
      if (!expanded.splitCosts && firstTiming.hasTime) {
        parts.push(
          `Đóng hàng: <b>${fmtHmShort(firstTiming.rawMins)}</b>${
            firstTiming.lunchMins ? ` (trừ trưa -${firstTiming.lunchMins}')` : ""
          } · Free ${firstTiming.freeMins / 60}h`
        );
      }
      explainEl.innerHTML = parts.join(" · ");
    }

    const sumTruck = round3(lineCalcs.reduce((s, c) => s + c.extraTrucks * (c.truckUnit ?? truckUnit), 0));
    const sumCancel = round3(lineCalcs.reduce((s, c) => s + c.cancelCount * (c.truckUnit ?? truckUnit), 0));
    const sumWait = round3(lineCalcs.reduce((s, c) => s + c.waitFee, 0));
    const sumOvn = round3(lineCalcs.reduce((s, c) => s + c.overnightFee, 0));
    const sumShell = round3(lineCalcs.reduce((s, c) => s + c.shellFee, 0));
    const sumTenda = round3(lineCalcs.reduce((s, c) => s + c.tendaFee, 0));
    const sumToll = round3(lineCalcs.reduce((s, c) => s + c.tollFee, 0));
    const sumOther = round3(lineCalcs.reduce((s, c) => s + (c.otherFee || 0), 0));

    if ($("#sjExtraTruckAmt")) $("#sjExtraTruckAmt").textContent = `${fmt(sumTruck)} đ`;
    if ($("#sjCancelAmt")) $("#sjCancelAmt").textContent = `${fmt(sumCancel)} đ`;
    if ($("#sjWaitAmt")) $("#sjWaitAmt").textContent = `${fmt(sumWait)} đ`;
    if ($("#sjOvernightAmt")) $("#sjOvernightAmt").textContent = `${fmt(sumOvn)} đ`;
    if ($("#sjShellAmt")) {
      const days = lineCalcs[0].shellDays || 0;
      $("#sjShellAmt").textContent = `${days} ngày · ${fmt(sumShell)} đ`;
    }
    if ($("#sjTendaAmt")) $("#sjTendaAmt").textContent = `${fmt(sumTenda)} đ`;
    if ($("#sjTollAmt")) $("#sjTollAmt").textContent = `${fmt(sumToll)} đ`;
    const otherAmtEl = $("#sjOtherFeeAmt");
    if (otherAmtEl) {
      const rawTxt = String(draft.otherFeeRaw || "").trim();
      if (sumOther > 0 && draft.otherFeeLabel) {
        otherAmtEl.textContent = `${draft.otherFeeLabel} · ${fmt(sumOther)} đ`;
        otherAmtEl.className = "sj-fee-amt ok";
      } else if (rawTxt) {
        otherAmtEl.textContent = "Cần đủ tên phí + số tiền";
        otherAmtEl.className = "sj-fee-amt warn";
      } else {
        otherAmtEl.textContent = "0 đ";
        otherAmtEl.className = "sj-fee-amt";
      }
    }
    if ($("#sjDraftTotal")) $("#sjDraftTotal").textContent = `${fmt(tripTotal)} đ`;
    if (typeof document !== "undefined" && typeof document.querySelector === "function") {
      const activeMap = {
        tenda: sumTenda > 0,
        extra: sumTruck > 0,
        cancel: sumCancel > 0,
        wait: sumWait > 0,
        overnight: sumOvn > 0,
        shell: sumShell > 0,
        toll: sumToll > 0,
        other: sumOther > 0,
      };
      Object.keys(activeMap).forEach((k) => {
        const rowEl = document.querySelector(`[data-fee-row="${k}"]`);
        rowEl?.classList?.toggle("is-active", !!activeMap[k]);
      });
    }
    renderTimelineBar();
  }

  function filteredTrips() {
    if (!searchQuery.trim()) return sjState.trips;
    const q = norm(searchQuery);
    return sjState.trips.filter((t) =>
      [t.date, t.bookingRefsText, t.shipmentsText, t.bookingsText, t.contsText, t.truckCode, t.volumesText, t.note, t.otherFeeLabel, t.misaInvoice]
        .map(norm)
        .join(" ")
        .includes(q)
    );
  }

  function openTripForEdit(tripId) {
    const found = sjState.trips.find((t) => t.id === tripId);
    if (!found) return;
    editingTripId = found.id;
    draft = JSON.parse(JSON.stringify(found));
    if (!draft.tollFeeRaw && draft.tollFee > 0) draft.tollFeeRaw = formatKAmount(draft.tollFee);
    if (!draft.otherFeeRaw && draft.otherFee > 0 && draft.otherFeeLabel) {
      draft.otherFeeRaw = `${draft.otherFeeLabel} ${formatKAmount(draft.otherFee) || draft.otherFee}`;
    }
    const autoExpected = buildAutoNote(draft).trim();
    const savedNote = (draft.note || "").trim();
    manualLocks = {
      extraTrucks: true,
      waitHours: true,
      overnightCount: true,
      note: Boolean(savedNote && savedNote !== autoExpected),
    };
    composerCollapsed = false;
    activeSubPage = "work";
    entryMode = "form";
    showQuickMenu = false;
    updateSubPageUi();
    renderQuickMenuUi();
    updateComposerCollapseUi();
    updateEntryModeUi();
    syncDraftToForm();
    $("#sjPageWork")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function jumpToTripRow(tripId) {
    if (!tripId) return;
    activeSubPage = "work";
    showQuickMenu = false;
    updateSubPageUi();
    renderQuickMenuUi();
    if (searchQuery.trim() && !filteredTrips().some((t) => t.id === tripId)) {
      searchQuery = "";
      if ($("#sjSearch")) $("#sjSearch").value = "";
    }
    highlightTripId = tripId;
    renderSunjune();
    const rowEl = $("#sjPreview")?.querySelector(`tr[data-trip-id="${tripId}"]`);
    if (rowEl && typeof rowEl.scrollIntoView === "function") {
      rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(() => {
      if (highlightTripId === tripId) {
        highlightTripId = null;
        const stillEl = $("#sjPreview")?.querySelector(`tr[data-trip-id="${tripId}"]`);
        stillEl?.classList?.remove("sj-row-highlight");
      }
    }, 3200);
  }

  function renderAuditBar(auditObj) {
    const el = $("#sjAuditBar");
    if (!el) return;
    if (!sjState.trips.length) {
      el.hidden = true;
      return;
    }
    const audit = auditObj || auditStatementTrips(sjState.trips);
    el.hidden = false;

    if (audit.ok) {
      el.className = "sj-audit-panel ok";
      el.innerHTML = `
        <div class="sj-audit-head" id="sjAuditToggle" role="button" tabindex="0" aria-expanded="${auditExpanded ? "true" : "false"}">
          <div class="sj-audit-head-left">
            <span class="sj-audit-dot ok">✓</span>
            <span>Kiểm soát: <b>Đạt chuẩn</b></span>
          </div>
          <button type="button" class="sj-audit-toggle-btn">${auditExpanded ? "Thu gọn ▴" : "Tiêu chí ▾"}</button>
        </div>
        ${
          auditExpanded
            ? `<div class="sj-audit-body ok">
                <div class="sj-audit-checks">
                  <span>✓ Ngày hợp lệ</span>
                  <span>✓ Không trùng Cont</span>
                  <span>✓ Không trùng Booking</span>
                  <span>✓ Đủ giờ In/Out</span>
                  <span>✓ Tổng trả > 0</span>
                </div>
              </div>`
            : ""
        }
      `;
      return;
    }

    // Tổng hợp nhanh số lượng từng nhóm cần rà
    const countByBadge = new Map();
    audit.issues.forEach((it) => countByBadge.set(it.badge, (countByBadge.get(it.badge) || 0) + 1));
    const summaryTags = Array.from(countByBadge.entries())
      .map(([badge, cnt]) => `<span class="sj-audit-mini-tag">${cnt} ${esc(badge)}</span>`)
      .join("");

    el.className = `sj-audit-panel warn ${auditExpanded ? "open" : ""}`;
    el.innerHTML = `
      <div class="sj-audit-head" id="sjAuditToggle" role="button" tabindex="0" aria-expanded="${auditExpanded ? "true" : "false"}">
        <div class="sj-audit-head-left">
          <span class="sj-audit-dot warn">!</span>
          <span>Kiểm soát: <b>Cần rà ${audit.issues.length} mục</b></span>
          <div class="sj-audit-tags">${summaryTags}</div>
        </div>
        <button type="button" class="sj-audit-toggle-btn">${auditExpanded ? "Thu gọn ▴" : "Xem chi tiết ▾"}</button>
      </div>
      ${
        auditExpanded
          ? `<div class="sj-audit-body">
              <div class="sj-audit-list">
                ${audit.issues
                  .map(
                    (it) => `<div class="sj-audit-item">
                      <span class="sj-audit-badge type-${esc(it.type)}">${esc(it.badge)}</span>
                      <span class="sj-audit-date">${esc(it.date)}</span>
                      <code class="sj-audit-code">${esc(it.code)}</code>
                      <span class="sj-audit-msg">${esc(it.message)}</span>
                      <div class="sj-audit-acts">
                        ${it.tripId ? `<button type="button" class="sj-op-btn" data-audit-jump="${esc(it.tripId)}">Đi tới</button>` : ""}
                        ${it.tripId ? `<button type="button" class="sj-op-btn ok" data-audit-edit="${esc(it.tripId)}">Sửa</button>` : ""}
                      </div>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    `;
  }

  function buildModernStatementHtml(tripsList, audit) {
    if (!tripsList.length) {
      return `
        <div class="lg-empty-state">
          <div class="lg-empty-icon">📋</div>
          <h3>Chưa có chuyến phát sinh nào</h3>
          <p>Nhập chuyến ở biểu mẫu phía trên rồi bấm <b>Thêm</b> (hoặc <code>⌘↵</code>), hoặc chuyển sang tab <b>Dán Excel</b> để dán nhiều dòng cùng lúc.</p>
          <div class="lg-empty-acts">
            <button type="button" class="btn btn-sm" data-sj-empty-batch="1">Chuyển sang Dán Excel</button>
            <button type="button" class="btn btn-sm btn-ghost" data-sj-empty-sample="1">Tải dữ liệu mẫu</button>
          </div>
        </div>
      `;
    }

    const sum = calcStatementSummary(tripsList);
    const groups = groupTripsByDate(sum.detailed);
    const flaggedSet = audit?.flaggedTripIds || new Set();
    const issueMap = new Map();
    (audit?.issues || []).forEach((it) => {
      if (it.tripId && !issueMap.has(it.tripId)) issueMap.set(it.tripId, it);
    });

    const groupsHtml = groups
      .map((g) => {
        let dayTotal = 0;
        const wd = getWeekdayVi(g.dateLabel);
        const rowsHtml = g.items
          .map(({ trip: t, detail: calc }) => {
            dayTotal += calc.tripTotal;
            const exp = calc.expanded;
            const first = exp.rows[0] || {};
            const isFlagged = flaggedSet.has(t.id);
            const isHl = highlightTripId === t.id;
            const issue = issueMap.get(t.id);

            const bookingsSummary = exp.rows
              .map((r) => r.booking || r.ref || r.shipment || "—")
              .filter((v, i, arr) => arr.indexOf(v) === i)
              .join(" · ");
            const refsMeta = [
              exp.rows.map((r) => r.ref).filter(Boolean).join(" "),
              exp.rows.map((r) => r.contNo).filter(Boolean).join(" "),
              exp.rows.map((r) => r.shipment).filter(Boolean).join(" "),
            ]
              .filter(Boolean)
              .join(" · ");

            const trucksSummary = exp.rows
              .map((r) => r.veh?.code || "8T")
              .filter((v, i, arr) => arr.indexOf(v) === i)
              .join(" / ");
            const volSummary = exp.rows.map((r) => r.volume).filter(Boolean).join(" / ");

            const inOutMain =
              first.inTime || first.outTime ? `${first.inTime || "--:--"} → ${first.outTime || "--:--"}` : "—";
            const durText = calc.lineCalcs[0]?.timing?.loadingTime || "";

            const chips = [];
            const sumTenda = calc.lineCalcs.reduce((s, lc) => s + (lc.tendaFee || 0), 0);
            if (sumTenda > 0) chips.push(`<span class="sj-chip tenda">Tenda ${fmtShortVnd(sumTenda)}</span>`);
            const sumExtra = calc.lineCalcs.reduce((s, lc) => s + (lc.extraTrucks || 0), 0);
            if (sumExtra > 0) chips.push(`<span class="sj-chip extra">+${sumExtra} Truck</span>`);
            const sumCancel = calc.lineCalcs.reduce((s, lc) => s + (lc.cancelCount || 0), 0);
            if (sumCancel > 0) chips.push(`<span class="sj-chip cancel">Huỷ ${sumCancel}T</span>`);
            const sumWait = calc.lineCalcs.reduce((s, lc) => s + (lc.waitHours || 0), 0);
            if (sumWait > 0) chips.push(`<span class="sj-chip wait">${sumWait}h chờ</span>`);
            const sumOver = calc.lineCalcs.reduce((s, lc) => s + (lc.overnightCount || 0), 0);
            if (sumOver > 0) chips.push(`<span class="sj-chip over">${sumOver} ON</span>`);
            if (t.shellDays > 0) chips.push(`<span class="sj-chip shell">Gửi vỏ ${t.shellDays}n</span>`);
            if (t.tollFee > 0) chips.push(`<span class="sj-chip toll">Cao tốc ${fmtShortVnd(t.tollFee)}</span>`);
            if (t.otherFee > 0 && t.otherFeeLabel) {
              chips.push(`<span class="sj-chip other">${esc(t.otherFeeLabel)} ${fmtShortVnd(t.otherFee)}</span>`);
            }
            const noteLine = calc.lineCalcs.map((lc) => lc.note).filter(Boolean).join(" | ");

            const actionCell =
              inlineDateEditTripId === t.id
                ? `<div class="sj-inline-date-box">
                    <input type="text" class="sj-inline-date-inp" data-sj-date-inp="${esc(t.id)}" value="${esc(normalizeDateLabel(t.date) || t.date || "")}" placeholder="13.NOV">
                    <button type="button" class="sj-op-btn ok" data-sj-date-save="${esc(t.id)}">Lưu</button>
                    <button type="button" class="sj-op-btn" data-sj-date-cancel="1">Huỷ</button>
                  </div>`
                : `<div class="sj-ops-row">
                    <button type="button" class="sj-op-btn ok" data-sj-edit="${esc(t.id)}">Sửa</button>
                    <button type="button" class="sj-op-btn" data-sj-move-date="${esc(t.id)}" title="Đổi ngày">Ngày</button>
                    <button type="button" class="sj-op-btn" data-sj-dup="${esc(t.id)}" title="Nhân bản">Nhân</button>
                    <button type="button" class="sj-op-btn danger" data-sj-del="${esc(t.id)}" title="Xoá">Xoá</button>
                  </div>`;

            return `
              <tr class="lg-mod-row ${isFlagged ? "is-flagged" : ""} ${isHl ? "is-highlight" : ""}" data-trip-id="${esc(t.id)}">
                <td class="lg-mod-bk">
                  <div class="lg-mod-bk-main">
                    <strong>${esc(bookingsSummary)}</strong>
                    ${exp.rowCount > 1 ? `<span class="sj-combine-badge">Combine ×${exp.rowCount}</span>` : ""}
                    ${isFlagged && issue ? `<span class="sj-chip warn-flag" title="${esc(issue.message)}">! ${esc(issue.badge)}</span>` : ""}
                  </div>
                  ${refsMeta ? `<div class="lg-mod-bk-sub">${esc(refsMeta)}</div>` : ""}
                </td>
                <td class="lg-mod-veh">
                  <span class="lg-veh-pill">${esc(trucksSummary)}</span>
                  ${volSummary ? `<div class="lg-mod-vol">${esc(volSummary)}</div>` : ""}
                </td>
                <td class="lg-mod-time">
                  <div class="lg-mod-clock">${esc(inOutMain)}</div>
                  ${durText ? `<div class="lg-mod-dur">${esc(durText)}${t.deductLunch !== false ? " · -trưa" : ""}</div>` : ""}
                </td>
                <td class="lg-mod-fees">
                  <div class="lg-chip-row">${chips.join("") || '<span class="lg-muted">Không phát sinh</span>'}</div>
                  ${noteLine ? `<div class="lg-mod-note">${esc(noteLine)}</div>` : ""}
                </td>
                <td class="lg-mod-amt">
                  <strong>${fmt(calc.tripTotal)} đ</strong>
                </td>
                <td class="lg-mod-ops">${actionCell}</td>
              </tr>
            `;
          })
          .join("");

        return `
          <div class="lg-day-group">
            <div class="lg-day-head">
              <div class="lg-day-title">
                ${wd ? `<span class="lg-wd-pill">${esc(wd)}</span>` : ""}
                <strong>${esc(g.dateLabel || "Chưa có ngày")}</strong>
                <span class="lg-day-cnt">${g.items.length} chuyến</span>
              </div>
              <div class="lg-day-sum">Cộng ngày: <strong>${fmt(dayTotal)} đ</strong></div>
            </div>
            <div class="lg-modern-table-wrap">
              <table class="lg-modern-table">
                <thead>
                  <tr>
                    <th>Booking / Ref</th>
                    <th>Xe &amp; Vol</th>
                    <th>In → Out</th>
                    <th>Phát sinh &amp; NOTE</th>
                    <th class="num">Thành tiền</th>
                    <th class="act">Thao tác</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="lg-modern-wrap">
        ${groupsHtml}
        <div class="lg-modern-footer">
          <div class="lg-modern-totals">
            <div class="lg-mf-item"><span>Trước thuế</span><strong>${fmt(sum.subtotal)} đ</strong></div>
            <div class="lg-mf-item"><span>${sjState.vatOn ? `VAT ${round3(sum.vatRate)}%` : "Không VAT"}</span><strong>${fmt(sum.vatTax)} đ</strong></div>
            <div class="lg-mf-item grand"><span>Tổng sau thuế</span><strong>${fmt(sum.grandTotal)} đ</strong></div>
          </div>
          <div class="lg-goo-wrap">
            <button type="button" class="btn btn-primary lg-btn lg-btn-primary lg-goo-cta" id="sjExcelBtnInline">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>Xuất Excel</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSpotlight() {
    const modal = $("#sjSpotlightModal");
    if (!modal) return;
    modal.hidden = !showSpotlight;
    if (!showSpotlight) return;

    const actionsEl = $("#sjSpotlightActionsBar");
    const resultsEl = $("#sjSpotlightResults");
    const q = norm($("#sjSpotlightInput")?.value || "");

    const commands = [
      { id: "excel", label: "Xuất Excel (.xlsx)", hint: autoExportFileName(sjState.trips) + ".xlsx" },
      { id: "print", label: "In / Xuất PDF", hint: "Khổ ngang A4" },
      { id: "save", label: "Lưu kỳ hiện tại", hint: `${sjArchives.length} bản đã lưu` },
      { id: "view", label: stmtViewMode === "modern" ? "Chuyển sang Bảng chuẩn Excel 18 cột" : "Chuyển sang Xem gọn", hint: "Đổi chế độ xem" },
      { id: "batch", label: entryMode === "batch" ? "Quay lại Form Nhập lẻ" : "Mở chế độ Dán Excel", hint: "Nhập hàng loạt" },
      { id: "tariff", label: "Mở Bảng giá Tariff", hint: getTariff(sjState.defaultFactory).local },
    ];

    if (actionsEl) {
      actionsEl.innerHTML = commands
        .slice(0, 4)
        .map((c) => `<button type="button" class="lg-spot-chip" data-spotlight-cmd="${esc(c.id)}">${esc(c.label)}</button>`)
        .join("");
    }

    if (!resultsEl) return;
    const matchedCmds = q ? commands.filter((c) => norm(c.label + " " + c.hint).includes(q)) : commands.slice(0, 3);
    const matchedTrips = sjState.trips
      .filter((t) => {
        if (!q) return true;
        const hay = norm(`${t.date} ${t.bookingRefsText} ${t.bookingsText} ${t.shipmentsText} ${t.contsText} ${t.truckCode} ${t.note}`);
        return hay.includes(q);
      })
      .slice(0, 12);

    const cmdHtml = matchedCmds
      .map(
        (c) => `
        <button type="button" class="lg-spot-row" data-spotlight-cmd="${esc(c.id)}" role="option">
          <span class="lg-spot-badge">Lệnh</span>
          <strong>${esc(c.label)}</strong>
          <small>${esc(c.hint)}</small>
        </button>`
      )
      .join("");

    const tripHtml = matchedTrips
      .map((t) => {
        const calc = calcTripDetails(t);
        const title = t.bookingsText || t.bookingRefsText || t.contsText || t.shipmentsText || "(Chuyến)";
        return `
          <button type="button" class="lg-spot-row" data-spotlight-trip="${esc(t.id)}" role="option">
            <span class="lg-spot-date">${esc(normalizeDateLabel(t.date) || "—")}</span>
            <strong>${esc(title)}</strong>
            <small>${esc(t.truckCode || "8T")}${t.note ? ` · ${esc(t.note)}` : ""}</small>
            <span class="lg-spot-amt">${fmtShortVnd(calc.tripTotal)}</span>
          </button>`;
      })
      .join("");

    resultsEl.innerHTML =
      cmdHtml + tripHtml ||
      `<div class="lg-spot-empty">Không tìm thấy chuyến hay lệnh nào khớp "${esc($("#sjSpotlightInput")?.value || "")}"</div>`;
  }

  function openSpotlight() {
    showSpotlight = true;
    showQuickMenu = false;
    closeDateCal();
    renderQuickMenuUi();
    renderSpotlight();
    const inp = $("#sjSpotlightInput");
    if (inp) {
      inp.value = "";
      renderSpotlight();
      setTimeout(() => inp.focus?.(), 20);
    }
  }

  function closeSpotlight() {
    if (!showSpotlight) return;
    showSpotlight = false;
    const modal = $("#sjSpotlightModal");
    if (modal) modal.hidden = true;
  }

  function renderSunjune() {
    if (!$("#vSunjune")) return;
    const allSum = calcStatementSummary(sjState.trips);
    const audit = auditStatementTrips(sjState.trips);

    // Dải tổng kết 1 dòng tinh gọn, dễ đọc nhanh bằng mắt
    const kpiEl = $("#sjKpis");
    if (kpiEl) {
      const activeArch = sjState.activeArchiveId ? sjArchives.find((a) => a.id === sjState.activeArchiveId) : null;
      const vatLabel = sjState.vatOn ? `VAT ${round3(allSum.vatRate)}%` : "VAT (tắt)";
      kpiEl.innerHTML = `
        <div class="sj-metric"><span>Chuyến</span><strong>${sjState.trips.length}</strong></div>
        <div class="sj-metric-sep"></div>
        <div class="sj-metric"><span>Booking</span><strong>${allSum.totalBookings}</strong></div>
        <div class="sj-metric-sep"></div>
        <div class="sj-metric"><span>Trước thuế</span><strong>${fmt(allSum.subtotal)} đ</strong></div>
        <div class="sj-metric-sep"></div>
        <div class="sj-metric"><span>${esc(vatLabel)}</span><strong>${fmt(allSum.vatTax)} đ</strong></div>
        <div class="sj-metric-sep"></div>
        <div class="sj-metric total"><span>Tổng sau thuế</span><strong>${fmt(allSum.grandTotal)} đ</strong></div>
        ${
          sjState.trips.length > 0
            ? `<div class="sj-active-period-pill" title="Kỳ bảng kê đang làm việc">Kỳ đang mở: <b>${esc(activeArch ? activeArch.name : autoExportFileName(sjState.trips))}</b></div>`
            : ""
        }
      `;
    }

    renderQuickMenuUi();
    if ($("#sjNavArchCount")) $("#sjNavArchCount").textContent = String(sjArchives.length);
    if (activeSubPage === "tariff") renderTariffDrawer();
    if (activeSubPage === "archive") renderArchiveDrawer();
    updateDateBarUi();

    const sheetInp = $("#sjSheetName");
    if (sheetInp) {
      sheetInp.placeholder = `Sheet: ${autoSheetName(sjState.trips)}`;
    }
    const fileBadge = $("#sjExportFilePreview");
    if (fileBadge) {
      fileBadge.textContent = sjState.trips.length ? `${autoExportFileName(sjState.trips)}.xlsx` : "";
      fileBadge.hidden = !sjState.trips.length;
    }
    const undoBtn = $("#sjUndoBtn");
    if (undoBtn) {
      undoBtn.disabled = undoStack.length === 0;
    }

    renderAuditBar(audit);
    const previewEl = $("#sjPreview");
    if (previewEl) {
      const list = filteredTrips();
      previewEl.className = stmtViewMode === "modern" ? "sj-paper-modern" : "paper sj-paper";
      previewEl.innerHTML =
        stmtViewMode === "modern"
          ? buildModernStatementHtml(list, audit)
          : buildStatementHtml(list, false, audit.flaggedTripIds, audit);
    }
    if (entryMode === "batch") renderBatchPreview();
  }

  function splitTripIntoIndividualTrips(copy, detail) {
    const { expanded, lineCalcs } = detail;
    return expanded.rows.map((r, i) => {
      const lc = lineCalcs[i];
      const baseId = copy.id || "sj_" + Date.now();
      return {
        id: i === 0 && editingTripId ? copy.id : `${baseId}_${i}_${Math.random().toString(36).slice(2, 5)}`,
        date: copy.date,
        bookingRefsText: r.ref || "",
        shipmentsText: r.shipment || "",
        bookingsText: r.booking || "",
        contsText: r.contNo || "",
        truckCode: r.veh.code,
        volumesText: r.volume || "",
        inTimesText: r.inTime || "",
        outTimesText: r.outTime || "",
        nextDay: !!copy.nextDay,
        deductLunch: copy.deductLunch !== false,
        factoryKey: copy.factoryKey || sjState.defaultFactory || "sunjune",
        extraTrucks: lc.extraTrucks,
        cancelCount: lc.cancelCount,
        waitHours: lc.waitHours,
        overnightCount: lc.overnightCount,
        shellFrom: copy.shellFrom || "",
        shellTo: copy.shellTo || "",
        shellDays: lc.shellDays || 0,
        tendaOn: !!copy.tendaOn,
        tollFee: lc.tollFee || 0,
        tollFeeRaw: lc.tollFee > 0 ? formatKAmount(lc.tollFee) : "",
        otherFeeRaw: lc.otherFee > 0 && lc.otherFeeLabel ? `${lc.otherFeeLabel} ${formatKAmount(lc.otherFee) || lc.otherFee}` : "",
        otherFeeLabel: lc.otherFeeLabel || "",
        otherFee: lc.otherFee || 0,
        note: lc.note || "",
        misaInvoice: copy.lineMisa?.[i]?.inv ?? (i === 0 ? copy.misaInvoice || "" : ""),
        misaAmount: copy.lineMisa?.[i]?.amt ?? (i === 0 ? copy.misaAmount || "" : ""),
        lineMisa: [],
      };
    });
  }

  function saveDraftTrip() {
    if (!draft) return;
    const hasAnyId =
      splitTokens(draft.bookingsText).length ||
      splitTokens(draft.bookingRefsText).length ||
      splitTokens(draft.shipmentsText).length ||
      splitTokens(draft.contsText).length;
    if (!hasAnyId) {
      toast("Vui lòng nhập ít nhất Số Booking, Booking Ref hoặc Shipment.");
      return;
    }
    const copy = JSON.parse(JSON.stringify(draft));
    delete copy.explicitRows; // Form chỉnh tay luôn đọc từ text fields
    copy.date = normalizeDateLabel(copy.date);
    if (!parseDateInfo(copy.date)) {
      toast("Ngày chưa đúng định dạng (VD: 12.NOV hoặc 12/11). Hãy kiểm tra lại thanh Ngày ở trên.");
      return;
    }

    const detail = calcTripDetails(copy);
    const shouldSplitToSeparateTrips = detail.expanded.splitCosts && detail.expanded.rowCount > 1;
    const toInsert = shouldSplitToSeparateTrips
      ? splitTripIntoIndividualTrips(copy, detail)
      : [Object.assign(copy, { truckCode: detail.expanded.rows[0].veh.code })];

    const hadDateAlready = sjState.trips.some((t) => normalizeDateLabel(t.date) === copy.date && t.id !== editingTripId);
    pushUndoSnapshot(editingTripId ? `sửa chuyến ${copy.date}` : `thêm ${toInsert.length} chuyến ngày ${copy.date}`);

    if (editingTripId) {
      const idx = sjState.trips.findIndex((t) => t.id === editingTripId);
      if (idx >= 0) sjState.trips.splice(idx, 1, ...toInsert);
      else sjState.trips.push(...toInsert);
      sjState.trips = sortTripsChronologically(sjState.trips);
      toast(`Đã cập nhật chuyến (${copy.date}).`);
    } else {
      sjState.trips.push(...toInsert);
      sjState.trips = sortTripsChronologically(sjState.trips);
      toast(
        toInsert.length > 1
          ? `Đã tự động tách & thêm ${toInsert.length} chuyến riêng vào ngày ${copy.date}.`
          : hadDateAlready
          ? `Đã thêm vào đúng nhóm ngày ${copy.date} (đã xếp đúng thứ tự).`
          : `Đã thêm chuyến vào ngày ${copy.date}.`
      );
    }

    const keepDate = copy.date;
    editingTripId = null;
    manualLocks = { extraTrucks: false, waitHours: false, overnightCount: false, note: false };
    draft = createEmptyDraft();
    draft.date = keepDate || draft.date;
    saveState();
    syncDraftToForm();
    renderSunjune();
  }

  function loadSampleTrips() {
    if (sjState.trips.length && !window.confirm("Bảng kê đang có dữ liệu. Thêm các chuyến ví dụ mẫu vào bảng kê?")) {
      return;
    }
    pushUndoSnapshot("nạp ví dụ mẫu");
    const samples = [
      {
        id: "sj_s1",
        date: "03.NOV",
        bookingRefsText: "SE1809260349 SE0310260183 SE0310260145",
        shipmentsText: "S02320180 S02319546 S02319544",
        bookingsText: "BY388673 BY414666 BY414778",
        contsText: "",
        truckCode: "10T",
        volumesText: "1.81 16.01 14.1",
        inTimesText: "07:52",
        outTimesText: "10:00",
        nextDay: false,
        deductLunch: true,
        factoryKey: "sunjune",
        extraTrucks: 0,
        cancelCount: 0,
        waitHours: 0,
        overnightCount: 0,
        shellFrom: "",
        shellTo: "",
        shellDays: 0,
        tendaOn: true,
        tollFee: 0,
        note: "Tenda",
        misaInvoice: "",
        misaAmount: "",
        lineMisa: [],
      },
      {
        id: "sj_s2",
        date: "05.NOV",
        bookingRefsText: "SE3110260140",
        shipmentsText: "S02326736",
        bookingsText: "HANM83299800",
        contsText: "HMMU6837801",
        truckCode: "FCL-40DC",
        volumesText: "40DC",
        inTimesText: "08:19",
        outTimesText: "16:40",
        nextDay: false,
        deductLunch: true,
        factoryKey: "sunjune",
        extraTrucks: 0,
        cancelCount: 0,
        waitHours: 3,
        overnightCount: 0,
        shellFrom: "",
        shellTo: "",
        shellDays: 0,
        tendaOn: true,
        tollFee: 0,
        note: "Tenda + 3 Giờ chờ",
        misaInvoice: "",
        misaAmount: "",
        lineMisa: [],
      },
      {
        id: "sj_s3",
        date: "05.NOV",
        bookingRefsText: "SE0309260099",
        shipmentsText: "S02304563",
        bookingsText: "HANGG4684500",
        contsText: "TLLU1114663",
        truckCode: "FCL-40HCNOR",
        volumesText: "40HCNOR",
        inTimesText: "",
        outTimesText: "",
        nextDay: false,
        deductLunch: true,
        factoryKey: "sunjune",
        extraTrucks: 0,
        cancelCount: 1,
        waitHours: 0,
        overnightCount: 2,
        shellFrom: "2026-10-15",
        shellTo: "2026-10-17",
        shellDays: 3,
        tendaOn: true,
        tollFee: 217000,
        note: "Tenda + Cancel + 2 Over Night + Gửi vỏ 3 ngày (ngày 15, 16, 17/10) + 217K Cao tốc",
        misaInvoice: "",
        misaAmount: "",
        lineMisa: [],
      },
    ];
    sjState.trips.push(...samples);
    sjState.trips = sortTripsChronologically(sjState.trips);
    activeSubPage = "work";
    showQuickMenu = false;
    saveState();
    updateSubPageUi();
    renderSunjune();
    toast("Đã nạp 3 chuyến ví dụ mẫu.");
  }

  function downloadJsonObject(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function bindEvents() {
    on("#sjTitle", "input", (e) => {
      sjState.title = e.target.value;
      saveState();
      const tEl = $("#sjPreview .sj-sheet-title");
      if (tEl) tEl.textContent = sjState.title || "BẢNG TỔNG HỢP PHÁT SINH";
    });
    on("#sjSheetName", "input", (e) => {
      sjState.sheetName = e.target.value;
      saveState();
    });
    on("#sjVatOn", "change", (e) => {
      sjState.vatOn = e.target.checked;
      saveState();
      renderSunjune();
    });
    on("#sjVatRate", "input", (e) => {
      const v = parseFloat(e.target.value);
      sjState.vatRate = isNaN(v) ? 0 : Math.max(0, Math.min(100, v));
      saveState();
      renderSunjune();
    });

    // Điều hướng phụ kiểu Nike (Làm bảng kê · Bảng kê đã lưu · Bảng giá Tariff) & Mega-panel Cài đặt kỳ
    bindClick("#sjToggleQuickMenu", (e) => {
      e?.stopPropagation?.();
      showQuickMenu = !showQuickMenu;
      renderQuickMenuUi();
    });
    bindClick("#sjQuickGoTariff", () => {
      showQuickMenu = false;
      activeSubPage = "tariff";
      renderQuickMenuUi();
      updateSubPageUi();
    });
    bindClick("#sjQuickImportXlsx", () => {
      showQuickMenu = false;
      renderQuickMenuUi();
      $("#sjXlsxImportFile")?.click();
    });
    bindClick("#sjQuickExportJson", () => {
      showQuickMenu = false;
      renderQuickMenuUi();
      const payload = buildJsonBackupPayload(true);
      const file = `${safeFileName(autoExportFileName(sjState.trips))}_BACKUP.json`;
      downloadJsonObject(file, payload);
      toast(`Đã tải file sao lưu ${file}`);
    });
    bindClick("#sjQuickImportJson", () => {
      showQuickMenu = false;
      renderQuickMenuUi();
      $("#sjJsonImportFile")?.click();
    });

    document.addEventListener("click", (e) => {
      if (showQuickMenu && !e.target?.closest?.(".sj-subnav-wrap")) {
        showQuickMenu = false;
        renderQuickMenuUi();
      }
      if (showDateCal && !e.target?.closest?.("#sjDateCalWrap")) {
        closeDateCal();
      }
    });
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key?.toLowerCase?.() === "k") {
        if (typeof activeTab !== "undefined" && activeTab === "sunjune") {
          e.preventDefault();
          if (showSpotlight) closeSpotlight();
          else openSpotlight();
        }
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        if (
          typeof activeTab !== "undefined" &&
          activeTab === "sunjune" &&
          activeSubPage === "work" &&
          entryMode === "form" &&
          !showSpotlight &&
          !showDateCal
        ) {
          e.preventDefault();
          saveDraftTrip();
        }
        return;
      }
      if (e.key === "Escape") {
        if (showSpotlight) closeSpotlight();
        if (showQuickMenu) {
          showQuickMenu = false;
          renderQuickMenuUi();
        }
        if (showDateCal) {
          closeDateCal();
        }
      }
    });

    bindClick("#sjSpotlightBtn", openSpotlight);
    on("#sjSpotlightInput", "input", renderSpotlight);
    on("#sjSpotlightModal", "click", (e) => {
      if (e.target?.id === "sjSpotlightModal") {
        closeSpotlight();
        return;
      }
      const tripBtn = e.target.closest("[data-spotlight-trip]");
      if (tripBtn) {
        const id = tripBtn.dataset.spotlightTrip;
        closeSpotlight();
        jumpToTripRow(id);
        return;
      }
      const cmdBtn = e.target.closest("[data-spotlight-cmd]");
      if (cmdBtn) {
        const cmd = cmdBtn.dataset.spotlightCmd;
        closeSpotlight();
        if (cmd === "excel") $("#sjExcelBtn")?.click();
        else if (cmd === "print") $("#sjPrintBtn")?.click();
        else if (cmd === "save") $("#sjSaveArchiveBtn")?.click();
        else if (cmd === "view") {
          stmtViewMode = stmtViewMode === "modern" ? "excel" : "modern";
          updateStmtViewUi();
        } else if (cmd === "batch") {
          entryMode = entryMode === "batch" ? "form" : "batch";
          updateEntryModeUi();
        } else if (cmd === "tariff") {
          activeSubPage = "tariff";
          updateSubPageUi();
        }
      }
    });
    on("#sjViewSwitch", "click", (e) => {
      const btn = e.target.closest("[data-stmt-view]");
      if (!btn) return;
      stmtViewMode = btn.dataset.stmtView === "excel" ? "excel" : "modern";
      updateStmtViewUi();
    });

    // Thanh Kiểm soát dữ liệu (sổ / thu gọn + Đi tới dòng / Sửa ngay)
    on("#sjAuditBar", "click", (e) => {
      const jumpBtn = e.target.closest("[data-audit-jump]");
      if (jumpBtn) {
        jumpToTripRow(jumpBtn.dataset.auditJump);
        return;
      }
      const editBtn = e.target.closest("[data-audit-edit]");
      if (editBtn) {
        openTripForEdit(editBtn.dataset.auditEdit);
        return;
      }
      if (e.target.closest("#sjAuditToggle")) {
        auditExpanded = !auditExpanded;
        renderAuditBar();
      }
    });
    on("#sjAuditBar", "keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.closest("#sjAuditToggle")) {
        e.preventDefault();
        auditExpanded = !auditExpanded;
        renderAuditBar();
      }
    });

    // Kho lưu bảng kê & Sao lưu / Khôi phục (nút Lưu bảng kê nằm ngay cụm Xuất file)
    bindClick("#sjSaveArchiveBtn", () => {
      if (!sjState.trips.length) return toast("Bảng kê đang trống, chưa có gì để lưu.");
      const rec = saveCurrentToArchive({ autoBackup: false });
      renderSunjune();
      if (rec) toast(`Đã lưu bảng kê "${rec.name}" vào mục Bảng kê đã lưu (${rec.tripCount} chuyến).`);
    });
    on("#sjArchiveDrawer", "click", (e) => {
      const fBtn = e.target.closest("[data-arch-filter]");
      if (fBtn) {
        archiveFilter = fBtn.dataset.archFilter || "all";
        renderArchiveDrawer();
        return;
      }
      if (e.target.closest("#sjSaveAsNewArch")) {
        if (!sjState.trips.length) return toast("Bảng kê đang trống.");
        const rec = saveCurrentToArchive({ autoBackup: false, forceNew: true });
        renderSunjune();
        if (rec) toast(`Đã lưu thành bản mới "${rec.name}".`);
        return;
      }
      if (e.target.closest("#sjExportJsonBtn")) {
        const payload = buildJsonBackupPayload(true);
        const file = `${safeFileName(autoExportFileName(sjState.trips))}_BACKUP.json`;
        downloadJsonObject(file, payload);
        toast(`Đã tải file sao lưu ${file}`);
        return;
      }
      if (e.target.closest("#sjImportJsonBtn")) {
        $("#sjJsonImportFile")?.click();
        return;
      }
      if (e.target.closest("#sjImportXlsxBtn")) {
        $("#sjXlsxImportFile")?.click();
        return;
      }
      const openBtn = e.target.closest("[data-arch-open]");
      if (openBtn) {
        openArchiveById(openBtn.dataset.archOpen);
        return;
      }
      const dlBtn = e.target.closest("[data-arch-dl]");
      if (dlBtn) {
        const found = sjArchives.find((a) => a.id === dlBtn.dataset.archDl);
        if (!found) return;
        downloadJsonObject(`${safeFileName(found.name)}.json`, {
          app: "LigentiaWorkSpace-Sunjune",
          version: 2,
          exportedAt: new Date().toISOString(),
          current: found.state,
          archives: [],
        });
        toast(`Đã tải file backup cho "${found.name}".`);
        return;
      }
      const delBtn = e.target.closest("[data-arch-del]");
      if (delBtn) {
        const id = delBtn.dataset.archDel;
        const found = sjArchives.find((a) => a.id === id);
        if (!found || !window.confirm(`Xoá bảng kê "${found.name}" khỏi kho lưu trữ?`)) return;
        sjArchives = sjArchives.filter((a) => a.id !== id);
        if (sjState.activeArchiveId === id) sjState.activeArchiveId = "";
        saveArchives();
        saveState();
        renderSunjune();
        toast("Đã xoá khỏi kho lưu trữ.");
      }
    });

    // Trang con Bảng giá Tariff: tìm kiếm & chọn nhanh nhà máy mặc định
    const applyFactoryChoice = (key) => {
      if (!VN_TARIFF.some((x) => x.key === key)) return;
      sjState.defaultFactory = key;
      if (!editingTripId && draft) draft.factoryKey = sjState.defaultFactory;
      saveState();
      updateDraftAmountsUi();
      renderSunjune();
      toast(`Đã đặt nhà máy mặc định: ${getTariff(key).local}`);
    };
    on("#sjTariffDrawer", "change", (e) => {
      if (e.target.id === "sjDefaultFactory") {
        applyFactoryChoice(e.target.value);
      }
    });
    on("#sjTariffDrawer", "input", (e) => {
      if (e.target.id === "sjTariffSearch") {
        tariffSearchQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderTariffDrawer();
        const inp = $("#sjTariffSearch");
        if (inp) {
          inp.focus();
          if (typeof pos === "number" && inp.setSelectionRange) inp.setSelectionRange(pos, pos);
        }
      }
    });
    on("#sjTariffDrawer", "click", (e) => {
      const setBtn = e.target.closest("[data-tariff-set]");
      if (setBtn) {
        applyFactoryChoice(setBtn.dataset.tariffSet);
      }
    });

    on("#sjJsonImportFile", "change", (e) => {
      const f = e.target.files?.[0];
      e.target.value = "";
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ""));
          const count = restoreFromJsonPayload(parsed, "replace");
          activeSubPage = "work";
          showQuickMenu = false;
          syncHeaderInputs();
          updateSubPageUi();
          renderSunjune();
          toast(`Đã khôi phục ${count} chuyến từ file ${f.name} (bản cũ đã tự lưu dự phòng).`);
        } catch (err) {
          toast(`Không đọc được file JSON: ${err.message}`, 5000);
        }
      };
      reader.readAsText(f);
    });

    on("#sjXlsxImportFile", "change", (e) => {
      const f = e.target.files?.[0];
      e.target.value = "";
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const res = parseSunjuneXlsxArrayBuffer(new Uint8Array(reader.result));
          if (!res.trips.length) return toast("Không tìm thấy chuyến phát sinh nào trong file Excel.");
          if (sjState.trips.length) saveCurrentToArchive({ autoBackup: true });
          sjState.title = res.title || sjState.title;
          sjState.sheetName = res.sheetName || "";
          sjState.activeArchiveId = "";
          sjState.trips = res.trips;
          activeSubPage = "work";
          showQuickMenu = false;
          saveState();
          syncHeaderInputs();
          updateSubPageUi();
          renderSunjune();
          toast(`Đã nạp lại ${res.trips.length} chuyến từ ${f.name} (bản cũ đã tự lưu dự phòng).`);
        } catch (err) {
          toast(`Không nạp được file Excel: ${err.message}`, 5000);
        }
      };
      reader.readAsArrayBuffer(f);
    });

    bindClick("#sjLoadSample", loadSampleTrips);
    bindClick("#sjClearAll", () => {
      if (!sjState.trips.length) return;
      if (!window.confirm("Hệ thống sẽ TỰ ĐỘNG lưu 1 bản sao dự phòng vào mục 'Bảng kê đã lưu' trước khi làm trống bảng kê hiện tại. Bạn có chắc muốn xoá bảng kê đang làm?")) {
        return;
      }
      pushUndoSnapshot("xoá bảng kê");
      saveCurrentToArchive({ autoBackup: true });
      sjState.trips = [];
      sjState.activeArchiveId = "";
      showQuickMenu = false;
      saveState();
      renderSunjune();
      toast("Đã lưu bản dự phòng vào 'Bảng kê đã lưu' và làm trống bảng kê.");
    });

    // Chuyển trang con (Làm bảng kê / Bảng kê đã lưu / Bảng giá Tariff), chuyển chế độ nhập & chọn nhanh ngày
    on("#vSunjune", "click", (e) => {
      const pageBtn = e.target.closest("[data-sj-page]");
      if (pageBtn) {
        const nextPage = pageBtn.dataset.sjPage;
        if (nextPage === "work" || nextPage === "archive" || nextPage === "tariff") {
          activeSubPage = nextPage;
          showQuickMenu = false;
          renderQuickMenuUi();
          updateSubPageUi();
        }
        return;
      }
      const mBtn = e.target.closest("[data-sj-mode]");
      if (mBtn) {
        entryMode = mBtn.dataset.sjMode === "batch" ? "batch" : "form";
        updateEntryModeUi();
        return;
      }
      const chip = e.target.closest("[data-sj-pick-date]");
      if (chip) {
        draft.date = chip.dataset.sjPickDate;
        if ($("#sjDate")) $("#sjDate").value = draft.date;
        updateDateBarUi();
      }
    });

    // Thanh Ngày đang làm việc
    on("#sjDate", "input", (e) => {
      draft.date = e.target.value;
      updateDateBarUi();
    });
    on("#sjDate", "blur", () => {
      const n = normalizeDateLabel(draft.date);
      if (n) {
        draft.date = n;
        if ($("#sjDate")) $("#sjDate").value = n;
        updateDateBarUi();
      }
    });
    bindClick("#sjDatePickerBtn", (e) => {
      e?.stopPropagation?.();
      if (showDateCal) closeDateCal();
      else openDateCal();
    });
    on("#sjDateCalPop", "click", (e) => {
      e.stopPropagation();
      const navBtn = e.target.closest("[data-cal-nav]");
      if (navBtn) {
        const delta = parseInt(navBtn.dataset.calNav, 10) || 0;
        const next = new Date(calViewYear, calViewMonth + delta, 1);
        calViewYear = next.getFullYear();
        calViewMonth = next.getMonth();
        renderDateCal();
        return;
      }
      if (e.target.closest("[data-cal-close]")) {
        closeDateCal();
        return;
      }
      if (e.target.closest("[data-cal-today]")) {
        draft.date = formatShortDate(todayIso());
        if ($("#sjDate")) $("#sjDate").value = draft.date;
        closeDateCal();
        updateDateBarUi();
        return;
      }
      const dayBtn = e.target.closest("[data-cal-iso]");
      if (dayBtn) {
        const lbl = formatShortDate(dayBtn.dataset.calIso);
        if (lbl) {
          draft.date = lbl;
          if ($("#sjDate")) $("#sjDate").value = lbl;
        }
        closeDateCal();
        updateDateBarUi();
      }
    });
    bindClick("#sjDatePrev", () => {
      closeDateCal();
      draft.date = shiftShortDate(draft.date, -1);
      if ($("#sjDate")) $("#sjDate").value = draft.date;
      updateDateBarUi();
    });
    bindClick("#sjDateNext", () => {
      closeDateCal();
      draft.date = shiftShortDate(draft.date, 1);
      if ($("#sjDate")) $("#sjDate").value = draft.date;
      updateDateBarUi();
    });
    bindClick("#sjDateToday", () => {
      closeDateCal();
      draft.date = formatShortDate(todayIso());
      if ($("#sjDate")) $("#sjDate").value = draft.date;
      updateDateBarUi();
    });

    // Khối 1: Form chi tiết (hỗ trợ nhiều loại xe / FCL+LCL)
    on("#sjTruckCode", "input", (e) => {
      draft.truckCode = e.target.value;
      applyAutoFromTime(false);
    });
    on("#sjTruckQuick", "change", (e) => {
      const val = e.target.value;
      if (!val) return;
      draft.truckCode = val;
      if ($("#sjTruckCode")) $("#sjTruckCode").value = val;
      e.target.value = "";
      applyAutoFromTime(false);
    });
    on("#sjBookingRefs", "input", (e) => {
      draft.bookingRefsText = e.target.value;
    });
    on("#sjShipments", "input", (e) => {
      draft.shipmentsText = e.target.value;
    });
    on("#sjBookings", "input", (e) => {
      draft.bookingsText = e.target.value;
      updateDraftAmountsUi();
    });
    on("#sjConts", "input", (e) => {
      draft.contsText = e.target.value;
      applyAutoFromTime(false);
    });
    on("#sjVolumes", "input", (e) => {
      draft.volumesText = e.target.value;
      applyAutoFromTime(false);
    });
    on("#sjInTimes", "input", (e) => {
      draft.inTimesText = e.target.value;
      applyAutoFromTime(false);
    });
    on("#sjInTimes", "paste", (e) => {
      const txt = e.clipboardData?.getData("text") || "";
      if (!txt.includes("\t") || /[\r\n]/.test(txt.trim())) return;
      const cols = txt.split("\t").map((s) => normalizeTimeStr(s));
      if (cols.length === 2 && parseTimeToMins(cols[0]) !== null && parseTimeToMins(cols[1]) !== null && !($("#sjOutTimes")?.value || "").trim()) {
        e.preventDefault();
        draft.inTimesText = cols[0];
        draft.outTimesText = cols[1];
        applyAutoFromTime(false);
      }
    });
    on("#sjOutTimes", "input", (e) => {
      draft.outTimesText = e.target.value;
      applyAutoFromTime(false);
    });
    on("#sjNextDay", "change", (e) => {
      draft.nextDay = e.target.checked;
      applyAutoFromTime(false);
    });
    on("#sjDeductLunch", "change", (e) => {
      draft.deductLunch = e.target.checked;
      applyAutoFromTime(false);
    });

    // Chế độ 2: Nhập hàng loạt (Batch Paste)
    const reparseBatchFromTextarea = () => {
      batchState.rows = parseBatchPasteText(batchState.rawText, draft.date, {
        defaultTenda: batchState.defaultTenda,
        autoCombineEmptyTruck: batchState.autoCombineEmptyTruck,
      });
      renderBatchPreview();
    };
    on("#sjBatchInput", "input", (e) => {
      batchState.rawText = e.target.value;
      reparseBatchFromTextarea();
    });
    on("#sjBatchDefaultTenda", "change", (e) => {
      batchState.defaultTenda = e.target.checked;
      batchState.rows.forEach((r) => (r.tendaOn = batchState.defaultTenda));
      renderBatchPreview();
    });
    on("#sjBatchAutoCombine", "change", (e) => {
      batchState.autoCombineEmptyTruck = e.target.checked;
      if (batchState.rawText.trim()) reparseBatchFromTextarea();
    });
    on("#sjBatchDeductLunch", "change", (e) => {
      batchState.deductLunch = e.target.checked;
      renderBatchPreview();
    });
    bindClick("#sjBatchAddRow", () => {
      batchState.rows.push({
        id: "br_" + Date.now() + "_" + Math.random().toString(36).slice(2, 5),
        date: normalizeDateLabel(draft.date) || formatShortDate(todayIso()),
        ref: "",
        shipment: "",
        booking: "",
        contNo: "",
        truckCode: "8T",
        truckInputRaw: "8T",
        volume: "",
        inTime: "",
        outTime: "",
        combineWithPrev: false,
        tendaOn: batchState.defaultTenda,
        tollFee: 0,
        note: "",
      });
      renderBatchPreview();
    });
    bindClick("#sjBatchClear", () => {
      batchState.rawText = "";
      batchState.rows = [];
      if ($("#sjBatchInput")) $("#sjBatchInput").value = "";
      renderBatchPreview();
    });

    on("#sjBatchPreviewArea", "input", (e) => {
      const tr = e.target.closest("tr[data-br-idx]");
      if (!tr) return;
      const idx = +tr.dataset.brIdx;
      const row = batchState.rows[idx];
      const field = e.target.dataset.brField;
      if (!row || !field) return;
      if (field === "tollFee") {
        row.tollFee = Math.max(0, parseFloat(e.target.value) || 0);
      } else if (field === "volume") {
        row.volume = e.target.value;
        const autoFcl = detectFclCodeFromToken(row.volume);
        if (autoFcl) row.truckCode = autoFcl;
      } else {
        row[field] = e.target.value;
      }
      // Cập nhật lại badge summary không làm mất focus input đang gõ
      const valRes = validateBatchRows(batchState.rows, sjState.trips);
      const sumBadge = $("#sjBatchPreviewArea .sj-b-pill.ok");
      if (sumBadge) sumBadge.innerHTML = `✓ ${valRes.tripCount} chuyến (${batchState.rows.length} dòng) · Dự kiến: <b>${fmt(valRes.previewTotal)} đ</b>`;
      const commitBtn = $("#sjBatchCommitBtn");
      if (commitBtn) {
        commitBtn.disabled = valRes.tripCount === 0;
        commitBtn.textContent = `+ Thêm ${valRes.tripCount} chuyến vào bảng kê`;
      }
    });
    on("#sjBatchPreviewArea", "change", (e) => {
      const tr = e.target.closest("tr[data-br-idx]");
      if (!tr) return;
      const idx = +tr.dataset.brIdx;
      const row = batchState.rows[idx];
      const field = e.target.dataset.brField;
      if (!row || !field) return;
      if (e.target.type === "checkbox") {
        row[field] = e.target.checked;
        renderBatchPreview();
      } else if (field === "truckCode") {
        row.truckCode = e.target.value;
        const veh = getVehicle(row.truckCode);
        if (veh.isFcl && !row.volume) row.volume = veh.defaultVol;
        renderBatchPreview();
      } else if (field === "date") {
        row.date = normalizeDateLabel(row.date) || row.date;
        renderBatchPreview();
      }
    });
    on("#sjBatchPreviewArea", "click", (e) => {
      const delBtn = e.target.closest("[data-br-del]");
      if (delBtn) {
        batchState.rows.splice(+delBtn.dataset.brDel, 1);
        renderBatchPreview();
        return;
      }
      if (e.target.closest("#sjBatchCommitBtn")) {
        const valRes = validateBatchRows(batchState.rows, sjState.trips);
        const validRows = batchState.rows.filter((_, idx) => !valRes.rowFlags[idx]?.error);
        if (!validRows.length) return toast("Chưa có dòng hợp lệ để thêm.");
        const newTrips = batchRowsToTrips(validRows, { deductLunch: batchState.deductLunch });
        pushUndoSnapshot(`nhập hàng loạt ${newTrips.length} chuyến`);
        sjState.trips.push(...newTrips);
        sjState.trips = sortTripsChronologically(sjState.trips);
        batchState.rawText = "";
        batchState.rows = [];
        if ($("#sjBatchInput")) $("#sjBatchInput").value = "";
        saveState();
        renderSunjune();
        toast(`Đã thêm ${newTrips.length} chuyến vào bảng kê (tự sắp xếp đúng thứ tự ngày).`);
      }
    });

    // Khối 2: Chi phí phát sinh (hỗ trợ cả gõ số trực tiếp lẫn nút stepper − / +)
    const FEE_FIELD_SPEC = {
      sjExtraTrucks: { field: "extraTrucks", lockKey: "extraTrucks", min: 0, max: 10, integer: true },
      sjWaitHours: { field: "waitHours", lockKey: "waitHours", min: 0, max: 999, integer: false },
      sjOvernightCount: { field: "overnightCount", lockKey: "overnightCount", min: 0, max: 10, integer: true },
      sjCancelCount: { field: "cancelCount", lockKey: null, min: 0, max: 5, integer: true },
    };
    const applyFeeFieldValue = (inputId, rawVal, syncInputEl = false) => {
      const spec = FEE_FIELD_SPEC[inputId];
      if (!spec || !draft) return;
      const parsed = spec.integer ? parseInt(rawVal, 10) : parseFloat(rawVal);
      const clamped = isNaN(parsed) ? 0 : Math.max(spec.min, Math.min(spec.max, parsed));
      draft[spec.field] = spec.integer ? Math.round(clamped) : Math.round(clamped * 100) / 100;
      if (spec.lockKey) manualLocks[spec.lockKey] = true;
      if (syncInputEl) {
        const el = $(`#${inputId}`);
        if (el) el.value = String(draft[spec.field]);
      }
      if (!manualLocks.note) {
        draft.note = buildAutoNote(draft);
        if ($("#sjNote")) $("#sjNote").value = draft.note;
      }
      updateDraftAmountsUi();
    };
    Object.keys(FEE_FIELD_SPEC).forEach((id) => {
      on(`#${id}`, "input", (e) => applyFeeFieldValue(id, e.target.value, false));
      on(`#${id}`, "change", (e) => applyFeeFieldValue(id, e.target.value, true));
    });
    on("#sjFeesCard", "click", (e) => {
      const stepBtn = e.target.closest("[data-step-target]");
      if (!stepBtn) return;
      const targetId = stepBtn.dataset.stepTarget;
      const step = parseFloat(stepBtn.dataset.step) || 0;
      const inp = $(`#${targetId}`);
      if (!inp) return;
      const cur = parseFloat(inp.value) || 0;
      const next = Math.round((cur + step) * 100) / 100;
      applyFeeFieldValue(targetId, next, true);
    });

    on("#sjTollFee", "input", (e) => {
      draft.tollFeeRaw = e.target.value;
      draft.tollFee = parseVndInput(e.target.value);
      if (!manualLocks.note) {
        draft.note = buildAutoNote(draft);
        if ($("#sjNote")) $("#sjNote").value = draft.note;
      }
      updateDraftAmountsUi();
    });

    on("#sjOtherFee", "input", (e) => {
      const parsed = parseOtherFeeInput(e.target.value);
      draft.otherFeeRaw = e.target.value;
      draft.otherFeeLabel = parsed.active ? parsed.label : "";
      draft.otherFee = parsed.active ? parsed.amount : 0;
      if (!manualLocks.note) {
        draft.note = buildAutoNote(draft);
        if ($("#sjNote")) $("#sjNote").value = draft.note;
      }
      updateDraftAmountsUi();
    });

    bindClick("#sjToggleComposer", () => {
      composerCollapsed = !composerCollapsed;
      updateComposerCollapseUi();
    });

    const onShellChange = (normalizeInputs = false) => {
      const fromEl = $("#sjShellFrom");
      const toEl = $("#sjShellTo");
      let rawFrom = fromEl?.value || "";
      let rawTo = toEl?.value || "";
      const refIso = parseDateInfo(draft.date) ? shortDateToIso(normalizeDateLabel(draft.date)) : todayIso();
      const refYear = /^(\d{4})-/.test(refIso) ? +RegExp.$1 : new Date().getFullYear();

      const rangeMatch = /^\s*([0-9\/.\-]{4,10})\s*(?:-|→|->|đến|to)\s*([0-9\/.\-]{4,10})\s*$/i.exec(rawFrom);
      if (rangeMatch && !rawTo.trim()) {
        rawFrom = rangeMatch[1];
        rawTo = rangeMatch[2];
        if (fromEl) fromEl.value = rawFrom;
        if (toEl) toEl.value = rawTo;
      }

      const fromIso = parseShellDateInput(rawFrom, refYear);
      let toIso = parseShellDateInput(rawTo, refYear);
      if (fromIso && toIso && fromIso > toIso && /-12-\d{2}$/.test(fromIso) && /-01-\d{2}$/.test(toIso)) {
        const bumpedYear = String(+toIso.slice(0, 4) + 1) + toIso.slice(4);
        toIso = bumpedYear;
      }

      draft.shellFrom = fromIso;
      draft.shellTo = toIso;
      draft.shellDays = calcShellRange(draft.shellFrom, draft.shellTo).days;
      if (normalizeInputs) {
        if (fromEl && fromIso) fromEl.value = formatIsoToDdMm(fromIso);
        if (toEl && toIso) toEl.value = formatIsoToDdMm(toIso);
      }
      if (!manualLocks.note) {
        draft.note = buildAutoNote(draft);
        if ($("#sjNote")) $("#sjNote").value = draft.note;
      }
      updateDraftAmountsUi();
    };
    on("#sjShellFrom", "input", () => onShellChange(false));
    on("#sjShellTo", "input", () => onShellChange(false));
    on("#sjShellFrom", "blur", () => onShellChange(true));
    on("#sjShellTo", "blur", () => onShellChange(true));
    on("#sjShellFrom", "change", () => onShellChange(true));
    on("#sjShellTo", "change", () => onShellChange(true));

    on("#sjTendaOn", "change", (e) => {
      draft.tendaOn = e.target.checked;
      if (!manualLocks.note) {
        draft.note = buildAutoNote(draft);
        if ($("#sjNote")) $("#sjNote").value = draft.note;
      }
      updateDraftAmountsUi();
    });
    on("#sjNote", "input", (e) => {
      draft.note = e.target.value;
      manualLocks.note = true;
    });

    bindClick("#sjRecalcAuto", () => {
      manualLocks = { extraTrucks: false, waitHours: false, overnightCount: false, note: false };
      applyAutoFromTime(true);
      toast("Đã tính lại chi phí theo giờ và công thức Tariff.");
    });

    bindClick("#sjResetForm", () => {
      const keepDate = draft?.date || formatShortDate(todayIso());
      editingTripId = null;
      manualLocks = { extraTrucks: false, waitHours: false, overnightCount: false, note: false };
      draft = createEmptyDraft();
      draft.date = keepDate;
      syncDraftToForm();
    });

    bindClick("#sjSaveTripBtn", saveDraftTrip);
    bindClick("#sjUndoBtn", undoLastAction);
    on("#sjSearch", "input", (e) => {
      searchQuery = e.target.value;
      renderSunjune();
    });

    // Sửa trực tiếp Misa trên bảng xem trước & thao tác dòng (bao gồm Đổi ngày tại chỗ)
    on("#sjPreview", "input", (e) => {
      const cell = e.target.closest("[data-misa-trip]");
      if (!cell) return;
      const t = sjState.trips.find((x) => x.id === cell.dataset.misaTrip);
      if (!t) return;
      const val = cell.textContent.replace(/\s+/g, " ").trim();
      const idx = +cell.dataset.misaIdx;
      const field = cell.dataset.misaField;
      const expanded = expandDraftRows(t);
      if (expanded.splitCosts) {
        t.lineMisa = t.lineMisa || [];
        t.lineMisa[idx] = t.lineMisa[idx] || {};
        t.lineMisa[idx][field] = val;
      } else {
        if (field === "inv") t.misaInvoice = val;
        else t.misaAmount = val;
      }
      saveState();
    });

    on("#sjPreview", "keydown", (e) => {
      const cell = e.target.closest("[data-misa-trip]");
      if (cell && e.key === "Enter") {
        e.preventDefault();
        cell.blur();
        return;
      }
      const dateInp = e.target.closest("[data-sj-date-inp]");
      if (dateInp && e.key === "Enter") {
        e.preventDefault();
        const saveBtn = $("#sjPreview")?.querySelector(`[data-sj-date-save="${dateInp.dataset.sjDateInp}"]`);
        saveBtn?.click();
      } else if (dateInp && e.key === "Escape") {
        inlineDateEditTripId = null;
        renderSunjune();
      }
    });

    on("#sjPreview", "click", (e) => {
      const moveBtn = e.target.closest("[data-sj-move-date]");
      if (moveBtn) {
        inlineDateEditTripId = moveBtn.dataset.sjMoveDate;
        renderSunjune();
        const inp = $("#sjPreview")?.querySelector(`[data-sj-date-inp="${inlineDateEditTripId}"]`);
        inp?.focus();
        inp?.select();
        return;
      }
      const saveDateBtn = e.target.closest("[data-sj-date-save]");
      if (saveDateBtn) {
        const id = saveDateBtn.dataset.sjDateSave;
        const inp = $("#sjPreview")?.querySelector(`[data-sj-date-inp="${id}"]`);
        const newRaw = inp?.value || "";
        const normD = normalizeDateLabel(newRaw);
        if (!parseDateInfo(normD)) {
          toast("Ngày mới không hợp lệ (VD: 13.NOV hoặc 13/11).");
          return;
        }
        const found = sjState.trips.find((t) => t.id === id);
        if (found) {
          const oldD = normalizeDateLabel(found.date);
          pushUndoSnapshot(`đổi ngày ${oldD} → ${normD}`);
          found.date = normD;
          sjState.trips = sortTripsChronologically(sjState.trips);
          inlineDateEditTripId = null;
          saveState();
          renderSunjune();
          toast(`Đã chuyển chuyến từ ${oldD} sang ngày ${normD}.`);
        }
        return;
      }
      if (e.target.closest("[data-sj-date-cancel]")) {
        inlineDateEditTripId = null;
        renderSunjune();
        return;
      }
      const editBtn = e.target.closest("[data-sj-edit]");
      if (editBtn) {
        openTripForEdit(editBtn.dataset.sjEdit);
        return;
      }
      const dupBtn = e.target.closest("[data-sj-dup]");
      if (dupBtn) {
        const found = sjState.trips.find((t) => t.id === dupBtn.dataset.sjDup);
        if (!found) return;
        pushUndoSnapshot("nhân bản chuyến");
        const copy = JSON.parse(JSON.stringify(found));
        copy.id = "sj_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
        const idx = sjState.trips.findIndex((t) => t.id === found.id);
        sjState.trips.splice(idx + 1, 0, copy);
        saveState();
        renderSunjune();
        toast("Đã nhân bản chuyến.");
        return;
      }
      const delBtn = e.target.closest("[data-sj-del]");
      if (delBtn) {
        const id = delBtn.dataset.sjDel;
        pushUndoSnapshot("xoá chuyến");
        sjState.trips = sjState.trips.filter((t) => t.id !== id);
        if (editingTripId === id) {
          editingTripId = null;
          draft = createEmptyDraft();
          syncDraftToForm();
        }
        saveState();
        renderSunjune();
        toast("Đã xoá chuyến (có thể bấm Hoàn tác nếu lỡ tay).");
        return;
      }
      if (e.target.closest("[data-sj-empty-batch]")) {
        entryMode = "batch";
        updateEntryModeUi();
        return;
      }
      if (e.target.closest("[data-sj-empty-sample]")) {
        $("#sjLoadSample")?.click();
        return;
      }
      if (e.target.closest("#sjExcelBtnInline")) {
        $("#sjExcelBtn")?.click();
      }
    });

    bindClick("#sjPrintBtn", () => {
      const list = filteredTrips();
      if (!list.length) return toast("Chưa có dữ liệu bảng kê để in.");
      $("#printArea").innerHTML = buildStatementHtml(list, true);
      setTimeout(() => window.print(), 60);
    });

    bindClick("#sjExcelBtn", async () => {
      const list = filteredTrips();
      if (!list.length) return toast("Chưa có dữ liệu bảng kê để xuất Excel.");
      try {
        const buf = await buildSunjuneXlsxBuffer(list);
        const file = `${autoExportFileName(list)}.xlsx`;
        downloadBuffer(file, buf);
        toast(`Đã xuất ${file}`);
      } catch (err) {
        toast(`Không xuất được Excel: ${err.message}`, 5000);
      }
    });
  }

  function initSunjune() {
    loadState();
    draft = createEmptyDraft();
    // Nếu bảng kê đã có sẵn chuyến, đặt ngày làm việc mặc định theo ngày mới nhất trong bảng kê
    if (sjState.trips.length) {
      const lastDate = normalizeDateLabel(sjState.trips[sjState.trips.length - 1].date);
      if (lastDate) draft.date = lastDate;
    }
    renderWorkspaceShell();
    bindEvents();
    updateSubPageUi();
    updateComposerCollapseUi();
    updateEntryModeUi();
    updateStmtViewUi();
    syncDraftToForm();
    renderSunjune();
    refreshAllLenses();
    try {
      if (typeof ResizeObserver === "function" && typeof window !== "undefined") {
        const ro = new ResizeObserver(() => refreshAllLenses());
        ["#sjSubnav", "#sjModeSwitch", "#sjViewSwitch"].forEach((sel) => {
          const el = $(sel);
          if (el) ro.observe(el);
        });
      }
    } catch {}
  }

  LG_TABS.sunjune = {
    inited: false,
    init: initSunjune,
    onShow: () => {
      renderSunjune();
      refreshAllLenses();
      renderTimelineBar();
    },
    onConfigChange: renderSunjune,
    _test: {
      expandDraftRows,
      computeTimingForPair,
      calcShellRange,
      parseShellDateInput,
      formatIsoToDdMm,
      calcTripDetails,
      calcStatementSummary,
      estimateNoteLines,
      buildSunjuneXlsxBuffer,
      buildStatementHtml,
      parseDateInfo,
      normalizeDateLabel,
      shiftShortDate,
      sortTripsChronologically,
      groupTripsByDate,
      resolveVehicleCode,
      splitTruckTokens,
      parseBatchPasteText,
      validateBatchRows,
      batchRowsToTrips,
      auditStatementTrips,
      parseSunjuneXlsxArrayBuffer,
      parseVndInput,
      toTitleCaseVi,
      parseOtherFeeInput,
      formatKAmount,
      autoExportFileName,
      saveCurrentToArchive,
      openArchiveById,
      buildJsonBackupPayload,
      restoreFromJsonPayload,
      buildAutoNote,
      autoSheetName,
      safeSheetName,
      safeFileName,
      VN_TARIFF,
    },
  };
})();
