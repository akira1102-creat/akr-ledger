import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as categorySummary from "./ledgerExperience.js";

const cats = Array.from({length: 7}, (_, i) => ({id:"p"+i,name:"分類"+i,color:"#123456"}));
cats.push({id:"child",parentId:"p0",name:"子分類",color:"#123456"});
cats.push({id:"unused",name:"未使用",color:"#123456"});
const entries = cats.slice(0,7).map((c,i)=>({category:c.id,type:"expense",amount:100-i*10}));
entries.push({category:"child",type:"expense",amount:1,baseAmount:2});
entries.push({category:"missing",type:"expense",amount:3});
entries.push({category:"p0",type:"income",amount:55});
const amountFor = entry => entry.baseAmount ?? entry.amount;

test("all used actual categories including tiny, child and missing categories reconcile to the total", () => {
  assert.equal(typeof categorySummary.buildCategorySummary,"function");
  const s=categorySummary.buildCategorySummary(entries,cats,"expense",amountFor);
  assert.equal(s.items.length,9);
  assert.equal(s.groups.length,8);
  assert.ok(!s.groups.some(g=>g.id==="child"||g.id==="unused"));
  assert.equal(s.total,495);
  assert.equal(s.items.find(d=>d.id==="child").value,2);
  assert.equal(s.items.find(d=>d.id==="child").parent.name,"分類0");
  assert.equal(s.items.find(d=>d.id==="missing").cat.name,"未分類");
  assert.equal(s.groups.find(d=>d.id==="p0").value,102);
  assert.deepEqual(s.groups.find(d=>d.id==="p0").items.map(d=>d.value),[100,2]);
  assert.equal(s.groups.reduce((sum,d)=>sum+d.value,0),s.total);
  assert.equal(s.items.reduce((sum,d)=>sum+d.value,0),s.total);
  assert.equal(categorySummary.buildCategorySummary(entries,cats,"income",amountFor).total,55);
});
test("home and chart use the complete breakdown rather than truncating categories",()=>{
  const src=readFileSync(new URL("./main.jsx",import.meta.url),"utf8");
  const home=src.slice(src.indexOf("function HomeView("),src.indexOf("function CalendarView("));
  assert.doesNotMatch(home,/\.slice\(0,4\)/);
  assert.match(home,/assignChartColors\(expenseSummary\.groups\)/);
  assert.match(home,/incomeSummary\.groups/);
  assert.doesNotMatch(home,/expenseSummary\.items|incomeSummary\.items/);
  assert.match(src,/const pieData=expenseSummary\.groups/);
  assert.match(src,/incomeSummary\.groups\.map/);
  assert.match(src,/childExpData=selectedGroup\?\.items/);
});
test("color assignment terminates and provides a color even beyond the palette",()=>{
  assert.equal(typeof categorySummary.assignChartColors,"function");
  const data=Array.from({length:50},(_,i)=>({id:String(i),cat:{color:"#123456"}}));
  const result=categorySummary.assignChartColors(data);
  assert.equal(result.length,50);
  assert.ok(result.every(d=>/^#[0-9a-f]{6}$/i.test(d.cat.color)));
  assert.equal(new Set(result.map(d=>d.cat.color)).size,50);
});
test("tiny nonzero percentages remain visible",()=>{
  assert.equal(typeof categorySummary.categoryPercent,"function");
  assert.equal(categorySummary.categoryPercent(1,1000),"<1%");
  assert.equal(categorySummary.categoryPercent(3,10),"30%");
});
