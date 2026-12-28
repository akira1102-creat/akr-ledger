import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("./main.jsx", import.meta.url), "utf8");
const css = readFileSync(new URL("./styles.css", import.meta.url), "utf8");
const home = src.slice(src.indexOf("function HomeView("), src.indexOf("function CalendarView("));
const entry = src.slice(src.indexOf("function EntryModal("), src.indexOf("/* ===================== 啟動"));
test("首頁沒有快速記帳卡，但仍保留原有卡片順序", () => {
  assert.doesNotMatch(home, /quick-entry-card/);
  assert.match(home, /homeLayout\.filter\(item=>item.visible\)/);
});
test("日期與備注直接顯示，預設不展開計算盤", () => {
  assert.doesNotMatch(entry, /openEntryDetails|setOpenEntryDetails/);
  assert.match(entry, /<input type="date" value=\{date\}/);
  assert.match(entry, /defaultValue=\{memoDraftRef.current\}/);
  assert.match(entry, /\[calcOpen, setCalcOpen\] = useState\(false\)/);
});
test("Liquid Glass 導覽與新增表單使用獨立樣式", () => {
  assert.match(src, /className="[^"]*ledger-dock/);
  assert.match(entry, /entry-glass/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});

test("Apple-inspired monthly balance remains distinct from income and expenses", () => {
  assert.match(home, /className="ledger-balance"/);
  assert.match(home, /ledger-balance-value/);
  assert.match(css, /\.ledger-summary-grid/);
  assert.match(css, /--brand: #0066cc/);
});

test("Common currencies can be selected directly without opening a dropdown", () => {
  assert.match(src, /QUICK_CURRENCIES = \["MOP", "CNY", "TWD"\]/);
  assert.match(entry, /QUICK_CURRENCIES.map\(code=>\(/);
  assert.match(entry, /onClick=\{\(\)=>setCurrency\(code\)\}/);
  assert.match(entry, /CURRENCIES.filter\(c=>!QUICK_CURRENCIES.includes\(c.code\)\)/);
});


test("備注保留原生輸入法草稿並於儲存時讀取實際欄位", () => {
  assert.match(entry, /defaultValue=\{memoDraftRef.current\}/);
  assert.match(entry, /memoRef.current\?\.value \?\? memoDraftRef.current/);
  assert.match(entry, /onCompositionEnd=/);
  assert.match(entry, /visualViewport/);
});

test("Mobile glass does not continuously re-filter scrolling content", () => {
  const mobile = css.match(/@media \(max-width: 767px\), \(hover: none\) and \(pointer: coarse\) \{([\s\S]*?)\/\* End mobile glass performance \*\//)?.[1] || "";
  assert.match(mobile, /\.ledger-shell\s*\{[^}]*background-attachment:\s*scroll/);
  assert.match(mobile, /\.ledger-header,\s*\.ledger-dock,\s*\.ledger-summary\s*\{[^}]*backdrop-filter:\s*none\s*!important/);
  assert.match(mobile, /\.ledger-header,\s*\.ledger-dock,\s*\.ledger-summary\s*\{[^}]*-webkit-backdrop-filter:\s*none\s*!important/);
  assert.match(mobile, /\.ledger-dock\s*\{[^}]*background:[^;]*gradient/);
});
