const TERM_START_DATE = "2026-07-13";
const TERM_START_CYCLE = "B";

function cycleForWeek(weekNumber){
  const isOdd = weekNumber % 2 === 1;
  if(TERM_START_CYCLE === "A") return isOdd ? "A" : "B";
  return isOdd ? "B" : "A";
}

const year11Tlap = {
  1: {
    objectives: [
      "Understand the nature of data-driven problems.",
      "Explain the relationship between data, information, knowledge and wisdom.",
      "Explore and communicate the personal, social and economic impacts of storing data in a database for individuals, organisations and governments.",
      "Use Digital Solutions-specific language, conventions, paragraphs, sentences and referencing conventions for particular audiences."
    ],
    resources: [
      "Exploring data-driven applications and solutions — pages 88–91.",
      "Individual activity — page 90.",
      "Individual and group activities — page 91."
    ],
    assessment: "Research a data disaster and communicate the personal, social and economic impacts of a specific disaster using appropriate referencing conventions.",
    notes: "Topic 1–2."
  },
  2: {
    objectives: [
      "Determine manageable aspects of a problem through decomposition, pattern recognition and analysis of user requirements.",
      "Analyse programming options, data models, storage requirements and output requirements.",
      "Explore elements and principles of visual communication in the presentation of data as information."
    ],
    resources: [
      "Case study — pages 92–93.",
      "Working with data — pages 94–103.",
      "Individual activity — page 103."
    ],
    assessment: "Create a mind map to decompose a data-driven problem. Annotate an infographic to identify elements and principles of visual communication.",
    notes: "Commence summative assessment — Project folio Part 1: Research and investigation."
  },
  3: {
    objectives: [
      "Recognise data types, constraints and primary and foreign keys.",
      "Recognise real-world data sources such as files, online sources and users.",
      "Explain acquisition, organisation, representation, integrity, anomalies, redundancy and security."
    ],
    resources: [
      "Exploring data-driven solutions — pages 104–112.",
      "Issues of data management — pages 112–115.",
      "Activities — page 113.",
      "Data management security solutions — pages 116–117.",
      "Activities — page 117.",
      "Test your knowledge — pages 119–120.",
      "Apply your knowledge — page 120."
    ],
    assessment: "Annotate data from a real-world source to identify data types, constraints and primary and foreign keys. Explain how data principles apply to the source.",
    notes: "Continue Project folio Part 1: Research and investigation."
  },
  4: {
    objectives: [
      "Symbolise links between external entities, data sources, data flow, processes and data storage in annotated context diagrams or data flow diagrams.",
      "Symbolise data flow through a system using DFDs."
    ],
    resources: [
      "Developing data-driven applications and solutions — pages 122–126.",
      "Individual activity — page 126.",
      "Case study — pages 127–130."
    ],
    assessment: "Create a DFD to represent a well-known data-driven system.",
    notes: "Complete Project folio Part 1: Research and investigation."
  },
  5: {
    objectives: [
      "Understand how data is organised in tabular form.",
      "Normalise and link tables and explain why database structures are modified to third normal form.",
      "Evaluate and modify a database structure to third normal form.",
      "Explain referential integrity, normalisation, third normal form, primary keys and foreign keys."
    ],
    resources: [
      "Normalisation process — pages 139–143.",
      "Case study — pages 143–145.",
      "Test your knowledge — page 145.",
      "Apply your knowledge — pages 145–147."
    ],
    assessment: "Analyse a table of data in first normal form and make justified recommendations for modifications to the data structure.",
    notes: "Topics 2–3."
  },
  6: {
    objectives: [
      "Interpret the structure of a database represented by a relational schema.",
      "Generate SQL CREATE, INSERT, UPDATE and DELETE statements to create tables and views.",
      "Explain relations, rows, columns, primary, secondary and foreign keys, nulls and views."
    ],
    resources: [
      "Working with relational schemas — pages 148–150.",
      "Working with data: SQL — pages 150–155.",
      "INSERT, UPDATE and DELETE statements — page 170.",
      "Individual activity — page 171.",
      "Test your knowledge — page 179.",
      "Apply your knowledge — page 180."
    ],
    assessment: "Write SQL statements to create a table using the structure defined by a relational schema.",
    notes: "Topics 2–3."
  },
  7: {
    objectives: [
      "Understand SQL syntax and use SQL statements to solve a problem.",
      "Generate SELECT statements using WHERE, GROUP BY, HAVING, ORDER BY, COUNT, MIN, MAX, AVG and IN."
    ],
    resources: [
      "SQL Data Manipulation Language — pages 155–168.",
      "Case study — pages 159–164.",
      "Individual activity — page 159.",
      "ORDER BY clause — page 169.",
      "Test your knowledge — page 179.",
      "Apply your knowledge — page 180."
    ],
    assessment: "Write simple SQL statements to solve problems.",
    notes: "Topics 2–3."
  },
  8: {
    objectives: [
      "Generate SQL statements including inner joins and subqueries."
    ],
    resources: [
      "Subqueries — pages 168–169."
    ],
    assessment: "Write complex SQL statements to solve problems.",
    notes: "Summative assessment — Exam."
  },
  9: {
    objectives: [
      "Consolidate Unit 2 knowledge and correct misconceptions.",
      "Review data-driven problems, data management, DFDs, normalisation and SQL.",
      "Complete unfinished assessment evidence and prepare for the next unit."
    ],
    resources: [
      "Revision of Nelson pages 88–180.",
      "Teacher-selected exam review questions.",
      "Project folio feedback and correction tasks."
    ],
    assessment: "Complete a mixed review task covering DFDs, normalisation and SQL.",
    notes: "Consolidation and transition week."
  }
};

