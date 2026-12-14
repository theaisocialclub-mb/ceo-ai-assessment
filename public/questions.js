/* ===== Question bank, shared by the form and the organiser view.
   Add new questions here: id, section, type, text, options, why (internal only, never shown to respondents). ===== */
window.SECTIONS=[
 {id:'about',title:'About you',intro:'A few details so we can prepare a relevant conversation.'},
 {id:'stand',title:'Where AI stands',intro:'Where your organisation is today. There are no right answers.'},
 {id:'prio',title:'Your priorities',intro:'What matters most to you and your leadership team.'},
 {id:'next',title:'Next steps',intro:'When and with whom you would like to move forward.'}
];
window.Q=[
 {id:'q1',sec:'about',type:'contact',text:'Your details',fields:[['name','Full name',1],['title','Title',0],['org','Organisation and sector',1]],why:'Who the client is and who signs'},
 {id:'q2',sec:'about',type:'single',cols:2,text:'What is the scale of your organisation (number of employees)?',opts:['Under 250','250 to 1,000','1,000 to 5,000','More than 5,000'],why:'Scale of the engagement; whether a cascade or AI Champions programme makes sense'},
 {id:'q3',sec:'stand',type:'multi',cols:2,text:'Which AI tools are officially approved in your organisation?',hint:'Select all that apply.',opts:['Microsoft Copilot','ChatGPT','Claude','Gemini','An internal tool','None',"I don't know"],excl:['None',"I don't know"],why:'Which tools the training is built on'},
 {id:'q4',sec:'stand',type:'single',text:'How is AI used in your organisation today?',opts:['No real use','Individuals experimenting on their own','A few teams use it regularly','Use cases live with measured results'],why:'Maturity level, to calibrate the training'},
 {id:'q5',sec:'stand',type:'single',text:'What is the current state of your legal framework governing AI?',opts:['Advanced (approved, applied and regularly re-assessed)','Established (approved, but not fully applied)','Developing (drafted but not approved)','Not established',"I don't know"],why:'Whether governance work comes first or alongside training'},
 {id:'q6',sec:'stand',type:'single',text:'Who owns AI decisions today?',opts:['Board or directors (or Board Committee)','CEO or ExCo','A dedicated AI lead','IT','No clear owner'],why:"Who the real counterpart is; 'IT' or 'No clear owner' opens consulting"},
 {id:'q13',sec:'stand',type:'single',text:"Can your board identify the organisation's most significant AI-related risks?",opts:['No','Only in general terms','Some key risks are identified','Major risks are formally identified and reviewed','Risks are prioritised, quantified where feasible and linked to board decisions'],why:'Board AI risk maturity (question from Leonardo)'},
 {id:'q7',sec:'prio',type:'single',text:'Who is your priority when it comes to AI adoption?',opts:['Myself, in a confidential setting','ExCo','Senior managers','A specific function','AI champions across teams','All employees'],other:'A specific function',otherLabel:'Which function?',count:'Roughly how many people? (optional)',why:"Audience and headcount, which drive the price; 'AI champions' points to the AI Champions Program"},
 {id:'q8',sec:'prio',type:'multi',text:'Your top priorities for the next six months',hint:'Select all that apply.',opts:['Leadership using AI every day','Adoption across teams','Identifying high-impact use cases','Implementing use cases','Governance and policy','Choosing the right tools','Preparing our board on AI'],why:'Training, consulting (identification) or consulting plus build (implementation)'},
 {id:'q9',sec:'prio',type:'single',text:'What is your main concern about AI?',opts:['Confidentiality of data','Legal or regulatory exposure','Teams not adopting it','Paying for AI with no return','Competitors moving faster','Other'],other:'Other',otherLabel:'Please specify',why:'The objection the proposal must answer'},
 {id:'q10',sec:'prio',type:'long',optional:1,text:'In six months, this will have been worth it if…',why:'Success criteria in their own words, to quote back in the proposal'},
 {id:'q11',sec:'next',type:'single',cols:2,text:'When are you planning to start?',opts:['Q1 2027','Q2 2027','Later in 2027','Exploring for now'],why:'Pipeline priority'},
 {id:'q12',sec:'next',type:'multi',cols:2,text:'Who else is involved in the decision?',hint:'Select all that apply.',opts:['I decide','CEO','ExCo','Board','Procurement','Someone else'],why:'Who the proposal must convince beyond the respondent'}
];
window.esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.fmt=(q,a)=>{
  const v=a[q.id];
  if(q.type==='contact')return [v?.name,v?.title,v?.org].filter(Boolean).join(', ');
  if(Array.isArray(v))return v.join('; ');
  let s=v||'';
  if(q.other&&v===q.other&&a[q.id+'_other'])s+=': '+a[q.id+'_other'];
  if(q.count&&a[q.id+'_count'])s+=' ('+a[q.id+'_count']+' people)';
  return s;
};
