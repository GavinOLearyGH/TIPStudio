// TIPStudio Equipment Education Library 1.0.0 — original editorial content.
// Local, static reference content; no network calls or personal data.
export const EDUCATION_VERSION="1.0.0";
export const categories=[
 {id:"specifications",title:"Club Specifications",description:"Loft, lie, shafts, grips and how a club is built."},
 {id:"fitting",title:"Understanding Fitting",description:"Understand measurements, ball flight and fitting decisions."},
 {id:"build-your-bag",title:"Build Your Bag",description:"Choose club roles and understand distance gaps."},
 {id:"care",title:"Care & Maintenance",description:"Look after your equipment and recognise when it needs attention."}
];
export const sources={
 glossary:{title:"GolfWorks — Clubmaking glossary",url:"https://www.golfworks.com/glossary/"},
 balance:{title:"GolfWorks — Swingweight scale instructions",url:"https://www.golfworks.com/content/PDFs/Tool_Instructions/NESC.pdf"},
 fitting:{title:"PING — Fitting overview",url:"https://ping.com/en-us/fitting"},
 static:{title:"PING — Colour code fitting chart",url:"https://ping.com/en-us/fitting/color-code-chart"},
 trackman:{title:"TrackMan — Launch monitor parameters",url:"https://www.trackman.com/blog/40-trackman-parameters"},
 carry:{title:"TrackMan — What is carry?",url:"https://www.trackman.com/blog/what-is-carry"},
 wedges:{title:"Vokey — Wedge loft, bounce and grind",url:"https://www.vokey.com/nav/loft-bounce-and-grinds.aspx"},
 wedgeFit:{title:"Vokey — Wedge fitting FAQ",url:"https://www.vokey.com/blog/b/vokey-blog/posts/wedge_2d00_fitting_2d00_faq"},
 rules:{title:"USGA — Rules: clubs",url:"https://www.usga.org/content/usga/home-page/rules-hub/topics/clubs.html"},
 equipment:{title:"USGA — Equipment rules: clubs",url:"https://www.usga.org/equipment-standards/equipment-rules-2019/equipment-rules/part-1-rule-1.html"},
 gripCare:{title:"Golf Pride — Grip care",url:"https://golfpride.com/us/en-us/grip-academy/grip-care.html"}
};
const spec="specifications",fit="fitting",build="build-your-bag",care="care";
// Four sections: definition, significance, golfer's experience, practical next step.
function lesson(category,id,title,description,keywords,sections,refs,related,action){
 return {category,id,title,description,keywords,sections,refs,related,action};
}
export const lessons=[
 lesson(spec,"loft","Loft","How the clubface angle influences the shot.","degrees dynamic loft launch height spin clubface",
 ["The angle of the clubface. Loft is one factor in launch; the effective loft at impact also depends on the way the club is delivered.",
 "Loft helps determine the flight a club can produce, together with impact, speed and other conditions.",
 "Two clubs with the same number on the sole may have different lofts. A higher loft does not guarantee a particular height or distance.",
 "Record your club's actual or published loft and where it came from. Compare measured carry before deciding whether to change it."],["glossary","trackman"],"distance-gapping","bag"),
 lesson(spec,"lie","Lie","How the shaft angle relates to the sole and face.","lie angle upright flat toe heel direction degrees",
 ["The angle between the shaft and the ground when the club is in its reference position. Lie can influence how the face is oriented at impact.",
 "The way a lofted face is presented to the ball changes when the club is delivered toe-up or toe-down.",
 "A directional pattern may be influenced by lie, but alignment, strike, face angle and swing path also contribute.",
 "Record the measured lie or a manufacturer's stated adjustment. Ask a fitter to evaluate your actual delivery before bending a club."],["glossary","static"],"static-dynamic-fit","bag"),
 lesson(spec,"length","Length","Why club length is more than a factory label.","shaft length inches centimeters measurement posture reach",
 ["The measured length of the assembled club. Record the measurement and units rather than assuming a standard.",
 "Length changes the geometry of the club and can affect setup, strike and how the club feels in motion.",
 "A longer club may be harder for some golfers to strike consistently. The right length depends on how the golfer delivers it.",
 "Record measured length, units and measurement method if known. Use a fitting session to compare strike and comfort."],["glossary","static"],"static-dynamic-fit","bag"),
 lesson(spec,"swingweight","Swingweight","The difference between head feel and total mass.","swing weight balance head heavy light d2 c9 weight distribution",
 ["A measure of how a club's weight is distributed about a reference point, rather than its total weight. Record the value if it has been measured.",
 "Swingweight is useful for comparing balance across clubs, but cannot describe the entire feel of a club.",
 "Two clubs with the same swingweight can have different total mass, shaft weights and playing characteristics.",
 "Compare actual measurements and the way each club feels. Record the scale reading without treating it as a target everyone must match."],["glossary","balance"],"shaft-weight","bag"),
 lesson(spec,"shaft-flex","Shaft & flex","What a shaft label tells you — and what it doesn't.","graphite steel regular stiff senior extra stiff kick point bend profile shaft flex",
 ["Record the shaft model, material and labelled flex. Flex labels can differ between manufacturers. Flex describes resistance to bending; the distribution of stiffness along a shaft also matters.",
 "A shaft can influence timing, delivery and feel. Its flex label alone does not describe how a golfer will respond to it.",
 "There is no universal relationship between one printed flex grade and one swing speed; golfers can respond differently.",
 "Note the actual shaft model and flex. Compare strike, ball flight and feel with a fitter rather than buying by flex label alone."],["glossary","fitting"],"shaft-weight","bag"),
 lesson(spec,"grip","Grip","Why the size and condition of the handle matter.","grip size texture diameter rubber midsize jumbo hands",
 ["Record the grip model and size. The grip is the part of the club you hold and can affect feel.",
 "Grip diameter, texture and condition affect comfort and the security of your hold on the club.",
 "A grip that feels uncomfortable or slippery may cause you to adjust your hold. A size label cannot predict your ball flight.",
 "Check comfort, traction and wear on the clubs you own. Compare grip sizes in person if you are unsure."],["static","gripCare"],"grip-condition","bag"),
 lesson(spec,"shaft-weight","Shaft Weight","Separate shaft mass, whole-club weight and balance.","grams gram shaft heavy light total mass weight swingweight",
 ["Shaft weight describes the mass of a shaft. Published shaft weights may refer to an uncut component, not the finished club.",
 "Shaft mass contributes to overall club mass and can affect the balance of the assembled club.",
 "A lighter or heavier shaft may feel different during the swing; neither guarantees more speed or better control.",
 "Record the shaft specification and, if available, measured total club mass separately. Try alternatives with a fitter before making a change."],["glossary","balance","fitting"],"swingweight","bag"),
 lesson(spec,"adjustable-settings","Adjustable Club Settings","Know what the sleeve or weight setting changes.","adjustable hosel sleeve driver adapter movable weight settings",
 ["Some clubs have adjustable components that alter settings such as loft, lie or weight position.",
 "The effect of each setting depends on the club's particular adjustment system. Use the manufacturer's instructions.",
 "A setting change can alter how a club sits, feels or performs, but it will not automatically correct a swing pattern.",
 "Record the current setting and consult the manufacturer or a fitter before adjusting. Do not deliberately change performance settings during a round under the Rules of Golf."],["equipment","rules"],"loft","bag"),
 lesson(fit,"what-is-fitting","What Is Club Fitting?","Learn what happens before a change is recommended.","fitter fit session custom testing appointment fitting",
 ["Club fitting is an evaluation of the golfer, existing equipment and possible alternatives using observations, testing and feedback.",
 "A meaningful fitting starts with the actual shots and needs of the golfer, rather than a specific product to sell.",
 "You may learn that your current equipment works well, that a small adjustment is appropriate, or that another option is worth testing.",
 "Bring your current clubs and describe the shots you want to improve. Ask what was measured, why a change is proposed and how it compared with your baseline."],["fitting","wedgeFit"],"shot-patterns",null),
 lesson(fit,"static-dynamic-fit","Static and Dynamic Fitting","Why measurements at rest are only a starting point.","static dynamic height wrist floor lie impact delivery fitting",
 ["Static fitting uses dimensions taken without a swing. Dynamic fitting observes what happens when you actually hit shots.",
 "Body dimensions can suggest starting options; strike, delivery and results help test them.",
 "Golfers with similar measurements may deliver the club differently and prefer different specifications.",
 "Treat a fitting chart as a starting point, not a prescription. Ask how the proposed fit performs when you swing normally."],["static","fitting"],"what-is-fitting",null),
 lesson(fit,"shot-patterns","Shot Patterns & Strike","Compare typical results, not a single perfect shot.","dispersion strike pattern face mishit consistency sample baseline",
 ["A shot pattern describes the spread of a group of shots, including where they finish and how consistently the club is struck.",
 "A single great shot cannot show how reliably a club works. Similar testing conditions help make comparisons meaningful.",
 "A club that produces a longer best shot may leave you with less predictable distances or direction overall.",
 "Compare several representative shots with each option. Note your typical result, range and misses, not just the longest shot."],["fitting","trackman"],"launch-monitor",null),
 lesson(fit,"launch-monitor","Launch Monitor Numbers","Use speed, launch and spin as clues, not targets.","trackman launch monitor ball speed club speed smash factor spin angle apex data",
 ["Launch monitors measure or estimate aspects of club delivery, ball launch and flight. Available readings depend on the device and setup.",
 "Ball speed, launch angle and spin help describe the resulting shot; they should be considered together with strike and direction.",
 "Different combinations of speed, launch and spin can produce useful shots. Numbers that suit another golfer may not suit you.",
 "Ask which readings were measured or calculated, what conditions were used and how the numbers relate to your baseline."],["trackman","fitting"],"carry-total",null),
 lesson(fit,"carry-total","Carry, Total & On-Course Distance","Keep different distance measurements separate.","carry total roll bounce yardage yards metres meters gps distance trackman arccos garmin golf pad shot scope",
 ["Carry describes flight before landing; total distance includes the subsequent bounce and roll. Some launch monitors calculate carry to a reference elevation and estimate total. On-course shot distance is a separate observation.",
 "Wind, elevation, turf, lie, strike and measurement methods can change recorded distances. Different numbers are not necessarily contradictory.",
 "A course-tracking distance taken from where a shot started to where the ball stopped should not automatically be treated as carry.",
 "Label each distance with its type, units, source and date. Compare like with like; never infer carry by subtracting an assumed amount of roll."],["trackman","carry"],"distance-gapping",null),
 lesson(fit,"fit-or-swing","Equipment or Technique?","Recognise when the next step is coaching rather than a new club.","swing lessons coaching technique equipment buy replace fault",
 ["Equipment fit and swing technique both influence how a shot is produced. A fitting evaluates equipment; coaching develops the golfer's skills.",
 "Changing a club without understanding the pattern may introduce new variables instead of resolving the original issue.",
 "A persistent miss might involve delivery, contact, setup, equipment or several factors at once.",
 "Start with your current club and a repeatable observation. Ask a fitter and, where appropriate, a golf instructor to help identify what is worth working on."],["fitting","trackman"],"shot-patterns",null),
 lesson(build,"club-roles","The Roles of Your Clubs","Understand the different jobs a club can do.","driver fairway wood hybrid iron wedge putter club types beginner",
 ["A bag can contain drivers, fairway woods, hybrids, irons, wedges and a putter. Each design offers different ways to play a shot.",
 "The useful mix depends on the distances, lies and shot types you encounter, not on possessing every club number.",
 "Two golfers with different club combinations can cover the same situations. A familiar, reliable club may be more useful than a rarely used alternative.",
 "List the clubs you already play and the jobs they do. Identify any shot you regularly face without a comfortable option."],["glossary","fitting"],"long-game-options","bag"),
 lesson(build,"fourteen-clubs","The 14-Club Limit","Know the rule — and why fewer clubs can be enough.","usga rule 4 14 fourteen maximum clubs number competition",
 ["Under the Rules of Golf, a player may start a round with no more than 14 clubs and may not have more than 14 during it.",
 "The rule limits clubs used for a round, not the number of clubs you own.",
 "You do not need 14 clubs to start playing. A smaller selection can cover the shots you encounter while you learn.",
 "Count the clubs you take onto the course. Keep any spare or alternative equipment separate from the playing selection."],["rules"],"club-roles","bag"),
 lesson(build,"distance-gapping","Distance Gapping","Find overlap or missing distances between clubs.","gap gapping yardage carry distances overlap chart spacing",
 ["Distance gapping means comparing typical distances between clubs, using a consistent measurement type and method.",
 "A useful set provides options for the shots a golfer encounters. Equal loft steps do not guarantee equal distance steps.",
 "Two clubs with similar carry may cover different lies or trajectories, so overlap is a clue to investigate rather than a reason to remove one.",
 "Record representative carry readings under comparable conditions. Consider their spread and on-course usefulness before deciding whether a gap needs attention."],["trackman","carry","wedgeFit"],"carry-total","bag"),
 lesson(build,"wedge-lofts","Wedge Loft Spacing","See how the scoring clubs fit together.","wedges pitching gap sand lob pw gw sw lw loft degrees spacing",
 ["Wedge lofts are the face angles of your scoring clubs. Names and stamped lofts may vary between sets and standalone wedges.",
 "Your highest-lofted iron and each wedge need to be considered together to understand the available approach distances.",
 "A large spacing in loft may create a distance gap, but ball flight, club design and technique also shape the result.",
 "Write down the lofts you have, including your pitching wedge. Test typical full and partial shots before comparing options."],["wedges","wedgeFit"],"distance-gapping","bag"),
 lesson(build,"wedge-bounce-grind","Wedge Bounce & Grind","Understand how the sole interacts with turf and sand.","bounce grind sole turf sand bunker tight lies leading edge wedges",
 ["Bounce describes the sole geometry that helps resist digging. A grind changes parts of the sole's shape and how it interacts with the ground.",
 "Effective turf interaction depends on the sole, the way the club is delivered, face orientation and the surface.",
 "Different designs can suit different shots and conditions; a stamped bounce angle alone does not tell you how the entire sole will behave.",
 "Try your current wedges from the lies you actually play. Discuss turf, sand and technique with a fitter rather than choosing a sole by a single number."],["wedges","wedgeFit"],"wedge-lofts",null),
 lesson(build,"long-game-options","Long Irons, Hybrids & Fairway Woods","Compare long-game options for the shots you face.","hybrid rescue utility long iron fairway wood 3 wood 5 wood 7 wood",
 ["Long irons, hybrids and fairway woods use different head designs and lengths to produce long shots.",
 "They can differ in launch, strike consistency, flight and usefulness from various lies, even when their lofts are similar.",
 "One option may work better off a tee and another from the fairway or rough. The best comparison is how each functions for your game.",
 "Test representative shots from relevant lies. Compare carry, dispersion, confidence and whether each club fills a useful role."],["glossary","fitting","trackman"],"distance-gapping",null),
 lesson(care,"grip-condition","Grip Condition","Recognise wear, loss of traction and damage.","grip worn wear slippery smooth hardened tacky cracks regrip replacement",
 ["Grip condition describes the state of the material and the surface you hold.",
 "Wear, dirt and age can change grip feel and traction.",
 "If a grip slips, feels hardened or is damaged, it may be difficult to hold the club comfortably and securely.",
 "Clean according to the maker's instructions and inspect after drying. If traction remains poor or the material is damaged, ask about replacement."],["gripCare"],"grip",null),
 lesson(care,"cleaning","Cleaning Your Clubs","Keep faces, grips and components in good condition.","clean wash grooves brush soap water dirt dry face",
 ["Routine cleaning removes dirt and moisture left on clubfaces, soles and grips after play.",
 "Clean surfaces are easier to inspect. Dirt in face grooves and contamination on a grip may affect the club's interaction with ball or hands.",
 "A club that is kept clean makes it easier to notice wear or damage before the next round.",
 "Follow the club and grip makers' cleaning instructions. Use gentle, non-abrasive methods, avoid soaking joints and dry everything before storing."],["gripCare","glossary"],"storage",null),
 lesson(care,"storage","Storing Your Equipment","Protect your clubs between rounds.","storage rust moisture heat cold bag car trunk travel dry",
 ["Storage refers to the conditions in which your equipment is kept between uses.",
 "Moisture, extreme temperatures and poorly protected contact between clubs can contribute to deterioration.",
 "Wet clubs left in a closed bag or repeatedly exposed to harsh conditions can be harder to keep in good condition.",
 "Dry clubs and the bag before storage, keep them in a suitable dry place and follow the manufacturer's storage guidance."],["gripCare"],"inspection",null),
 lesson(care,"inspection","Inspecting Clubs & When to Seek Repair","Know when an issue needs a workshop rather than guesswork.","repair loose head shaft crack bent ferrule rattle restoration damage inspection",
 ["Inspection means looking for visible damage, movement, wear or unexpected changes in a club.",
 "A loose head, cracked shaft or other structural damage is different from ordinary cosmetic wear.",
 "An unexpected change in feel, sound or visible condition may mean the club needs assessment; it cannot establish the cause by itself.",
 "Stop using a club with suspected structural damage. Describe what you noticed to a qualified repairer and let them assess it before play."],["glossary","equipment"],"grip-condition","workshop")
];
export const findCategory=id=>categories.find(c=>c.id===id);
export const findLesson=id=>lessons.find(l=>l.id===id);
export const lessonsIn=id=>lessons.filter(l=>l.category===id);
const stopwords=new Set(["a","an","the","is","are","what","how","does","do","i","my","of","to","and","for","in","with"]);
const normalize=s=>String(s??"").normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
export function searchLessons(query){
 const normalized=normalize(query),words=normalized.split(" ").filter(w=>w&&!stopwords.has(w));
 if(!words.length)return [];
 return lessons.map((item,index)=>{
  const title=normalize(item.title),keywords=normalize(item.keywords),description=normalize(item.description),category=normalize(findCategory(item.category).title),body=normalize(item.sections.join(" "));
  const fields=[title,keywords,description,category,body];
  const score=words.reduce((total,word)=>{
   const field=fields.findIndex(f=>f.split(" ").some(token=>token===word||(word.length>=4&&token.startsWith(word))));
   return field===-1?-1000:total+[12,6,4,2,1][field];
  },0)+(title===normalized?40:0);
  return {item,score,index};
 }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.index-b.index).map(r=>r.item);
}