const weeks = [
  { id:1, label:"Term 3 — Week 1", ab:"AUTO", start:"2026-07-13", end:"2026-07-17",
    sprint:"Sprint 1: Problem definition and data-driven thinking",
    y10:{topic:"Understanding the Problem",focus:"Define the Weather Alert App problem, users and intended outcomes."},
    y11:{topic:"Data-driven problems and DIKW",focus:"Nature of data-driven problems; data, information, knowledge and wisdom; impacts of storing data."}},
  { id:2, label:"Term 3 — Week 2", ab:"AUTO", start:"2026-07-20", end:"2026-07-24",
    sprint:"Sprint 2: User requirements and decomposition",
    y10:{topic:"User Stories and Success Criteria",focus:"Identify users, needs, constraints and measurable success criteria."},
    y11:{topic:"Problem decomposition and visual communication",focus:"Decompose a data-driven problem and analyse user, data, storage and output requirements."}},
  { id:3, label:"Term 3 — Week 3", ab:"AUTO", start:"2026-07-27", end:"2026-07-31",
    sprint:"Sprint 3: Data sources, APIs and integrity",
    y10:{topic:"APIs and JSON Data",focus:"Identify API data fields and explain how JSON transfers weather information."},
    y11:{topic:"Data types, keys and data principles",focus:"Data types, constraints, primary and foreign keys, integrity, anomalies, redundancy and security."}},
  { id:4, label:"Term 3 — Week 4", ab:"AUTO", start:"2026-08-03", end:"2026-08-07",
    sprint:"Sprint 4: Data flows and system modelling",
    y10:{topic:"Data Flow Diagrams",focus:"Represent input, processing, storage and output in the Weather Alert App."},
    y11:{topic:"Context diagrams and DFDs",focus:"Symbolise entities, processes, data stores and data flows."}},
  { id:5, label:"Term 3 — Week 5", ab:"AUTO", start:"2026-08-10", end:"2026-08-14",
    sprint:"Sprint 5: Interface design and relational structures",
    y10:{topic:"Wireframes and Interface Design",focus:"Apply visual communication principles to a weather interface."},
    y11:{topic:"Relational data and normalisation",focus:"Primary keys, foreign keys, referential integrity and normalisation to third normal form."}},
  { id:6, label:"Term 3 — Week 6", ab:"AUTO", start:"2026-08-17", end:"2026-08-21",
    sprint:"Sprint 6: Building and creating data structures",
    y10:{topic:"SwiftUI Basic Build",focus:"Create the initial interface and reusable SwiftUI components."},
    y11:{topic:"Relational schemas and SQL data definition",focus:"Interpret schemas and generate CREATE, INSERT, UPDATE and DELETE statements."}},
  { id:7, label:"Term 3 — Week 7", ab:"AUTO", start:"2026-08-24", end:"2026-08-28",
    sprint:"Sprint 7: Retrieving and displaying data",
    y10:{topic:"Fetching API Data",focus:"Use asynchronous code to request and decode weather data."},
    y11:{topic:"SQL SELECT and aggregation",focus:"Use SELECT, WHERE, GROUP BY, HAVING, ORDER BY and aggregate functions."}},
  { id:8, label:"Term 3 — Week 8", ab:"AUTO", start:"2026-08-31", end:"2026-09-04",
    sprint:"Sprint 8: Integration, testing and assessment",
    y10:{topic:"Displaying Data and IA1 Submission",focus:"Display data, test the solution and complete evidence for submission."},
    y11:{topic:"Joins, subqueries and exam preparation",focus:"Generate inner joins and subqueries and apply SQL to complex problems."}},
  { id:9, label:"Term 3 — Week 9", ab:"AUTO", start:"2026-09-07", end:"2026-09-11",
    sprint:"Sprint 9: Consolidation, feedback and submission",
    y10:{topic:"Refinement and evidence completion",focus:"Respond to feedback, improve reliability and complete the final project record."},
    y11:{topic:"Assessment consolidation and review",focus:"Consolidate Unit 2 knowledge, correct misconceptions and complete assessment evidence."}}
];

