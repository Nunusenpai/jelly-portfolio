const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const jobs=[
['Oct 2021 – Present','Freelance Web Developer','Self-employed','I build websites for clients alongside my Computer Science degree and part-time work as a locum dental nurse.'],
['Oct 2021 – Sep 2024','CQC Registered Dental Practice Manager','NEO Orthodontics Ltd / Portman Smile Clinic','Managed referral data and performance reports, planned clinic capacity and led recruitment, staff training and compliance audits.'],
['Feb – Oct 2021','Minor Oral Surgery Manager','East Village Dental','Coordinated bookings, staff rotas, referrals and reporting across three London practices using SOE software.'],
['2013–2021','Dental nursing and administration','Earlier healthcare roles','']]
const courses=[
['2024 – Jul 2027 (expected)','BSc Computer Science','University of Westminster · Object-Oriented Programming, Database Systems, Client-Server Architectures, Machine Learning and Data Mining'],
['2023','Orthodontic Nursing','Orthodontic Team Training'],['2021','Dental Practice Management','Dental Nurse Network'],['2020','Oral Health Education','NEBDN'],['2020','Dental Radiography','British Dental Association'],['2017','Level 3 Diploma in Dental Nursing','Tempdent Dental Agency Ltd']]
for(const [id,list] of [['experience',jobs],['education',courses]]) $('#'+id).insertAdjacentHTML('beforeend',list.map(([year,title,place,desc])=>'<details><summary>'+year+' · '+title+'</summary><p>'+place+(desc?' — '+desc:'')+'</p></details>').join(''))
const nav=$('nav'),sections=all('main section')
nav.innerHTML=sections.slice(0,-1).map(({id})=>'<a href="#'+id+'">'+id[0].toUpperCase()+id.slice(1)+'</a>').join('')
$('#menu').onclick=()=>nav.classList.toggle('open')
$('header').addEventListener('click',e=>{if(e.target.closest('a'))nav.classList.remove('open')})
function highlight(){const current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.4).pop();all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current?.id))}
onscroll=highlight;highlight()
const cv=$('dialog')
all('a[download]').forEach(a=>{a.href=pdfData;a.download='Nunu-Rai.pdf'})
const paperReader=$('#reader')
paperReader.innerHTML=`
<p>London, UK · <a href="mailto:sangi3@hotmail.com">sangi3@hotmail.com</a></p>
<p><a href="https://github.com/Nunusenpai">github.com/Nunusenpai</a> ·
<a href="https://www.linkedin.com/in/nunu-rai-771281261/">linkedin.com/in/nunu-rai-771281261</a></p>
<h3>Personal statement</h3>
<p>I’m an aspiring AI engineer and full stack developer targeting a First or 2:1. Currently pursuing a BSc in Computer Science at the University of Westminster in my Final Year. Proactive about building apps and different projects. With several years of leadership and operations management experience in healthcare, I bring strong analytical thinking, problem-solving skills and a commitment to continuous learning.</p>
<h3>Education</h3>
<strong>BSc Computer Science</strong>
<p>University of Westminster</p>
<p>2024 – Present (Expected 2027)</p>
<p><b>Modules</b>: Machine Learning &amp; Data Mining, Game Engine Architecture, Object-Oriented Programming, Database Systems, Client-Server Architectures, Applied AI, Cyber Security, Operational Research &amp; Optimisation, Software Development (Python, Java), Web Design &amp; Development (HTML, CSS, JavaScript), Trends in Computer Science, Maths for Computing, Computer Systems Fundamentals.</p>
<h3>Technical skills</h3>
<p><b>Languages</b>: Python, Java, JavaScript, SQL</p>
<p><b>Web Development</b>: HTML, CSS, Django, Jersey (JAX-RS), Streamlit, Tomcat</p>
<p><b>Machine Learning &amp; Computer Vision</b>: PyTorch, scikit-learn, OpenCV, Pillow, pytorch-grad-cam</p>
<p><b>Data Analysis &amp; Visualisation</b>: NumPy, pandas, Matplotlib, Jupyter</p>
<p><b>Game Development</b>: Unreal Engine</p>
<p><b>Development Tools</b>: Visual Studio Code, IDLE Python, Apache NetBeans IDE, Maven, Postman, Trello</p>
<p><b>Other Skills</b>: Problem Solving, Analytical Thinking, Quick to adapt, Clear communication, Leadership, Teamwork, Attention to Detail, Cross-functional Collaboration</p>
<h3>Projects</h3>
<strong>RetinaScope | Final-year research project in progress</strong>
<p>Designed a study to test how image preprocessing affects diabetic retinopathy grading. The plan compares five-grade predictions on APTOS and IDRiD and checks Grad-CAM heatmaps against annotated lesions.</p>
<strong>Breast cancer survival prediction | Python, scikit-learn</strong>
<p>Capped a regression tree at depth 5, reducing its node count by 94% (825 to 49) and mean absolute error on the test set by 26% (29.06 to 21.38 months).</p>
<strong>MLOps Pipeline Management API | Java, Jersey, Maven</strong>
<p>Built a REST API to register models within workspaces and track evaluation metrics for each model. Mapped application errors to HTTP responses and logged requests and responses. Deployed the WAR file on Tomcat 9 and documented how to test endpoints using curl.</p>
<h3>Additional projects</h3>
<strong>Team directory | Python, Django, openpyxl • Group project</strong>
<p>Developed the Teams dashboard, detail and settings pages for a messaging application. Wrote an Excel importer that cleans spreadsheet errors and standardises team data before import.</p>
<strong>Flower &amp; Coffee | Python, HTML, CSS, JavaScript</strong>
<p>Built a responsive photography portfolio and an editor so the photographer can update galleries without changing code. Added enquiry form validation and email delivery through Brevo.</p>
<h3>Work experience</h3>
<p>While my prior professional experience was in healthcare management, I developed crucial transferable skills such as leadership, data reporting, client focus, team coordination, problem-solving and technology-driven process optimisation.</p>
<strong>Freelance Web Developer | Self-employed Oct 2021 – Currently</strong>
<p>Undertaking flexible part time locum dental nursing alongside my Computer Science degree and freelance web development work.</p>
<strong>CQC Registered Dental Practice Manager NEO Orthodontics Ltd / Portman Smile Oct 2021 – Sep 2024</strong>
<p>Manage an orthodontic practice at Portman Smile Clinic. Maintained a referral database, produced performance and financial reports and used appointment data to plan clinic capacity. Led recruitment, staff training and compliance audits.</p>
<strong>Minor Oral Surgery Manager East Village Dental Feb 2021 – Oct 2021</strong>
<p>Coordinated clinics across three London practices using SOE software. Managed bookings and staff rotas tracked referrals and reported service performance.</p>
<p>Earlier experience in dental nursing and administration, 2013–2021.</p>
<h3>Extras</h3>
<p><b>Languages</b>: English, Nepali, Hindi</p>
<p><b>Interests</b>: AI engineering, Software Development, UI Design, Creative Coding, playing computer games, Building PC, Exploring Nature. Researching Random Interesting Subjects.</p>
<p><b>Availability</b>: Immediately available for full-time positions</p>
<h3>References</h3>
<p>Available upon request.</p>
<a href="Nunu-Rai.pdf" target="_blank" rel="noopener">Open full PDF</a>
`
const closeCV=cv.querySelector('.close')
closeCV.type='button'
closeCV.autofocus=true
function readCV(){
 if(cv.open)return
 cv.showModal()
 paperReader.scrollTop=0
 closeCV.focus({preventScroll:true})
}
all('.cv').forEach(b=>b.onclick=readCV)
function dismissCV(){
 if(!cv.open||cv.classList.contains('leaving'))return
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){cv.close();return}
 cv.classList.add('leaving')
 let timer
 function finish(){
  clearTimeout(timer)
  cv.removeEventListener('animationend',onEnd)
  cv.classList.remove('leaving')
  if(cv.open)cv.close()
 }
 function onEnd(event){
  if(event.target===cv&&event.animationName==='paperOut')finish()
 }
 cv.addEventListener('animationend',onEnd)
 timer=setTimeout(finish,300)
}
closeCV.addEventListener('click',dismissCV)
cv.addEventListener('cancel',event=>{event.preventDefault();dismissCV()})
const chat=$('#chat'),input=$('input'),log=$('#log')
function toggle(){chat.hidden=!chat.hidden;if(!chat.hidden)input.focus()}
$('#ask').onclick=$('#chat .close').onclick=toggle
onkeydown=e=>{if(e.key==='Escape')chat.hidden=true}
function say(t,cls=''){const p=document.createElement('p');p.textContent=t;p.className=cls;log.append(p);log.scrollTop=log.scrollHeight;return p}
const funFacts = [
  'Nunu won a chess competition when she was in secondary school.',
  'Nunu played mid lane for the University of Westminster in the National Student Esports Winter Cup 2025. Her team won the League of Legends tournament!',
  'Nunu has a tiny arcade on her GitHub profile. In Nunu’s Adventure, you help a kitten cross a stream on lily pads and collect strawberries.'
]
let nextFact = 0
function personalFact(question) {
  const chess = /chess/i.test(question)
  const esports = /league of legends|league of legnds|\blol\b|esports?|winter cup|\bnse\b|mid lan|what (lane|role).*play/i.test(question)
  if (chess && esports) return funFacts.slice(0, 2).join(' ')
  if (chess) return funFacts[0]
  if (esports) return funFacts[1]
  if (/fun facts|competitions?|tournaments?|what.*(won|win)|awards/i.test(question)) return funFacts.slice(0, 2).join(' ')
  if (/fun fact|surprise me|something fun|another (one|fact)|one more/i.test(question)) {
    const fact = funFacts[nextFact]
    nextFact = (nextFact + 1) % funFacts.length
    return fact
  }
  if (/arcade|strawberr|kitten/i.test(question)) return funFacts[2]
  if (/hobb|gaming|games?\b/i.test(question)) return funFacts[1]
}
const answers=[
[/\bcv\b|résumé|resume|download/,'You can read or download Nunu’s CV here.'],
[/\b(smart\w*|clever\w*|brainy|brilliant|genius|bright|intelligen(t|ce)|sharp|high iq|gifted|quick learner)\b(?!\s+(engineering|systems|research|artificial))/, 'Nunu is very smart.'],
[/\b(hey|hi|hello|hiya|heya|good morning|good evening)\b[!. ?]*$/, 'Hello! I’m N-ai, Nunu’s portfolio cat. Want a fun fact or a quick tour of her work?'],
[/who are you|what can you|your name|who is n-?ai|chatbot/, 'I’m N-ai, the cat with the pink bow. I can help you explore Nunu’s CV, projects, skills and career plans. You can also click me for a little hop!'],
[/thank|cheers|appreciate it/, 'You’re welcome! If you’d like to talk to Nunu herself, the Contact section has her email and LinkedIn.'],
[/\bcat\b|crab|jellyfish|easter egg/, 'Watch the crab jump under each navigation link, or try moving your pointer near a jellyfish. And if you click me, I’ll take another little walk.'],
[/linkedin/, 'Find Nunu on LinkedIn at linkedin.com/in/nunu-rai-771281261. There’s a direct link in Contact.'],
[/graduat|finish.*(degree|uni|study)|what year/, 'Nunu expects to finish her BSc in Computer Science at the University of Westminster in July 2027.'],
[/university|college|where.*(study|studies|school)|what.*stud(y|ies)|modules|coursework/, 'Nunu studies Computer Science at the University of Westminster. Her modules include object-oriented programming, database systems, client-server architectures, machine learning and data mining.'],
[/transition|switch|why.*(health|tech|code|coding|software|computer science|ai)|career change|move.*healthcare/, 'Nunu used referral and appointment data to plan patient care across dental clinics. That experience sparked her interest in healthcare AI, which she’s exploring through RetinaScope.'],
[/strength|why.*hire|good at|stand out|best quality|unique|good fit/, 'Nunu combines software development with experience leading healthcare teams. She’s managed clinical reporting and built practical tools like an importer that cleans team data before it enters a database.'],
[/looking for|open to|opportunit|available|start date|career goal|dream job|what.*role|future plan/, 'Nunu is looking for a software engineering role starting in 2027. She’s especially interested in building applications around machine learning models.'],
[/current project|working on|final.year project|dissertation|retina|research/, 'Her current project is RetinaScope. She’s studying how preprocessing retinal photos affects diabetic retinopathy grading and whether Grad-CAM highlights annotated lesions.'],
[/achievement|proud|biggest win|measurable|impressive/, 'In her breast cancer survival project, Nunu trimmed a regression tree from 825 nodes to 49. Test-set mean absolute error fell by 26%.'],
[/freelanc|self.employed|current job|where does nunu work|work now|currently work/, 'Nunu has worked as a freelance web developer since October 2021. She also studies Computer Science and works part time as a locum dental nurse.'],
[/leadership|managed|management experience|manager/, 'Nunu coordinated oral surgery clinics across three London practices. As a dental practice manager, she led recruitment, training and audits and used appointment data to plan capacity.'],
[/programming language|code in|coding language/, 'Nunu works with Python, Java, JavaScript and SQL. She also uses HTML and CSS for web interfaces.'],
[/machine learning|\bml\b|healthcare ai|artificial intelligence/, 'Nunu’s ML work includes breast cancer survival prediction and RetinaScope. Ask about either project for the methods and results so far.'],
[/frontend|front.end|web development/, 'Nunu uses HTML, CSS and JavaScript. Flower & Coffee is a photography site she built with a gallery editor for the photographer.'],
[/back.end|backend|\bapi\b|mlops/, 'Nunu built a Java REST API with Jersey for registering models and tracking metrics. She also developed a Django team directory and Excel importer.'],
[/python/, 'Nunu has used Python for machine learning and web development, including a survival prediction model and a Django messaging project.'],
[/interests|passion|interested in|enjoy/, 'Nunu enjoys building web apps and ML tools. She’s particularly interested in applying AI to healthcare.'],
[/location|where.*(live|based|located)|city/, 'Nunu is based in London, UK.'],
[/bye|goodnight|see you/, 'Thanks for visiting Nunu’s portfolio. See you next time!'],
[/contact|reach|email|hire|available/,'Email Nunu at sangi3@hotmail.com to discuss a project or availability.'],
[/github/,'Find Nunu at github.com/Nunusenpai.'],
[/speak|languages?\b|nepali/,'Nunu speaks English, Nepali and Hindi.'],
[/education|study|studied|training|qualif|degree|certificate/,courses.map(c=>c[1]+' ('+c[0]+')').join(', ')+'.'],
[/experience|career|job|clinic|dental|dentistry|history|work history/,jobs.map(j=>j[1]+(j[2]==='Self-employed'?' (self-employed)':' at '+j[2])+' ('+j[0]+')').join('. ')+'.'],
[/skill|stack|programming|tool|technolog/,'Nunu’s toolkit includes '+all('#skills span').map(x=>x.innerText).join(', ')+'.'],
...all('article').map((a,i)=>[[/retina|research|healthcare ai/,/breast|cancer|survival/,/java|api|mlops/,/photo|flower|coffee/,/team|django/][i],a.querySelector('h3').textContent+': '+[...a.querySelectorAll('p')].map(p=>p.textContent).join(' ')]),
[/project|built|build|work|portfolio/,'Nunu’s projects include RetinaScope, breast cancer survival prediction, an MLOps API, Flower & Coffee and a Django team directory. Ask about any one!'],
[/location|where|based/,'Nunu is based in London, UK.'],
[/about|who|nunu|hello|^hi\b/,'Nunu Rai is a final-year Computer Science student at the University of Westminster in London. She’s interested in software engineering, machine learning and healthcare AI, and is looking for a role starting in 2027.']]
let busy=false
async function ask(q){
if(!q.trim()||busy)return
busy=true;input.value='';say(q,'me')
const fact=personalFact(q)
if(fact){say(fact);busy=false;return}
const p=say('…'),found=answers.find(([re])=>re.test(q.toLowerCase().replace(/artificial intelligence/g,'healthcare ai')))
let answer=found?.[1]||'I don’t have that detail. Try asking about Nunu’s projects, education or career.'
if(location.protocol.startsWith('http')&&found!==answers[0]&&found!==answers[1]){
try{const r=await fetch('/nai',{method:'POST',body:JSON.stringify({q}),signal:AbortSignal.timeout(12000)})
if(r.ok)answer=(await r.json()).answer||answer}catch{}
}
p.textContent=answer
if(found===answers[0]){const b=document.createElement('button');b.className='pill';b.textContent='Read CV';b.onclick=readCV;p.append(b)}
log.scrollTop=log.scrollHeight;busy=false}
$('form').onsubmit=e=>{e.preventDefault();ask(input.value)}
all('#chat .tag').forEach(b=>b.onclick=()=>ask(b.textContent))
function outsidePaper(e){
 const r=cv.getBoundingClientRect()
 return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom
}
let pressedOutside=false
cv.addEventListener('pointerdown',e=>{pressedOutside=outsidePaper(e)})
cv.addEventListener('click',e=>{
 if(pressedOutside&&e.target===cv&&outsidePaper(e))dismissCV()
 pressedOutside=false
})
window.addEventListener('wheel',e=>{
 if(!cv.open||e.ctrlKey||paperReader.contains(e.target))return
 e.preventDefault()
 const unit=e.deltaMode===1?20:e.deltaMode===2?paperReader.clientHeight:1
 paperReader.scrollTop+=e.deltaY*unit
},{passive:false})
