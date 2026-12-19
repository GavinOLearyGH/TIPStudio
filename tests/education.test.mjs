import {test} from "node:test";
import assert from "node:assert/strict";
import {EDUCATION_VERSION,categories,lessons,sources,findCategory,findLesson,lessonsIn,searchLessons} from "../education.mjs";
test("versioned library, 24 unique lessons across four stable categories",()=>{
 assert.equal(EDUCATION_VERSION,"1.0.0");
 assert.deepEqual(categories.map(c=>c.id),["specifications","fitting","build-your-bag","care"]);
 assert.deepEqual(categories.map(c=>lessonsIn(c.id).length),[8,6,6,4]);
 assert.equal(lessons.length,24);
 assert.equal(new Set(lessons.map(l=>l.id)).size,24);
 for(const l of lessons){
  assert.match(l.id,/^[a-z0-9-]+$/);
  assert.ok(findCategory(l.category));
  assert.equal(findLesson(l.id),l);
  assert.equal(l.sections.length,4);
  assert.ok(l.sections.every(s=>typeof s==="string"&&s.trim().length>=30));
  assert.ok(l.title&&l.description&&l.keywords);
  assert.ok(l.refs.length&&l.refs.every(r=>Object.hasOwn(sources,r)));
  assert.ok(l.related!==l.id&&findLesson(l.related));
  assert.ok([null,"bag","workshop"].includes(l.action));
 }
 assert.equal(findLesson("missing"),undefined);
 assert.equal(findCategory("missing"),undefined);
});
test("references use explicit secure external pages",()=>{
 for(const [id,source] of Object.entries(sources)){
  assert.ok(source.title);
  const url=new URL(source.url);assert.equal(url.protocol,"https:");
  assert.ok(lessons.some(l=>l.refs.includes(id)));
 }
});
test("all six original specification definitions retained verbatim",()=>{
 const prior={
  loft:"The angle of the clubface. Loft is one factor in launch; the effective loft at impact also depends on the way the club is delivered.",
  lie:"The angle between the shaft and the ground when the club is in its reference position. Lie can influence how the face is oriented at impact.",
  length:"The measured length of the assembled club. Record the measurement and units rather than assuming a standard.",
  swingweight:"A measure of how a club's weight is distributed about a reference point, rather than its total weight. Record the value if it has been measured.",
  "shaft-flex":"Record the shaft model, material and labelled flex. Flex labels can differ between manufacturers.",
  grip:"Record the grip model and size. The grip is the part of the club you hold and can affect feel."
 };
 for(const [id,definition] of Object.entries(prior))assert.ok(findLesson(id).sections[0].startsWith(definition));
});
test("search ranks terms and natural-language keywords; no untrusted HTML or false matches",()=>{
 for(const [q,id] of [["What is loft?","loft"],["LIE ANGLE","lie"],["carry distance","carry-total"],["14 clubs","fourteen-clubs"],["swing weight","swingweight"],["gap wedges","wedge-lofts"],["shaft flex","shaft-flex"],["bounce grind","wedge-bounce-grind"],["clean grips","cleaning"],["graphite","shaft-flex"]]){
  assert.equal(searchLessons(q)[0]?.id,id,q);
 }
 for(const q of ["","  ","what is the","unicorn","<img src=x onerror=alert(1)>","loft unicorn"])assert.deepEqual(searchLessons(q),[]);
 assert.deepEqual(searchLessons("LoFt!").map(l=>l.id),searchLessons("loft").map(l=>l.id));
 assert.deepEqual(searchLessons("shaft").map(l=>l.id),searchLessons("shaft").map(l=>l.id));
});
test("distance types and fitting boundaries remain explicit",()=>{
 const distance=findLesson("carry-total").sections.join(" ");
 assert.match(distance,/on-course shot distance/i);
 assert.match(distance,/type, units, source and date/);
 assert.match(distance,/never infer carry/i);
 assert.match(findLesson("distance-gapping").sections.join(" "),/consistent measurement type/i);
 assert.match(findLesson("shaft-flex").sections.join(" "),/not describe how a golfer will respond/);
});