weeks.forEach((week) => {
  week.ab = cycleForWeek(week.id);
});

const cycleSlots = {
  B: [
    {id:"B-Tue-P1",day:"Tuesday",period:"P1",time:"8:40am–9:20am"},
    {id:"B-Tue-P2",day:"Tuesday",period:"P2",time:"9:21am–10:01am"},
    {id:"B-Wed-P7",day:"Wednesday",period:"P7",time:"1:48pm–2:28pm"},
    {id:"B-Wed-P8",day:"Wednesday",period:"P8",time:"2:29pm–3:10pm"},
    {id:"B-Fri-P4",day:"Friday",period:"P4",time:"11:19am–11:59am"}
  ],
  A: [
    {id:"A-Mon-P6",day:"Monday",period:"P6",time:"12:27pm–1:07pm"},
    {id:"A-Mon-P7",day:"Monday",period:"P7",time:"1:48pm–2:28pm"},
    {id:"A-Wed-P1",day:"Wednesday",period:"P1",time:"8:40am–9:20am"},
    {id:"A-Wed-P2",day:"Wednesday",period:"P2",time:"9:21am–10:01am"},
    {id:"A-Thu-P3",day:"Thursday",period:"P3",time:"10:02am–10:42am"}
  ]
}

const fortnightPattern = [
  {mode:"combined", teacher:"combined"},
  {mode:"teacher", teacher:"y11"},
  {mode:"teacher", teacher:"y10"},
  {mode:"teacher", teacher:"y11"},
  {mode:"teacher", teacher:"y10"},
  {mode:"teacher", teacher:"y11"},
  {mode:"teacher", teacher:"y10"},
  {mode:"teacher", teacher:"y11"}
]

function className(key){
  if(key==="combined") return "Combined Year 10 + Year 11";
  if(key==="supervisor") return "Learning-supervisor catch-up";
  if(key==="none") return "No scheduled class";
  return key==="y10" ? "Year 10 Digital Technologies" : "Year 11 Digital Solutions";
}
function otherClass(key){ return key==="y10" ? "y11" : "y10"; }
function fmtDate(iso){
  return new Intl.DateTimeFormat("en-AU",{day:"numeric",month:"short",year:"numeric"}).format(new Date(iso+"T00:00:00"));
}
function addDays(iso,n){
  const d=new Date(iso+"T00:00:00"); d.setDate(d.getDate()+n);
  return d.toISOString().slice(0,10);
}
function dateRange(w){ return `${fmtDate(w.start)} – ${fmtDate(w.end)}`; }

