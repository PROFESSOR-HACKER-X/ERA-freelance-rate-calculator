const $=id=>document.getElementById(id);
const num=id=>Math.max(0,parseFloat($(id).value)||0);
function calc(){const cur=$('currency').value,income=num('income'),expenses=num('expenses');
 const tax=Math.min(60,num('tax'))/100,hours=Math.max(1,num('hours'));
 const billable=Math.min(100,Math.max(5,num('billable')))/100;
 const weeksOff=Math.min(30,num('weeksOff')),projH=Math.max(1,num('projectHours'));
 const annualNet=(income+expenses)*12;
 const annualGross=tax>=1?annualNet:annualNet/(1-tax);
 const billableHours=hours*billable*(52-weeksOff);
 const hourly=billableHours>0?annualGross/billableHours:0;
 const fmt=v=>cur+Math.round(v).toLocaleString('en-US');
 $('hourly').textContent=fmt(hourly);
 $('daily').textContent=fmt(hourly*(hours/5));
 $('weekly').textContent=fmt(hourly*hours*billable);
 $('project').textContent=fmt(hourly*projH);
 const taxMonthly=annualGross/12-income-expenses;
 const rows=[['Your income',income],['Business expenses',expenses],['Tax reserve',Math.max(0,taxMonthly)]];
 const total=rows.reduce((a,r)=>a+r[1],0)||1;
 $('breakdown').innerHTML='<h2>Monthly breakdown — '+fmt(total)+' to bill</h2>'+rows.map(r=>
  '<div class="bd-row"><div class="bd-head"><div>'+r[0]+'</div><span>'+fmt(r[1])+' · '+Math.round(r[1]/total*100)+'%</span></div>'+
  '<div class="bar-track"><div class="bar-fill" style="width:'+(r[1]/total*100)+'%"></div></div></div>').join('');
 $('status').textContent='Based on '+Math.round(billableHours).toLocaleString()+' billable hours a year ('+
  Math.round(hours*billable*10)/10+' billable hrs/week, '+(52-weeksOff)+' working weeks). '+
  'Charge at least '+fmt(hourly)+'/hour to hit your goal after expenses and tax.';}
document.querySelectorAll('input,select').forEach(el=>el.addEventListener('input',calc));
calc();
