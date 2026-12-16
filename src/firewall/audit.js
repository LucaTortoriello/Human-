export function createAudit() {
  const entries=[];
  return {
    record(event,details={}){entries.push({...structuredClone(details),sequence:entries.length+1,event});},
    read(){return structuredClone(entries);},
  };
}
