const events=[['07:42','ICU East request','Family asks for Catholic chaplain before surgery consult.'],['07:45','Primary on-call paged','No acknowledgement after 10 minutes.'],['07:55','Escalation ready','Backup chaplain Sister Maria is available and familiar with ICU.'],['08:08','Visit logged','High distress, family decision-maker identified, follow-up scheduled.']];
const timeline=document.getElementById('timeline');
function render(es){timeline.innerHTML=es.map((e,i)=>`<div class="event"><strong>${e[0]}</strong><span>${e[1]}<br><small>${e[2]}</small></span><b>${i===2?'Action':'Logged'}</b></div>`).join('')}
render(events);
document.getElementById('simulate').addEventListener('click',()=>{render([...events,['08:12','Director notified','Coverage gap resolved; monthly report updated automatically.']]);});