function fortnightAssignments(){
  const slots=[...cycleSlots.B,...cycleSlots.A];
  return slots.map((slot,i)=>({...slot,...fortnightPattern[i]}));
}
function slotsForWeek(week){
  const assignments=fortnightAssignments();
  return cycleSlots[week.ab].map(s=>({...s,...assignments.find(a=>a.id===s.id)}));
}

function teacherLesson(yearKey,week){
  if(yearKey==="combined"){
    return {
      topic:`Combined masterclass — ${week.sprint.replace(/^Sprint \d+:\s*/,"")}`,
      li:"Establish the shared concept, vocabulary, sprint goal and evidence expectations for both year levels.",
      sc:["Explain the common concept in your own words.","Identify how the concept applies differently in Year 10 and Year 11.","Record the sprint goal and required evidence."],
      sequence:["Shared hook and real-world context — 5 minutes","Explicit concept instruction — 15 minutes","Year-level application examples — 10 minutes","Students record individual sprint goals — 5 minutes","Exit check — 5 minutes"],
      resources:["Y10 Companion","Y11 Companion","Masterclass slides","Sprint checklist"],
      exit:"State the concept, your year-level application and the evidence you will complete next.",
      tlap:null
    };
  }
  const d=week[yearKey],y11=yearKey==="y11";
  return {
    topic:d.topic,
    li:y11?`Understand and apply ${d.focus.toLowerCase()}`:`Develop the Weather Alert App by applying ${d.focus.toLowerCase()}`,
    sc:y11?["Use Digital Solutions terminology accurately.","Apply the concept to a data-driven case study.","Produce assessment-ready evidence or worked examples."]:
      ["Complete the required Companion App activity.","Create or improve a visible part of the Weather Alert App.","Save evidence of progress in the project folio."],
    sequence:y11?["Retrieval and lesson goal — 5 minutes","Explicit instruction and worked example — 12 minutes","Guided TLAP activity — 10 minutes","Independent application — 10 minutes","Checkpoint and exit ticket — 3 minutes"]:
      ["Sprint goal and prior-learning check — 5 minutes","Teacher demonstration — 12 minutes","Guided build or design task — 10 minutes","Independent sprint — 10 minutes","Evidence upload — 3 minutes"],
    resources:y11?["Year 11 Companion","Nelson Unit 2","Project folio","Worked examples"]:["Year 10 Companion","Xcode","Weather API notes","Project folio"],
    exit:y11?"Explain one key concept and apply it to a new data-driven example.":"Upload one screenshot or artefact and explain what changed and why.",
    tlap:y11 ? year11Tlap[week.id] : null
  };
}

function supervisorLesson(yearKey,week){
  if(yearKey==="both"){
    return {
      topic:"Fortnight catch-up, evidence completion and teacher follow-up",
      tasks:["Open the relevant Companion lesson for your year level.","Complete any unfinished sprint checklist items.","Submit missing evidence or corrections.","Update the project progress log.","Record one question for the next teacher-led lesson."],
      evidence:"Completed or corrected work from the current fortnight, with a progress-log entry.",
      extension:"Peer-check another completed artefact against the published success criteria.",
      notes:"The learning supervisor manages the parallel class during each scheduled teaching period."
    };
  }
  const d=week[yearKey],y11=yearKey==="y11";
  return {
    topic:`${d.topic} — independent sprint`,
    tasks:y11?["Open the current Year 11 Companion lesson.","Complete the assigned Nelson reading or worked example.","Add evidence to the project folio or SQL practice file.","Check terminology, annotations and referencing.","Submit the lesson checkpoint before leaving."]:
      ["Open the current Year 10 Companion lesson.","Continue the assigned Weather Alert App sprint task.","Test the current build and record one issue found.","Update the Agile board or progress log.","Upload a screenshot and short reflection."],
    evidence:y11?"Completed worked examples, project-folio notes, diagrams, database/SQL evidence or research notes.":"A saved app update, design artefact, screenshot, test result or progress reflection.",
    extension:y11?"Complete the next apply-your-knowledge question or create a second worked example.":"Add an accessibility improvement, edge-case test or interface refinement.",
    notes:"Keep students on the published checklist. Record names of students who do not submit evidence. Technical questions may be documented for the next teacher-led lesson."
  };
}

