export function pseudonymize(records){
  const mapping=[],data=records.map((record,i)=>{
    const code=`PS-${String(i+1).padStart(2,'0')}`;
    const {id,name,...rest}=record;mapping.push({code,id,name});return {code,...rest};
  });return {data,mapping};
}
export function generalize(records){
  return records.map(record=>({ageBand:record.ageBand==='60–69'?'60–79':'20–39',activityBand:!Number.isFinite(record.activity)?'Mancante':`${Math.floor(record.activity/20)*20}–${Math.floor(record.activity/20)*20+19} min`,stepsBand:!Number.isFinite(record.steps)?'Mancante':record.steps<5000?'0–4999':'5000–9999'}));
}
export function aggregate(records){
  const groups=new Map();
  for(const record of records){const key=record.ageBand==='60–69'?'60–79':'20–39';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(record);}
  return [...groups].map(([ageBand,rows])=>{
    const result={ageBand,n:rows.length};
    for(const key of ['activity','rest','steps']){
      const values=rows.map(row=>row[key]).filter(Number.isFinite);
      result[key]=values.length?values.reduce((a,b)=>a+b,0)/values.length:null;result[`${key}N`]=values.length;
    }return result;
  });
}
