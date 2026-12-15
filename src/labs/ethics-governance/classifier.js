import {purposes,defaults} from './scenarios.js';
export const categories={minimal:'Rischio minimo nel perimetro modellato',transparency:'Obblighi specifici di trasparenza',high:'Alto rischio',prohibited:'Pratica vietata',unknown:'Informazioni insufficienti per la classificazione'};
export function classify(f){
 const transparency=f.interaction===true&&f.obvious!==true?['Informare dell’interazione con AI · art. 50(1)']:[];
 const result=(category,reason,refs)=>({category,label:categories[category],reason,refs,transparency,consequence:category==='prohibited'?'Non introdurre l’impiego descritto. Supervisione e checklist non rimuovono il divieto.':category==='unknown'?'Integrare il dossier e verificare il caso prima di decidere.':category==='high'?'Preparare gestione dei rischi, dati, documentazione, log e supervisione; verificare ruoli, calendario e normativa settoriale.':'Verificare trasparenza, diritti e altre norme applicabili; rischio minimo non significa assenza di responsabilità.'});
 if(f.purpose==='social'&&f.adverse===true&&(f.unrelated===true||f.disproportionate===true))return result('prohibited','Punteggio sociale con trattamento sfavorevole in contesto estraneo oppure ingiustificato/sproporzionato.',['5(1)(c)']);
 if(f.purpose==='emotion'&&f.biometric===true&&f.exception===false)return result('prohibited','Inferenza biometrica di emozioni sul lavoro, fuori dalle eccezioni mediche o di sicurezza.',['5(1)(f)']);
 if(!Object.hasOwn(purposes,f.purpose)||f.purpose==='unknown'||f.complete!==true||Object.keys(defaults).some(k=>typeof f[k]!=='boolean'))return result('unknown','Finalità o condizioni essenziali non documentate.',[]);
 // Il percorso prodotto dipende dalle condizioni cumulative, non dal settore.
 if(f.product&&f.thirdParty)return result('high','Prodotto/componente di sicurezza dell’allegato I con valutazione di terzi per rischi di salute e sicurezza.',['6(1)','6(1a–1c)','Allegato I']);
 if(f.purpose==='medical'){
  return result('unknown','Manca almeno una condizione del percorso prodotto. Questo non esclude altri percorsi ad alto rischio.',['6(1)','Allegato I']);
 }
 if(f.purpose==='recruitment'){
  if(f.profiling||!f.auxiliary||!f.noSignificantRisk)return result('high','Valutazione delle candidature; la profilazione esclude la deroga del paragrafo 3.',['6(2–4)','Allegato III, 4(a)']);
  if(f.product||f.thirdParty)return result('unknown','La possibile deroga all’allegato III non risolve il percorso prodotto incompleto.',['6(1–4)']);
  return result(transparency.length?'transparency':'minimal','Ipotesi circoscritta: compito procedurale senza influenza materiale né rischio significativo, senza profilazione. La deroga richiede documentazione e verifica.',['6(3–4)','49(2)']);
 }
 if(f.product||f.thirdParty)return result('unknown','Percorso prodotto incompleto: verificare tutte le condizioni senza dedurre rischio minimo.',['6(1)','Allegato I']);
 if(f.purpose==='social')return result('unknown','Il divieto modellato non è dimostrato: servono analisi dell’uso e degli altri obblighi.',['5(1)(c)']);
 if(f.purpose==='emotion')return result('unknown','Eccezione o definizione da verificare; non equivale a uso consentito o rischio minimo.',['3(39)','5(1)(f)','Allegato III, 1(c)']);
 return result(transparency.length?'transparency':'minimal','Esito limitato alle caratteristiche dichiarate per questi scenari. Non è una classificazione generale di ogni sistema AI.',transparency.length?['50(1)']:['95']);
}
