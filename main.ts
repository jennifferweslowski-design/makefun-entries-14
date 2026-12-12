// When the Mountain Calls - an original ASCII roguelike.
// Running this file writes a self-contained, playable game to
// /output/index.html. Open it in a desktop browser and play with
// the arrow keys or WASD. No external assets; all art is ASCII.
import { mkdirSync, writeFileSync } from "node:fs";

const gameScript = String.raw`
"use strict";
// Seeded RNG so every run of a seed is the same mountain.
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;
  let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;
  return((t^t>>>14)>>>0)/4294967296}}
const seed = Number(new URLSearchParams(location.search).get("seed"))
  || Math.floor(Math.random()*1e9);
const rnd = mulberry32(seed);
const ri = n => Math.floor(rnd()*n);
const pick = arr => arr[ri(arr.length)];

const W=54,H=26;               // one region on screen
const REGIONS_X=3,REGIONS_Y=3; // nine connected regions
const regionNames=[["Pine Gate","Scree Shelf","Goat Steps"],
  ["Frozen Tarn","Wind Col","Old Shrine"],
  ["Ember Hollow","Knife Ridge","Summit Cairn"]];
const quests=[
  {kind:"relic", verb:"recover the Sun Relic", glyph:"*"},
  {kind:"curse", verb:"break the curse at the black stone", glyph:"&"},
  {kind:"beast", verb:"drive out the beast of the pass", glyph:"B"}];
const quest = pick(quests);
// The quest target lives in a far region; the clue tells the truth.
const targetRegion={x:2,y:ri(3)};
const clueDir = targetRegion.y===0?"north-east":targetRegion.y===1?"east":"south-east";

// Gear is the decision engine: you can carry two tools, no more.
const gearPool=[
  {glyph:"/",name:"ice axe",desc:"climb ice walls ^ and hit harder"},
  {glyph:"o",name:"storm lantern",desc:"see through fog and scare wolves"},
  {glyph:"=",name:"rope coil",desc:"cross chasms ~ safely"},
  {glyph:"+",name:"herb bundle",desc:"press H to heal 4 HP"},
  {glyph:"!",name:"ember flask",desc:"press F to burn an adjacent foe"},
  {glyph:"[",name:"hide cloak",desc:"take 1 less damage from cold and bites"}];
const regions={};
function key(x,y){return x+","+y}
function makeRegion(rx,ry){
  const grid=[];
  for(let y=0;y<H;y++){grid.push([]);
    for(let x=0;x<W;x++){
      const edge=x===0||y===0||x===W-1||y===H-1;
      grid[y].push(edge?"#":(rnd()<0.10?"#":rnd()<0.05?"^":rnd()<0.03?"~":"."));
    }}
  // Carve a guaranteed path so the region is always crossable.
  let cx=2,cy=H>>1;
  while(cx<W-3){grid[cy][cx]=".";cx++;if(rnd()<0.4)cy=Math.max(2,Math.min(H-3,cy+ri(3)-1));}
  // Doors on each side that has a neighbour region.
  if(rx>0)grid[H>>1][0]="+";
  if(rx<REGIONS_X-1)grid[H>>1][W-1]="+";
  if(ry>0)grid[0][W>>1]="+";
  if(ry<REGIONS_Y-1)grid[H-1][W>>1]="+";
  const foes=[];
  const foeKinds=[{g:"w",name:"wolf",hp:3,dmg:1},{g:"g",name:"goblin",hp:4,dmg:1},
    {g:"T",name:"troll",hp:8,dmg:2}];
  const foeCount=2+rx+ry;
  for(let i=0;i<foeCount;i++){
    const f=Object.assign({},pick(foeKinds));
    f.x=3+ri(W-6);f.y=2+ri(H-4);foes.push(f);
  }
  const loot=[];
  if(rnd()<0.85)loot.push(Object.assign({},pick(gearPool),{x:3+ri(W-6),y:2+ri(H-4)}));
  let shrine=null;
  if(rx===targetRegion.x&&ry===targetRegion.y)
    shrine={x:W-6,y:3+ri(H-6),glyph:quest.glyph};
  return {grid,foes,loot,shrine,visited:false};
}
for(let y=0;y<REGIONS_Y;y++)for(let x=0;x<REGIONS_X;x++)
  regions[key(x,y)]=makeRegion(x,y);

const player={rx:0,ry:1,x:3,y:H>>1,hp:12,maxHp:12,gear:[],turns:0};
let phase="out"; // "out" to the quest, "back" through the changed pass
let log=["The mountain calls. Quest: "+quest.verb+".",
  "A weathered clue-stone reads: what you seek lies "+clueDir+".",
  "Carry at most two tools. Choose what the mountain demands."];
let over=false,won=false;

function region(){return regions[key(player.rx,player.ry)]}
function has(name){return player.gear.some(g=>g.name===name)}
function say(s){log.push(s);if(log.length>6)log.shift()}
function tileAt(x,y){return region().grid[y][x]}

function damage(n,why){
  if(has("hide cloak")&&n>0)n=Math.max(0,n-1);
  player.hp-=n;
  if(player.hp<=0){over=true;say("You die on the pass. "+why+" Death ends the run.")}
}
function foeTurn(){
  for(const f of region().foes){
    const dx=Math.sign(player.x-f.x),dy=Math.sign(player.y-f.y);
    const dist=Math.abs(player.x-f.x)+Math.abs(player.y-f.y);
    if(dist===1){
      // Tactical choice: a lantern keeps wolves at bay, so you can
      // hold a doorway; without one you must trade blows or flee.
      if(f.g==="w"&&has("storm lantern")){say("The wolf shies from your lantern.");continue}
      say("The "+f.name+" hits you for "+f.dmg+".");
      damage(f.dmg,"The "+f.name+" got you.");
      if(over)return;
    }else if(dist<9){
      const nx=f.x+dx,ny=f.y+dy;
      if(tileAt(nx,f.y)===".")f.x=nx;else if(tileAt(f.x,ny)===".")f.y=ny;
    }
  }
}
function tryMove(dx,dy){
  if(over)return;
  player.turns++;
  let nx=player.x+dx,ny=player.y+dy;
  // Crossing a door moves to the neighbouring region.
  if(nx<0||ny<0||nx>=W||ny>=H||tileAt(nx,ny)==="+"){
    const nrx=player.rx+(nx>=W?1:nx<0?-1:0);
    const nry=player.ry+(ny>=H?1:ny<0?-1:0);
    if(nrx<0||nry<0||nrx>=REGIONS_X||nry>=REGIONS_Y)return;
    player.rx=nrx;player.ry=nry;
    player.x=nx>=W?1:nx<0?W-2:player.x;
    player.y=ny>=H?1:ny<0?H-2:player.y;
    const r=region();
    if(!r.visited){r.visited=true;
      say("You enter "+regionNames[player.ry][player.rx]+".");}
    foeTurn();render();return;
  }
  const foe=region().foes.find(f=>f.x===nx&&f.y===ny);
  if(foe){
    const dmg=has("ice axe")?3:2;
    foe.hp-=dmg;say("You strike the "+foe.name+" for "+dmg+".");
    if(foe.hp<=0){region().foes.splice(region().foes.indexOf(foe),1);
      say("The "+foe.name+" falls.");}
    foeTurn();render();return;
  }
  const t=tileAt(nx,ny);
  if(t==="#"){say("Rock blocks the way.");render();return}
  if(t==="^"&&!has("ice axe")){
    say("Ice wall. Without an ice axe you slide back, bruised.");
    damage(1,"The ice took its toll.");foeTurn();render();return}
  if(t==="~"&&!has("rope coil")){
    say("A chasm. Without rope you leap - and land badly.");
    damage(2,"The chasm was wider than it looked.");}
  player.x=nx;player.y=ny;
  // Pick up gear, swapping when both hands are full.
  const li=region().loot.findIndex(g=>g.x===nx&&g.y===ny);
  if(li>=0){
    const g=region().loot[li];
    if(player.gear.length<2){player.gear.push(g);region().loot.splice(li,1);
      say("Took the "+g.name+": "+g.desc+".");}
    else say("Your hands are full ("+player.gear.map(x=>x.name).join(", ")+
      "). Press X to drop the first tool for the "+g.name+".");
  }
  // Reach the quest target, then the pass changes for the way back.
  const s=region().shrine;
  if(s&&s.x===nx&&s.y===ny&&phase==="out"){
    phase="back";
    say("Done: you "+quest.verb+". Now get back west to Pine Gate.");
    say("A storm rolls in - the pass is not the one you crossed.");
    for(const k in regions){const r=regions[k];
      for(let i=0;i<14;i++){const gx=2+ri(W-4),gy=2+ri(H-4);
        if(r.grid[gy][gx]===".")r.grid[gy][gx]=pick(["^","~","#"]);}
      r.foes.push({g:"w",name:"storm wolf",hp:3,dmg:1,x:3+ri(W-6),y:2+ri(H-4)});}
  }
  if(phase==="back"&&player.rx===0&&player.ry===1&&player.x<=2){
    over=true;won=true;
    say("You return through the changed pass, quest complete. The mountain lets you go.");
  }
  foeTurn();render();
}
function render(){
  const r=region();
  const fog=!has("storm lantern");
  let out="";
  for(let y=0;y<H;y++){let row="";
    for(let x=0;x<W;x++){
      let ch=r.grid[y][x];
      const loot=r.loot.find(g=>g.x===x&&g.y===y);
      if(loot)ch=loot.glyph;
      if(r.shrine&&r.shrine.x===x&&r.shrine.y===y)ch=r.shrine.glyph;
      const foe=r.foes.find(f=>f.x===x&&f.y===y);
      if(foe)ch=foe.g;
      if(player.x===x&&player.y===y)ch="@";
      if(fog&&Math.abs(x-player.x)+Math.abs(y-player.y)>11&&ch!=="@")ch=" ";
      row+=ch;
    }out+=row+"\n";}
  const gear=player.gear.length?player.gear.map(g=>g.glyph+" "+g.name).join("  "):"(empty hands)";
  document.getElementById("game").textContent=out;
  document.getElementById("status").textContent=
    regionNames[player.ry][player.rx]+"  HP "+player.hp+"/"+player.maxHp+
    "  Turn "+player.turns+"  Seed "+seed+"\nGear: "+gear+
    "\nQuest: "+quest.verb+(phase==="back"?" - now return west to Pine Gate":"")+
    "\nMove: arrows/WASD  Wait: .  Heal: H  Ember flask: F  Drop tool: X  New seed: R"+
    "\nLegend: @ you  # rock  ^ ice (needs axe)  ~ chasm (needs rope)  + door  w/g/T foes";
  document.getElementById("log").textContent=log.join("\n");
  if(over)document.getElementById("log").textContent+=
    "\n"+(won?"*** You win. Press R for a new mountain. ***":"*** You died. Press R to try a new seed. ***");
}
addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();
  if(k==="r"){location.search="?seed="+Math.floor(Math.random()*1e9);return}
  if(over)return;
  if(k==="arrowup"||k==="w")tryMove(0,-1);
  else if(k==="arrowdown"||k==="s")tryMove(0,1);
  else if(k==="arrowleft"||k==="a")tryMove(-1,0);
  else if(k==="arrowright"||k==="d")tryMove(1,0);
  else if(k==="."){player.turns++;say("You wait, watching the pass.");foeTurn();render()}
  else if(k==="h"){
    const i=player.gear.findIndex(g=>g.name==="herb bundle");
    if(i>=0){player.gear.splice(i,1);player.hp=Math.min(player.maxHp,player.hp+4);
      say("You chew the herbs and recover 4 HP.");foeTurn();render()}
    else say("No herb bundle in your gear.");render();
  }
  else if(k==="f"){
    const i=player.gear.findIndex(g=>g.name==="ember flask");
    const foe=region().foes.find(f=>Math.abs(f.x-player.x)+Math.abs(f.y-player.y)===1);
    if(i>=0&&foe){player.gear.splice(i,1);foe.hp-=5;
      say("Ember flask! The "+foe.name+" burns for 5.");
      if(foe.hp<=0){region().foes.splice(region().foes.indexOf(foe),1);say("It falls, smoking.")}
      foeTurn();}
    else say("No ember flask, or nothing close enough to burn.");
    render();
  }
  else if(k==="x"&&player.gear.length){
    const dropped=player.gear.shift();
    region().loot.push(Object.assign({},dropped,{x:player.x,y:player.y}));
    say("Dropped the "+dropped.name+". Step onto the other tool to take it.");
    render();
  }
});
render();
`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>When the Mountain Calls</title>
<style>
body{background:#101418;color:#d8e2ea;font-family:ui-monospace,Menlo,Consolas,monospace;
display:flex;flex-direction:column;align-items:center;padding:16px}
h1{font-size:20px;letter-spacing:2px;margin:4px}
pre{line-height:1.15;font-size:15px;margin:6px}
#status{color:#9fd0a8;white-space:pre-wrap}
#log{color:#e8c98a;min-height:96px;white-space:pre-wrap}
</style></head><body>
<h1>WHEN THE MOUNTAIN CALLS</h1>
<pre id="status"></pre>
<pre id="game"></pre>
<pre id="log"></pre>
<script>${gameScript}</` + `script>
</body></html>`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/index.html", html, "utf-8");
console.log("Wrote /output/index.html (" + html.length + " bytes).");
console.log("Open it in a desktop browser; move with arrows or WASD.");
