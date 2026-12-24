// Lessons and lecture titles. Change a title here when you add a lecture.
const SUBJECTS = [
 {id:"pharmacology", name:"Pharmacology", color:"#b4235a", lectures:Array.from({length:11},(_,i)=>["CNS Stimulants","Anxiolytics and Hypnotics","Antipsychotics","Antidepressants","Epilepsy and Antiepileptic Drugs"][i]||{9:"Diuretics"}[i]||"Lecture "+(i+1))},
 {id:"biopharm", name:"Biopharmaceutics", color:"#0f766e", lectures:[]},
 {id:"clinical", name:"Clinical Pharmacy", color:"#1d4ed8", lectures:[]},
 {id:"orgchem", name:"Org. Pharmaceutical Chemistry", color:"#6d28d9", lectures:[]},
 {id:"health", name:"Public Health", color:"#a15c07", lectures:[]}
];
