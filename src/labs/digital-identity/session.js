import {createEvent} from './data.js';
import {buildProfile} from './profiling.js';
import {Preferences} from './preferences.js';
import {TwinModel} from './twin.js';
export class IdentitySession {
  constructor(){this.reset();}
  reset(){this.tab='profile';this.preferences=new Preferences();this.collecting=true;this.events=[];this.sequence=0;this.corrections={};this.profile=buildProfile([]);this.context=0;this.twin=new TwinModel();this.variable='activity';this.dataView='direct';this.ehds='primary';}
  addActivity(id){
    if(!this.collecting)return false;
    const event=createEvent(id,this.sequence+1,this.preferences.profiling);this.sequence++;this.events.push(event);
    if(this.preferences.profiling)this.recalculate();return true;
  }
  recalculate(){this.profile=buildProfile(this.events,this.corrections);}
  removeEvent(id){this.events=this.events.filter(event=>event.id!==id);this.recalculate();}
  correct(index,excluded){if(!Number.isInteger(index)||index<0||index>=5)throw new RangeError('Interesse sconosciuto');this.corrections[index]=Boolean(excluded);this.recalculate();}
  selectAccess(id){this.preferences.select(id);if(this.preferences.profiling)this.recalculate();}
  toggleProfiling(enabled){this.preferences.setProfiling(enabled);if(enabled)this.recalculate();}
  clearProfile(){this.events=[];this.sequence=0;this.corrections={};this.profile=buildProfile([]);this.preferences.revoke();this.collecting=false;}
  presetEvents(){for(const id of ['tech','flights','routes','courses'])this.addActivity(id);}
}
