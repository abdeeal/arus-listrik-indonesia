const el=id=>document.getElementById(id);
const fmt=(n,d=2)=>n.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
const signed=n=>(n>0?'+':'')+fmt(n);
const names=['Batu bara','Gas','Minyak','Air','Bioenergi','Terbarukan lain','Surya','Angin'];
const years=rows.slice(1);
const fields=['Tahun','Total','Terbarukan',...names];
const records=[fields,...years.map(r=>[r.year,r.total,r.green,...r.values])];
el('csv').href=URL.createObjectURL(new Blob([records.map(row=>row.join(',')).join('\r\n')],{type:'text/csv'}));
el('table').innerHTML='<caption>Produksi listrik (TWh)</caption>'+records.map((row,i)=>'<tr>'+row.map((x,j)=>i&&j?'<td>'+fmt(x)+'</td>':'<th>'+x+'</th>').join('')+'</tr>').join('');
for(const r of [...years].reverse())el('year').add(new Option(r.year,r.year));
const blue='#2165ed',navy='#284579',teal='#009d83';
Chart.defaults.color='#526682';
Chart.defaults.font.family='Jakarta,Arial,sans-serif';
Chart.defaults.font.size=11;
Chart.defaults.animation=false;
Chart.defaults.maintainAspectRatio=false;
Chart.defaults.plugins.legend.display=false;
Chart.defaults.plugins.tooltip.callbacks.label=c=>fmt(c.raw)+' TWh';
const axis={border:{display:false},grid:{color:'#e6edf6'},beginAtZero:true};
const plain={border:{display:false},grid:{display:false}};
let charts=[];
function render(){
 charts.forEach(c=>c.destroy());
 const i=rows.findIndex(r=>r.year===Number(el('year').value));
 const {year,total,green,values}=rows[i],prev=rows[i-1];
 const share=100*green/total,delta=share-100*prev.green/prev.total;
 const sorted=values.map((v,j)=>({name:names[j],v,color:j<3?navy:teal})).sort((a,b)=>b.v-a.v);
 document.querySelectorAll('.date').forEach(s=>s.textContent=year);
 for(const [id,n] of Object.entries({total,green,fossil:total-green}))el(id).innerHTML=fmt(n)+' <em>TWh</em>';
 el('growth').textContent=signed(100*(total/prev.total-1))+'% dibanding '+prev.year;
 el('fs').textContent=fmt(100-share)+'% dari total';
 el('gs').textContent=fmt(share)+'% dari total';
 el('lf').textContent='Fosil '+fmt(100-share)+'%';
 el('lg').textContent='Terbarukan '+fmt(share)+'%';
 el('headline').textContent=sorted[0].name+' menyumbang '+fmt(100*sorted[0].v/total,1)+'% produksi listrik.';
 el('detail').textContent='Pada '+year+', produksi listrik dari '+sorted[0].name.toLowerCase()+' mencapai '+fmt(sorted[0].v)+' TWh, sekitar '+fmt(sorted[0].v/green,1)+' kali total produksi dari seluruh sumber terbarukan.';
 el('change').textContent='Porsi energi terbarukan '+(delta>0?'naik':'turun')+' '+fmt(Math.abs(delta))+' poin persentase dari '+prev.year+' menjadi '+fmt(share)+'%.';
 const gradient=el('trend').getContext('2d').createLinearGradient(0,0,0,200);
 gradient.addColorStop(0,'#2165ed40');gradient.addColorStop(1,'#2165ed00');
 charts=[
 new Chart(el('trend'),{type:'line',data:{labels:years.map(r=>r.year),datasets:[{data:years.map(r=>r.total),borderColor:blue,backgroundColor:gradient,fill:true,tension:.22,pointRadius:years.map(r=>r.year===year?6:3),pointBackgroundColor:blue,pointBorderColor:'white',pointBorderWidth:1.5}]},options:{interaction:{intersect:false,mode:'index'},scales:{x:{...plain,ticks:{maxRotation:0,autoSkip:false,callback(_,j){return this.width<440?'’'+String(years[j].year).slice(2):years[j].year}}},y:{...axis,min:200,max:400,ticks:{stepSize:50}}}}}),
 new Chart(el('mix'),{type:'pie',data:{labels:['Fosil','Terbarukan'],datasets:[{data:[total-green,green],backgroundColor:[navy,teal],borderWidth:3}]},options:{plugins:{tooltip:{callbacks:{label:c=>fmt(c.raw)+' TWh ('+fmt(100*c.raw/total)+'%)'}}}}}),
 new Chart(el('bars'),{type:'bar',data:{labels:sorted.map(s=>s.name),datasets:[{data:sorted.map(s=>s.v),backgroundColor:sorted.map(s=>s.color),borderRadius:5,barThickness:16}]},options:{indexAxis:'y',layout:{padding:{right:50}},scales:{x:{...axis,ticks:{maxTicksLimit:5}},y:plain}},plugins:[{id:'values',afterDatasetsDraw(chart){const ctx=chart.ctx;ctx.save();ctx.font='600 11px Jakarta';ctx.fillStyle=navy;ctx.textBaseline='middle';chart.getDatasetMeta(0).data.forEach((bar,j)=>ctx.fillText(fmt(sorted[j].v),bar.x+6,bar.y));ctx.restore()}}]})
 ];
}
document.fonts.ready.then(()=>{el('year').onchange=render;render()});
