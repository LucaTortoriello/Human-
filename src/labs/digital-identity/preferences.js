export const accessModes = Object.freeze([
  { id:'personalized', label:'Gratuito · pubblicità personalizzata', cost:'0 €', data:'Tracce eleggibili e interessi inferiti', purpose:'Selezionare annunci dal profilo sintetico', profiling:true, advertising:'Personalizzata', ethical:'Sostegno economico tramite annunci; discutere libertà della scelta e uso delle tracce.' },
  { id:'subscription', label:'Abbonamento senza profilazione pubblicitaria', cost:'5,50 € / mese', data:'Identificativo e stato di accesso fittizi', purpose:'Gestire l’accesso dimostrativo; nessun pagamento reale', profiling:false, advertising:'Assente', ethical:'Sostegno economico diretto; il prezzo può costituire una barriera di accessibilità.' },
  { id:'contextual', label:'Gratuito · pubblicità contestuale', cost:'0 €', data:'Tema della pagina selezionato, non lo storico', purpose:'Associare l’annuncio al contenuto della pagina', profiling:false, advertising:'Contestuale', ethical:'Alternativa con minore uso dello storico; la sostenibilità dipende dal contesto.' },
]);
export class Preferences {
  constructor(){this.revoke();}
  select(id){
    const mode=accessModes.find(item=>item.id===id);
    if(!mode)throw new RangeError('Modalità non prevista');
    this.mode=id;this.profiling=mode.profiling;
  }
  revoke(){this.mode=null;this.profiling=false;}
  setProfiling(enabled){if(enabled)this.select('personalized');else this.profiling=false;}
}
