/* AWS Technical Essentials & Creating Cloud Solutions — js/content.js
   Active language, active course, and content assembly (lessons = order + texts + scenes).
   Classic script (not a module): top-level declarations are shared across the js/*.js files,
   which must be loaded in this order: geometry → content → renderer → ui. */
/* ---------- language + content ---------- */
let LANG=window.K8S_LANG||(()=>{try{const v=localStorage.getItem('k8s-lang');if(v==='en'||v==='km')return v}catch(e){}return (navigator.language||'en').toLowerCase().startsWith('km')?'km':'en'})();
const TX=()=>window.TXT[LANG],tl=k=>(TX().lbl[k]??k),U_=k=>TX().ui[k];
const S=window.buildScenes({node,nodes,pod,blk,cp,users,kub,SV,ING,at,tl});
let COURSE=(window.COURSES&&window.COURSES.essentials)||{id:'essentials',tab:'learn',titleKey:'courseEss',modsKey:'mods',lessonsKey:'LESSON_ORDER',quizzesKey:'QUIZ_ORDER'};
const COURSE_LIST_=()=>window.COURSE_LIST||[COURSE];
const CMODS=(c=COURSE)=>(TX()[c.modsKey]||TX().mods||[]);
const CLESSONS=(c=COURSE)=>(window[c.lessonsKey]||[]);
const CQIDS=(c=COURSE)=>(window[c.quizzesKey]||[]);
const courseForLesson=id=>COURSE_LIST_().find(c=>(window[c.lessonsKey]||[]).includes(id))||null;
const courseForQuiz=id=>COURSE_LIST_().find(c=>(window[c.quizzesKey]||[]).includes(id))||null;
let L=[];
function buildL(){L=CLESSONS().filter(id=>TX().les[id]&&S[id]).map(id=>{const sc=S[id],tx=TX().les[id];return{id,mod:sc.mod,min:sc.min,lvl:TX().lv[sc.lvl],title:tx.t,lede:tx.lede,ml:tx.ml,goals:tx.goals,steps:sc.steps.map((st,i)=>({...tx.steps[i],c:(TX().cap||{})[id]?.[i],k:st.k,cmd:st.cmd,s:st.s}))}})}
function setCourse(c){if(c&&c.id!==COURSE.id){COURSE=c;buildL();return true}return false}
buildL();
const MODC=['#cfe1f6','#d1e9c2','#fcd4ad','#f1c3bd','#e2d6f4','#f6e7b4','#d0ecea'];
