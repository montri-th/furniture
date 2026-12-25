/**
 * CityMETER · Furniture and DIY — what belongs to this dataset. Everything else in js/ is the code of the demo kind
 * (“branded shops”, docs/new-demo/STARTER.md of the demo hub) and reads its words from here.
 */

/** Identity. `key` is the dataset's name in the address (`d=`), a proposal until the dataset registry declares it. */
export const DATASET = Object.freeze({
  key: "furniture",
  nameEn: "Furniture and DIY",
  nameTh: "เฟอร์นิเจอร์ อุปกรณ์ตกแต่งและเครื่องครัว",
  nounTh: "ร้านเฟอร์นิเจอร์และของแต่งบ้าน",
  nounEn: "furniture and DIY stores",
  footName: "Furniture and DIY Thailand",
  sourceTh: 'ชีตวิจัย CityMETER',
  sourceEn: 'CityMETER research register',
  repository: 'https://github.com/montri-th/furniture',
});

/** The name the page uses to remember the reader's theme for this demo (index.html data-theme-key). */
export const THEME_KEY = "citymeter-furniture-theme";

/**
 * Groups of the page, in the order of the categorical series (series.01–.06): built by scripts/build-data.py from the
 * research master's own values (scripts/dataset.json `segments`). Thai is the source text (English: js/lang-en.js).
 */
export const SEGMENTS = Object.freeze({
  diy: "วัสดุและของใช้ปรับปรุงบ้าน (DIY)",
  office: "เฟอร์นิเจอร์สำนักงาน",
  kitchen: "เครื่องครัวและครัวบิลต์อิน",
  furniture: "เฟอร์นิเจอร์และของแต่งบ้าน",
  other: "ร้านอื่นในทะเบียน",
});

/** Short Thai labels for dense surfaces (matrix columns, chips). */
export const SEGMENT_SHORT = Object.freeze({
  diy: "DIY",
  office: "สำนักงาน",
  kitchen: "เครื่องครัว",
  furniture: "เฟอร์นิเจอร์",
  other: "อื่น ๆ",
  __unclassified__: 'ยังไม่จัดกลุ่ม',
});

/** The area context the overview reads from CityMETER · Administrative Area (js/trend-view.js). */
export const CONTEXT = Object.freeze({"kind": "pack", "measure": "population", "th": "คนในทะเบียน", "en": "Registered population", "sourceTh": "ทะเบียนราษฎร (CityMETER production)", "sourceEn": "civil register (CityMETER production)", "unitTh": "คน", "grainTh": "รายเดือน", "path": "../administrativearea/data/trend/population-pack/<CODE>.json"});
