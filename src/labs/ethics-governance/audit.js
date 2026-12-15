export class AuditTrail{
 constructor(){this.entries=[];}
 record(caseId,action,detail){this.entries.push({sequence:this.entries.length+1,caseId,action,detail:structuredClone(detail)});}
 snapshot(){return structuredClone(this.entries);}
}
