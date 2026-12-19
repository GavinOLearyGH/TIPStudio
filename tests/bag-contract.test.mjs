import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {BAG_KEY, parseBag, exportBag, normalizeClub} from "../bag.mjs";
const read=p=>JSON.parse(readFileSync(new URL("../docs/bag-contract/"+p,import.meta.url),"utf8"));
const schema=read("bag-v1.schema.json"),example=read("fixtures/example-bag.json");

test("draft is a separately versioned prospective contract, not a runtime migration",()=>{
 assert.equal(BAG_KEY,"tipstudio.bag.v1");
 assert.equal(schema.properties.schemaVersion.const,"1.0.0");
 assert.equal(example.schemaVersion,"1.0.0");
 assert.equal(example.contract,"tipstudio.bag");
 assert.throws(()=>parseBag(JSON.stringify(example)),"Legacy reader must not misinterpret the draft version");
 const legacy=[normalizeClub({type:"Wedge",name:"Wedge",brand:"Combined brand/model",lie:"2 upright",loft:"maybe 54"},"legacy")];
 assert.deepEqual(parseBag(exportBag(legacy)),legacy);
 assert.equal(JSON.parse(exportBag(legacy)).version,1);
});

test("synthetic draft fixture preserves active and retired identities, unknowns, and original legacy fields",()=>{
 const ids=new Set(example.clubs.map(c=>c.id));
 assert.equal(ids.size,example.clubs.length);
 assert.deepEqual(new Set(example.clubs.map(c=>c.status)),new Set(["active","retired"]));
 const active=example.clubs.find(c=>c.id==="example-iron-7");
 assert.equal(active.manufacturer,null);
 assert.equal(active.model,null);
 assert.equal(active.specifications.loft.unit,"deg");
 assert.equal(active.specifications.length.unit,"in");
 const legacy=example.clubs.find(c=>c.id==="example-legacy-wedge");
 assert.equal(legacy.legacyFields.lie,"2 upright");
 assert.equal(legacy.legacyFields.brand,"Combined brand/model");
 assert.equal(legacy.specifications,undefined);
});

test("draft measurements keep unlike yardages separate, with valid links and source semantics",()=>{
 const ids=new Set(example.clubs.map(c=>c.id)),observationIds=new Set();
 assert.deepEqual(new Set(example.measurements.map(m=>m.type)),new Set(["carry","total","on_course","source_defined"]));
 for(const m of example.measurements){
  assert.ok(ids.has(m.clubId),"No orphan measurements");
  assert.ok(!observationIds.has(m.id),"Unique observation IDs");observationIds.add(m.id);
  assert.ok(Number.isFinite(m.value)&&m.value>=0);
  assert.ok(["yd","m"].includes(m.unit));
  assert.ok(m.source.kind&&m.statistic);
  if(m.type==="source_defined")assert.ok(m.source.originalMetric&&m.source.isEstimate===true);
 }
 assert.equal(example.measurements.find(m=>m.type==="on_course").measuredOn,null);
});
