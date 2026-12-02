# Lesson skeleton (shapes are exact; content is yours)

Study a finished lesson for craft before writing: `../igdisco-courses-visual/data/scenes.js` (`awsessentials`,
`ansiblenet`, `swtesting`), and their texts in that project's `i18n/en.js` / `i18n/km.js`.

## 1. Scene — `data/scenes.js`
Inside `window.buildScenes=function(H){ … return { … } }`, add an entry next to the others:
```js
lessonid:{min:7,lvl:'beg',mod:0,steps:[          // mod = module index 0–5
 {k:'context',cmd:'aws s3 mb s3://employee-photos-example-123456',   // cmd is optional, verified CLI only
  s:()=>({e:[                                      // e = elements
    sl('vpc',0,0,11,7,'blue','VPC'),               // slab (container): id,x,y,w,d,colour,label
    on('web',...cell(0,0,0,0),'orange','EC2',{ic:'srv',b:['running','ok']}),  // block standing on a slab
    blk('s3',...at(18,-6),'green','S3',{s:2.2,h:30,ic:'bucket'})              // free block at x,y
   ],
   f:[['web','s3',2],['web','s3',2,'bad']],        // f = animated flows: [from, to, packetCount, kind?]
                                                   //   kind omitted = normal request; 'heavy' = heavy request;
                                                   //   'hc' = health check (asks, answer comes back); 'bad' = failed/rejected
   l:[['web','vpc']]})},                           // l = plain links (no animation)
 /* … one entry per step … */
]},
```
A block's badge `b:[text, status]` shows a small tag under the label; status is `'ok'`, `'bad'` or omitted
(a `'bad'` badge turns red, and a health check aimed at it is answered "no"). Verify any other option by reading
`js/renderer.js` and `js/geometry.js` — when in doubt, copy how a finished lesson does it.
Helpers (top of `data/scenes.js`): `sl` slab, `on` block on a slab, `cell(X,Y,i,j)` grid position inside a slab,
`blk`, `node`, `pod`, `users`, `at(a,b)` coordinate helper, `tl('key')` translated label (from `i18n/labels.js`).
Block colours: `paper blue green orange yellow violet grey`. Icons: `cloud router bug check queue key gear bucket fn srv
pod box svc web api db cal loop term gauge globe log user lock link shield`.
Append the id to `window.LESSON_ORDER=[…]` (same file) in outline order.

## 2. Text — `i18n/en.js` and `i18n/km.js` (same structure in both)
Inside `les:{ … }`:
```js
lessonid:{t:'Exact outline title',lede:'One sentence promise.',
 ml:['Metric A','Metric B','Metric C','Metric D'],          // 4 metric tile labels
 goals:[['You will …',1],['You will …',3],['You will …',5],['You will …',6]],   // [text, stepNo], ≥4
 steps:[
  {n:'Tab name',h:'Headline',p:['Paragraph one.','Optional paragraph two.'],
   key:'Key idea (optional)', good:'Good to know (optional)', warn:'Watch out (optional)',
   m:['v1','v2','v3','v4'],                                 // same length as ml
   chg:[['+','what appeared in the diagram'],['-','what went away']]},
  /* … */
 ]}
```
Captions in `cap:{ … }` (same file): `lessonid:['caption for step 1', …]` — one per step.
Demo steps: EN tab name starts with `Demo` (≤16 chars, e.g. `Demo: Launch`).

## 3. Labels — `i18n/labels.js` (only if you use `tl('key')`)
Add the key to `en.lbl` AND `km.lbl` (identical key sets; Khmer values short).

## 4. References — `docs/course-references.md`
```
## lessonid
- <https://docs.aws.amazon.com/…> — what it verified (page really read)
- <https://docs.aws.amazon.com/…> — …
Not read / could not verify: …
```

## 5. Knowledge check — `data/quiz/mN.js` (last batch of a module)
Follow `data/quiz/m1.js` (placeholder in the final format):
`window.COURSEQUIZ.mN={id:'mN',module:N-1,q:[{id:'mN-01',ok:2,ref:'https://docs.aws.amazon.com/…',
en:{q:'…',o:['…','…','…','…'],e:'Explanation ≥40 chars'},km:{q:'…',o:[…],e:'…'}}, … ×5]}`
and add `'mN'` to `window.QUIZ_ORDER` in `data/scenes.js`.
