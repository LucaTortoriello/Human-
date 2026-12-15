// Contratto esplicito con gli ID semantici delle viste: nessun clic sintetico.
export const moments={
 'human-agency':[{label:'Manuale · automatica · assistita',key:'movement',keep:['pr-agency-modes','pr-agency-config','pr-agency-exercise','pr-agency-metrics','pr-agency-comparison','agency-state']}],
 data:[{label:'Rappresentare',key:'ontology',keep:['pr-data-representations','pr-data-person','data-status']},{label:'Casi rari',key:'bias',keep:['pr-data-bias-controls','pr-data-plots','pr-data-bias-metrics','pr-data-bias-legend','pr-data-bias-table','data-bias-reading','data-status']},{label:'Dieci generazioni',key:'collapse',keep:['pr-data-collapse-controls','pr-data-generation','pr-data-distribution','pr-data-scenarios','pr-data-collapse-legend','pr-data-collapse-table','data-collapse-reading','data-status']}],
 intelligence:[{label:'Regola e contesto',key:'reasoning',keep:['pr-int-reasoning','int-status']},{label:'Black / White Box',key:'box',keep:['pr-int-box-controls','pr-int-score','int-white-title','int-formula','int-contribution-chart','pr-int-contributions-table','int-opacity-note','int-status']},{label:'Due messaggi',key:'texts',keep:['pr-int-toy','int-status']}],
 'digital-identity':[{label:'Tracce e profilo',key:'profile',keep:['pr-id-profile-controls','pr-id-activities','id-profile-chart','pr-id-profile-table','id-ad','id-event-count','id-capture-status','id-status']},{label:'Digital Twin',key:'twin',keep:['pr-id-twin-controls','id-twin-chart','id-twin-metrics','pr-id-twin-table','id-status']}],
 'ethics-governance':[{label:'Rischio · caso HR',key:'risk',keep:['eg-case','eg-result','eg-status']},{label:'Valutare le evidenze',key:'trust',keep:['eg-progress','eg-open','eg-requirement-agency','eg-requirement-safety','eg-status']},{label:'Controllo umano',key:'trust',keep:['pr-eg-oversight','eg-status']},{label:'Decisione motivata',key:'responsibility',keep:['eg-final-form','eg-report','eg-status']}]
};
export function applyCompact(root,ids){
 root.querySelectorAll('[data-pr-omit]').forEach(e=>e.removeAttribute('data-pr-omit'));
 const kept=new Set(ids.map(id=>root.querySelector(`#${id}`)));
 if(kept.has(null))throw new Error('Contratto presentazione: componente mancante');
 const ancestors=new Set();for(const element of kept)for(let p=element.parentElement;p&&p!==root;p=p.parentElement)ancestors.add(p);
 function filter(parent){for(const e of parent.children){if(kept.has(e))continue;if(ancestors.has(e))filter(e);else e.setAttribute('data-pr-omit','');}}
 filter(root);
 // I pannelli conservano la semantica, ma non dipendono da tab resi non visibili.
 root.querySelectorAll('[role=tabpanel]').forEach(p=>{p.setAttribute('aria-label','Esperienza interattiva selezionata');p.removeAttribute('aria-labelledby');});
}