const weekSelect=document.getElementById("weekSelect");
const blockSelect=document.getElementById("blockSelect");
weeks.forEach(w=>{
  const o=document.createElement("option");
  o.value=w.id;
  o.textContent=`Week ${w.id} • Cycle ${w.ab} — ${dateRange(w)}`;
  weekSelect.appendChild(o);
});

function populateBlocks(){
  const week=weeks.find(w=>String(w.id)===weekSelect.value)||weeks[0];
  blockSelect.innerHTML="";
  const items=[];
  if(week.id===1){
    items.push({id:"B-Monday-none",day:"Monday",period:"—",time:"No scheduled teaching period",mode:"none",teacher:"none"});
  }
  items.push(...slotsForWeek(week));
  items.forEach(b=>{
    const o=document.createElement("option");
    o.value=b.id;
    const suffix=b.mode==="combined"?" • Combined":b.mode==="supervisor"?" • Supervisor catch-up":"";
    o.textContent=`${b.day} ${b.period} — ${b.time}${suffix}`;
    blockSelect.appendChild(o);
  });
}

function fillList(id,items){
  const el=document.getElementById(id);
  el.innerHTML="";
  items.forEach(x=>{const li=document.createElement("li");li.textContent=x;el.appendChild(li);});
}

function renderTeacherCard(key,t){
  document.getElementById("teacherClass").textContent=className(key);
  document.getElementById("teacherTopic").textContent=t.topic;
  document.getElementById("teacherLI").textContent=t.li;
  fillList("teacherSC",t.sc);
  fillList("teacherSequence",t.sequence);
  document.getElementById("teacherResources").innerHTML=t.resources.map(r=>`<span class="resource-chip">${r}</span>`).join("");
  document.getElementById("teacherExit").textContent=t.exit;

  const tlap = t.tlap;
  if(tlap){
    fillList("tlapObjectives", tlap.objectives);
    fillList("tlapResources", tlap.resources);
    document.getElementById("tlapAssessment").textContent = tlap.assessment;
    document.getElementById("tlapNotes").textContent = tlap.notes;
  } else {
    fillList("tlapObjectives", ["No Year 11 TLAP link for this lesson."]);
    fillList("tlapResources", ["Use the class companion and teacher-selected resources."]);
    document.getElementById("tlapAssessment").textContent = "Not applicable.";
    document.getElementById("tlapNotes").textContent = "This lesson is not a Year 11 TLAP lesson.";
  }
}

function renderSupervisorCard(key,s){
  document.getElementById("supervisorClass").textContent=key==="both"?"Year 10 and Year 11":className(key);
  document.getElementById("supervisorTopic").textContent=s.topic;
  fillList("supervisorTasks",s.tasks);
  document.getElementById("supervisorEvidence").textContent=s.evidence;
  document.getElementById("supervisorExtension").textContent=s.extension;
  document.getElementById("supervisorNotes").textContent=s.notes;
  document.getElementById("reliefClass").textContent=key==="both"?"Year 10 and Year 11":className(key);
  document.getElementById("reliefTopic").textContent=s.topic;
  document.getElementById("reliefTeacherLocation").textContent=document.getElementById("teacherClass").textContent;
  fillList("reliefTasks",s.tasks);
  document.getElementById("reliefEvidence").textContent=s.evidence;
  document.getElementById("reliefNotes").textContent=s.notes;
}

