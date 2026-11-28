const byId = id => document.getElementById(id);
const money = value => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(value));
let data;
try { data=JSON.parse(localStorage.getItem('invoiceData')||'null'); } catch(e) { data=null; }
if(!data || !Array.isArray(data.items)) {
  document.querySelector('.invoice').textContent='No invoice available. Generate one from the calculator.';
  document.querySelector('.toolbar').hidden=true;
} else {
  for(const id of ['company','address','contact','invoiceNumber','date']) {
    const el=byId(id); el.textContent=data[id]??''; el.contentEditable='true'; el.title='Click to edit '+id;
  }
  function cell(row, value, detail, numeric=false){
    const td=row.insertCell(); td.textContent=value; if(numeric)td.className='num';
    if(detail){const small=document.createElement('small');small.textContent=detail;td.appendChild(small);}
  }
  for(const item of data.items){
    const row=byId('rows').insertRow();
    const minutes=Math.round(Number(item.hours)*60);
    cell(row,item.file,item.printer);
    cell(row,item.material,item.nozzle ? item.nozzle+' mm nozzle':'');
    cell(row,Number(item.weight).toLocaleString('en-IN',{maximumFractionDigits:2})+' g',null,true);
    cell(row,Math.floor(minutes/60)+'h '+minutes%60+'m',null,true);
    cell(row,money(item.total),null,true);
  }
  byId('grandTotal').textContent=money(data.grandTotal);
  if(data.signature){byId('signatureImg').src=data.signature;byId('signatureBlock').hidden=false;}
}
