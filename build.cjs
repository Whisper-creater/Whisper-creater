const fs=require('fs'),write=fs.writeFileSync
const html=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):require('child_process').execFileSync('curl',['-fsSL','https://github.com/users/Whisper-creater/contributions'],{encoding:'utf8'})
const days=[...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="(\d)"/g)].sort((a,b)=>a[1].localeCompare(b[1]))
if(days.length<360) throw Error('Incomplete calendar')
const start=new Date(days[0][1]).getUTCDay()
const pos=i=>[18+18*Math.floor((i+start)/7),19+18*((i+start)%7)]
let targets=days.map((d,i)=>+d[2]?i:-1).filter(i=>i>=0)
let path='M9 10',length=0,x=9,y=10
const times={}
for(const i of targets){
 const [a,b]=pos(i)
 path+=' H'+a+' V'+b
 length+=Math.abs(a-x)+Math.abs(b-y)
 times[i]=length
 x=a;y=b
}
length+=970-x
let out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 972 146"><rect width="972" height="146" fill="white" rx="8"/>'
days.forEach((d,i)=>{
 const [x,y]=pos(i),level=+d[2]
 out+='<rect x="'+(x-7)+'" y="'+(y-7)+'" width="14" height="14" rx="3" fill="#ebedf0"/>'
 if(level)out+='<g><rect x="'+(x-7)+'" y="'+(y-7)+'" width="14" height="14" rx="3" fill="'+['','#9be9a8','#40c463','#30a14e','#216e39'][level]+'"/><circle cx="'+x+'" cy="'+y+'" r="2" fill="white"/><animate attributeName="opacity" values="1;0;1" calcMode="discrete" keyTimes="0;'+times[i]/length+';1" dur="14s" repeatCount="indefinite"/></g>'
})
write('tide.svg',out+'<g><animateMotion path="'+path+' H970" dur="14s" repeatCount="indefinite"/><path fill="#ffc83d" stroke="#704317" d="M-9 -6H-5V-10H-2V-6H4V-10H7V-6H9V7H6V10H2V7H-3V10H-7V7H-9Z"/><path d="M-5 -4h3v3h-3zM3 -4h3v3H3z"/><rect x="-5" y="2" width="11" height="4"><animate attributeName="height" values="1;5;1" dur=".32s" repeatCount="indefinite"/></rect></g></svg>')
