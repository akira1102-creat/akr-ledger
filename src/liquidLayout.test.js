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
  assert.match(entry, /value=\{memo\}/);
  assert.match(entry, /\[calcOpen, setCalcOpen\] = useState\(false\)/);
});
test("Liquid Glass 導覽與新增表單使用獨立樣式", () => {
  assert.match(src, /className="[^"]*ledger-dock/);
  assert.match(entry, /entry-glass/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});