function render(){
  const week=weeks.find(w=>String(w.id)===weekSelect.value)||weeks[0];
  const blocks=[];
  if(week.id===1) blocks.push({id:"B-Monday-none",day:"Monday",period:"—",time:"No scheduled teaching period",mode:"none",teacher:"none"});
  blocks.push(...slotsForWeek(week));
  const block=blocks.find(b=>b.id===blockSelect.value)||blocks[0];

  document.getElementById("weekLabel").textContent=`Term 3 • Week ${week.id} • Cycle ${week.ab}`;
  document.getElementById("blockTitle").textContent=`${block.day} ${block.period}`;
  document.getElementById("blockMeta").textContent=`${block.time} • ${dateRange(week)}`;

  if(block.mode==="none"){
    document.getElementById("modePill").textContent="No scheduled concurrent lesson";
    renderTeacherCard("none",{
      topic:"No Year 10 / Year 11 concurrent lesson",
      li:"Use this time for preparation, marking or resource development.",
      sc:["No class is scheduled in this teaching stream."],
      sequence:["No lesson sequence."],
      resources:["Planning"],
      exit:"",
      tlap:null,
      tlap:null
    });
    renderSupervisorCard("both",{
      topic:"No concurrent lesson",
      tasks:["No student lesson is scheduled."],
      evidence:"None.",
      extension:"None.",
      notes:"Week 1 Monday is retained so the weekly calendar is complete."
    });
  }else if(block.mode==="supervisor"){
    document.getElementById("modePill").textContent="Learning supervisor leads both classes";
    renderTeacherCard("supervisor",{
      topic:"No additional teaching period scheduled",
      li:"Use this period for planning, feedback, intervention or observation.",
      sc:["Eight scheduled teaching periods have been aligned to the timetable across the fortnight."],
      sequence:["Review progress data.","Prepare the next sprint.","Follow up students as required."],
      resources:["Progress tracker","Teacher notes"],
      exit:"",
      tlap:null,
      tlap:null
    });
    renderSupervisorCard("both",supervisorLesson("both",week));
  }else if(block.mode==="combined"){
    document.getElementById("modePill").textContent="Combined masterclass";
    renderTeacherCard("combined",teacherLesson("combined",week));
    renderSupervisorCard("both",{
      topic:"Supports combined masterclass",
      tasks:["Assist students to access both Companion Apps.","Support note-taking and task distribution.","Help confirm sprint goals are recorded."],
      evidence:"Each student records a sprint goal and required evidence.",
      extension:"Help students compare Year 10 and Year 11 applications of the shared concept.",
      notes:"Both classes are together for the opening masterclass."
    });
  }else{
    const teachKey=block.teacher;
    const supKey=otherClass(teachKey);
    document.getElementById("modePill").textContent=`${className(teachKey)} teacher-led`;
    renderTeacherCard(teachKey,teacherLesson(teachKey,week));
    renderSupervisorCard(supKey,supervisorLesson(supKey,week));
  }

  document.getElementById("sprintSummary").innerHTML=`<strong>${week.sprint}</strong><p>${dateRange(week)} • Cycle ${week.ab}</p><p>Y10: ${week.y10.topic}</p><p>Y11: ${week.y11.topic}</p>`;

  const noteKey=`dts-notes-${week.id}-${block.id}`;
  const notes=document.getElementById("lessonNotes");
  notes.value=localStorage.getItem(noteKey)||"";
  notes.oninput=()=>{
    document.getElementById("saveState").textContent="Saving…";
    localStorage.setItem(noteKey,notes.value);
    setTimeout(()=>document.getElementById("saveState").textContent="Saved locally",250);
  };

  renderFortnight(week);
  renderCurriculum();
  renderTermCalendar();
}

