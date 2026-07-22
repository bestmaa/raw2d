# Group2D

Ye Group2D ka Hinglish readme hai. Iska focus grouped transforms hai, aur yahan usko simple practical language me samjhaya gaya hai.

## Iska Kaam

Group2D Raw2D ke modular engine me ek clear responsibility rakhta hai. Isse code readable rehta hai, renderer pipeline transparent rehti hai, aur feature ko alag module ki tarah maintain karna easy hota hai.

## Kab Use Karein

Jab aap Raw2D project me grouped transforms se related kaam kar rahe ho, tab is doc ko reference ki tarah use karein. Agar exact API detail chahiye to English file bhi saath me available hai.

## Important Notes

- Objects data aur behavior rakhte hain; drawing renderer ka kaam hai.
- Canvas stable reference renderer hai.
- WebGL batch-first performance path hai.
- Ek object ka ek hi scene ya group parent ho sakta hai. Reparent karne se pehle current parent se `remove()` karein.
- `Group2D` indirect cycles reject karta hai, isliye render pipeline recursive loop me nahi phasti.
- Code examples me API names English me hi rakhe gaye hain.

## English Reference

Detailed English version: `docs/Group2D.md`
