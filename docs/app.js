const events = [
{id:"code-clash",n:"01",name:"Code Clash",type:"technical",icon:"⌘",short:"Solve programming challenges and race against the clock.",duration:"90 minutes (suggested)",team:"1 member",minMembers:1,maxMembers:1,procedure:["Participants receive a set of programming problems at the start.","Solve the problems using C, Java or Python.","Submit source code through the designated platform before time ends.","Solutions are evaluated using correctness and test cases; tie-breaks may use completion time."],guidelines:["Use only C, Java or Python.","Do not communicate or share code with other participants.","Internet, AI tools and external references are not allowed unless announced by the organizers.","Bring your own laptop if the organizers require it; follow invigilator instructions."],deliverable:"Working program submissions"},
{id:"debugging-battle",n:"02",name:"Debugging Battle",type:"technical",icon:"⌁",short:"Spot the bug. Fix the code. Beat the timer.",duration:"60 minutes (suggested)",team:"1 member",minMembers:1,maxMembers:1,procedure:["Each participant receives programs containing logical, syntax or runtime errors.","Inspect the code and identify the cause of each error.","Correct the errors and submit the working program.","Scoring is based on the number of correctly fixed programs and time taken."],guidelines:["Do not access another participant’s system or files.","Use only the language and environment announced by the organizers.","No external assistance or code-sharing.","Submit all corrected files before the deadline."],deliverable:"Corrected source code"},
{id:"paper-presentation",n:"03",name:"Paper Presentation",type:"technical",icon:"▤",short:"Present research and fresh perspectives on emerging technologies.",duration:"8 minutes + 2 minutes Q&A (suggested)",team:"1–2 members",minMembers:1,maxMembers:2,procedure:["Submit an abstract or paper for screening if pre-registration screening is announced.","Selected teams prepare a presentation on an approved topic.","Present the problem, approach, findings and conclusion within the allotted time.","Answer questions from the judging panel."],guidelines:["Topics may include AI, ML, cybersecurity, IoT, cloud computing and emerging technologies.","Use original work and cite all sources; plagiarism is not permitted.","Keep slides clear and within the announced slide limit.","Bring the presentation in the format requested by the organizers."],deliverable:"Research paper and presentation slides"},
{id:"project-presentation",n:"04",name:"Project Presentation",type:"technical",icon:"◇",short:"Showcase a working application, prototype or innovative solution.",duration:"10 minutes + 3 minutes Q&A (suggested)",team:"1–3 members",minMembers:1,maxMembers:3,procedure:["Register the project with its title and short description.","Set up the prototype or software before the session begins.","Demonstrate the problem, solution, key features and working model.","Explain the technology used and answer judges’ questions."],guidelines:["Projects must be created by the participating team.","Clearly explain each member’s contribution.","Ensure the demo works offline or have a backup video/screenshots.","Mention any third-party libraries, datasets or APIs used."],deliverable:"Working prototype / application demonstration"},
{id:"treasure-hunt",n:"05",name:"Treasure Hunt",type:"nontechnical",icon:"⌖",short:"Follow the clues, connect the dots and find the hidden treasure.",duration:"45 minutes (suggested)",team:"2–4 members",minMembers:2,maxMembers:4,procedure:["Teams receive the first clue at the event venue.","Solve each clue to identify the next checkpoint.","Complete checkpoints in the required order and locate the final treasure.","The first eligible team to finish correctly wins."],guidelines:["Stay within the designated event area.","Do not move, damage or hide clues placed by organizers.","Do not use outside help or follow other teams.","Follow volunteer instructions and respect campus property."],deliverable:"Completed clue trail"},
{id:"connections",n:"06",name:"Connections",type:"nontechnical",icon:"◎",short:"Find the hidden link that brings the clues together.",duration:"30 minutes (suggested)",team:"2 members",minMembers:2,maxMembers:2,procedure:["A round displays four or more words, images or clues.","Discuss and identify the common relationship connecting them.","Submit the connection within the round’s time limit.","Points are awarded for correct answers; organizers may use a tie-break round."],guidelines:["Do not use phones or search engines during the rounds.","Submit one final answer per team for each question.","No shouting answers or disturbing other teams.","The quizmaster’s decision on accepted answers is final."],deliverable:"Correct connections / answers"},
{id:"dumb-charades",n:"07",name:"Dumb Charades",type:"nontechnical",icon:"◉",short:"Communicate without words and let your gestures do the talking.",duration:"30–45 minutes (suggested)",team:"2–4 members",minMembers:2,maxMembers:4,procedure:["One team member receives a movie, character or situation prompt.","Act it out using gestures without speaking or writing words.","Teammates guess within the allotted time.","Teams earn points for correct answers; rounds continue until the winner is decided."],guidelines:["No speaking, lip-syncing, spelling in the air or writing clues.","Do not use phones or external help.","Prompts are selected by the organizers.","Maintain respectful behavior; inappropriate gestures or content are not allowed."],deliverable:"Correct guesses"}
];
const cfg=window.NEXOVATE_CONFIG||{faculty:[],events:{}};
const grid=document.getElementById("eventGrid");
function renderEvents(filter="all"){grid.innerHTML="";events.filter(e=>filter==="all"||e.type===filter).forEach(e=>{const card=document.createElement("article");card.className="event-card";card.innerHTML=`<div class="event-top"><span class="event-number">${e.n} / 07</span><span class="event-type ${e.type==="nontechnical"?"non":""}">${e.type==="technical"?"TECHNICAL":"NON-TECHNICAL"}</span></div><div class="event-icon">${e.icon}</div><h3>${e.name}</h3><p>${e.short}</p><div class="event-bottom"><span>VIEW DETAILS & REGISTER</span><span>↗</span></div>`;card.addEventListener("click",()=>openEvent(e));grid.appendChild(card)})}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderEvents(b.dataset.filter)}));
function openEvent(e){
const c=cfg.events?.[e.id]||{};
const list=a=>a.map(x=>`<li>${x}</li>`).join("");
const options=Array.from({length:e.maxMembers-e.minMembers+1},(_,i)=>e.minMembers+i)
  .map(n=>`<option value="${n}" ${n===e.minMembers?"selected":""}>${n} ${n===1?"member":"members"}</option>`).join("");
document.getElementById("modalContent").innerHTML=`
<div class="section-tag">${e.type.toUpperCase()} EVENT · ${e.n}</div><h2>${e.name}</h2><p>${e.short}</p>
<div class="detail-meta"><div><b>TIME DURATION</b><span>${e.duration}</span></div><div><b>TEAM SIZE</b><span>${e.team}</span></div><div><b>SUBMISSION</b><span>${e.deliverable}</span></div></div>
<h3>COMPETITION PROCEDURE</h3><ul>${list(e.procedure)}</ul><h3>GUIDELINES</h3><ul>${list(e.guidelines)}</ul>
<h3>EVENT COORDINATOR</h3><div class="coordinator">${c.coordinator||"Coordinator details to be announced"} · ${c.phone||"Phone number to be announced"}</div>
<h3>REGISTER FOR THIS EVENT</h3><p class="form-note">${e.type==="nontechnical"?"Eligibility: register for at least one technical event first, using the same email address.":""} Select your team size and enter the details of every team member.</p>
<form class="register-form" id="regForm" data-event="${e.id}" data-min="${e.minMembers}" data-max="${e.maxMembers}">
<label>Registration contact name *<input name="full_name" required maxlength="100"></label><label>Registration contact email *<input name="email" type="email" required></label>
<label>Registration contact phone *<input name="phone" required inputmode="tel"></label><label>College / Institution *<input name="college" required></label>
<label>Year of study *<select name="year" required><option value="">Select year</option><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option><option>Other</option></select></label>
<label>Department *<input name="department" required></label>
<label class="full">Team name (if applicable)<input name="team_name" placeholder="Enter team name"></label>
<label class="full">Number of team members *<select name="team_size" id="teamSize" required>${options}</select></label>
<div class="full member-fields" id="memberFields"></div>
<div class="full" id="leaderWrap" hidden><label>Team leader *<select name="team_leader" id="teamLeader"><option value="">Select the team leader</option></select></label><p class="form-note">A team leader is compulsory when your team has more than 2 members.</p></div>
<div class="member-hint">Enter each member’s full name, Gmail/email address and phone number. Include yourself as a team member.</div>
<div class="full status" id="formStatus"></div><button class="submit-btn full" type="submit">Submit registration ↗</button></form>`;
const backdrop=document.getElementById("eventModal");
backdrop.classList.add("open");backdrop.setAttribute("aria-hidden","false");
const form=document.getElementById("regForm");
const sizeSelect=document.getElementById("teamSize");
function renderMemberFields(){
  const count=Number(sizeSelect.value), fields=document.getElementById("memberFields");
  fields.innerHTML=`<h3>TEAM MEMBER DETAILS</h3>`+Array.from({length:count},(_,i)=>`
    <div class="member-entry">
      <p class="member-heading">MEMBER ${i+1}${i===0?" · PRIMARY MEMBER":""}</p>
      <div class="register-form member-grid">
        <label>Member ${i+1} name *<input name="member_name_${i}" required maxlength="100" placeholder="Full name"></label>
        <label>Member ${i+1} Gmail / email *<input name="member_email_${i}" type="email" required placeholder="name@gmail.com"></label>
        <label class="full">Member ${i+1} phone number *<input name="member_phone_${i}" required inputmode="tel" placeholder="Phone number"></label>
      </div>
    </div>`).join("");
  const wrap=document.getElementById("leaderWrap"), leader=document.getElementById("teamLeader");
  if(count>2){
    wrap.hidden=false;
    leader.required=true;
    leader.innerHTML='<option value="">Select the team leader</option>'+Array.from({length:count},(_,i)=>`<option value="${i+1}">Member ${i+1}</option>`).join("");
  }else{
    wrap.hidden=true;leader.required=false;leader.value="";
  }
}
sizeSelect.addEventListener("change",renderMemberFields);
renderMemberFields();
form.addEventListener("submit",submitRegistration);
}
async function submitRegistration(ev){
ev.preventDefault();
const f=ev.currentTarget,fd=new FormData(f),d=Object.fromEntries(fd.entries());
d.event_id=f.dataset.event;
d.team_size=Number(d.team_size);
d.team_leader=d.team_leader||"";
d.members=Array.from({length:d.team_size},(_,i)=>({
  name:fd.get(`member_name_${i}`),
  email:fd.get(`member_email_${i}`),
  phone:fd.get(`member_phone_${i}`)
}));
const status=document.getElementById("formStatus");
try{
  const r=await fetch("/api/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});
  const result=await r.json();
  status.textContent=result.message||result.error;
  status.className="full status "+(r.ok?"success":"error");
  if(r.ok)f.querySelector("button").disabled=true;
}catch(e){
  status.textContent="Could not connect to the registration server. Start the website using the instructions in README.";
  status.className="full status error";
}}
document.querySelector(".modal-close").addEventListener("click",closeModal);document.getElementById("eventModal").addEventListener("click",e=>{if(e.target.id==="eventModal")closeModal()});function closeModal(){const b=document.getElementById("eventModal");b.classList.remove("open");b.setAttribute("aria-hidden","true")}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
const faculty=document.getElementById("facultyContacts");(cfg.faculty||[]).forEach(x=>{const d=document.createElement("div");d.className="faculty-row";d.innerHTML=`<span>${x.name}</span><span>${x.phone}</span>`;faculty.appendChild(d)});
document.querySelector(".menu-toggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("show"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("show")));
renderEvents();