function renderFortnight(selectedWeek){
  const nextWeek = weeks.find(w => w.id === selectedWeek.id + 1);
  const pair = nextWeek ? [selectedWeek, nextWeek] : [selectedWeek];
  let patternIndex = 0;
  let rows = "";

  pair.forEach(w => {
    slotsForWeek(w).forEach(b => {
      const pattern = fortnightPattern[patternIndex % fortnightPattern.length];
      patternIndex++;

      let you, superv;
      if(pattern.mode === "combined"){
        you = `<strong>Combined Y10 + Y11</strong><br>${w.sprint}`;
        superv = "<strong>Supports combined lesson</strong>";
      } else {
        const sup = otherClass(pattern.teacher);
        you = `<strong>${className(pattern.teacher)}</strong><br>${w[pattern.teacher].topic}`;
        superv = `<strong>${className(sup)}</strong><br>${w[sup].topic} — independent sprint`;
      }

      rows += `<tr>
        <td>Week ${w.id} • Cycle ${w.ab}</td>
        <td>${b.day}</td>
        <td>${b.period}<br><small>${b.time}</small></td>
        <td class="teach">${you}</td>
        <td class="supervise">${superv}</td>
      </tr>`;
    });
  });

  document.getElementById("fortnightTableWrap").innerHTML =
    `<table class="schedule-table">
      <thead>
        <tr>
          <th>Week</th>
          <th>Day</th>
          <th>Time</th>
          <th>You teach</th>
          <th>Learning supervisor</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function renderCurriculum(){
  document.getElementById("curriculumGrid").innerHTML=weeks.map(w=>`
    <article class="curriculum-card">
      <div class="week-tag">TERM 3 WEEK ${w.id} • CYCLE ${w.ab}</div>
      <h3>${w.sprint}</h3>
      <p><strong>${dateRange(w)}</strong></p>
      <p><strong>Year 10:</strong> ${w.y10.topic}</p>
      <p>${w.y10.focus}</p>
      <p><strong>Year 11:</strong> ${w.y11.topic}</p>
      <p>${w.y11.focus}</p>
    </article>
  `).join("");
}

function renderTermCalendar(){
  const weekdays=["Monday","Tuesday","Wednesday","Thursday","Friday"];
  document.getElementById("termCalendar").innerHTML=weeks.map(w=>{
    const slots=slotsForWeek(w);
    const days=weekdays.map((day,di)=>{
      const daySlots=slots.filter(s=>s.day===day);
      const events=daySlots.length?daySlots.map(s=>{
        let text,cls="";
        if(s.mode==="combined"){text="Combined masterclass";cls="combined";}
        else if(s.mode==="supervisor"){text="Learning supervisor leads both classes";cls="supervisor";}
        else{text=`You: ${className(s.teacher)}`;}
        return `<div class="term-event ${cls}"><span class="event-time">${s.period} • ${s.time}</span>${text}</div>`;
      }).join(""):`<div class="no-event">${w.id===1&&day==="Monday"?"No concurrent Y10/Y11 lesson — Monday retained in the calendar.":"No scheduled teaching period"}</div>`;
      return `<div class="term-day"><h4>${day}</h4><div class="term-date">${fmtDate(addDays(w.start,di))}</div>${events}</div>`;
    }).join("");
    return `<section class="term-week"><div class="term-week-head"><div><h3>Week ${w.id}: ${w.sprint.replace(/^Sprint \d+:\s*/,"")}</h3><small>${dateRange(w)}</small></div><span class="ab-badge">Cycle ${w.ab}</span></div><div class="term-day-grid">${days}</div></section>`;
  }).join("");
}

document.querySelectorAll(".nav-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".nav-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
    document.getElementById(`${btn.dataset.view}View`).classList.add("active");
  });
});

weekSelect.addEventListener("change",()=>{populateBlocks();render();});
blockSelect.addEventListener("change",render);
document.getElementById("printBtn").addEventListener("click",()=>window.print());
document.getElementById("todayBtn").addEventListener("click",()=>{
  const today=new Date();
  const w=weeks.find(x=>today>=new Date(x.start+"T00:00:00")&&today<=new Date(x.end+"T23:59:59"))||weeks[0];
  weekSelect.value=String(w.id);
  populateBlocks();
  blockSelect.selectedIndex=0;
  render();
});

weekSelect.value="1";
populateBlocks();
blockSelect.selectedIndex=0;
render();
