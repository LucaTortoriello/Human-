export function createProcess(){return {phase:'ready',decision:null};}
export function transition(state,action){
 if(action==='reset')return createProcess();
 if(action==='stop')return {...state,phase:'stopped'};
 if(action==='start' && state.phase==='ready')return {phase:'review',decision:null};
 if(['approve','reject'].includes(action) && state.phase==='review')return {phase:'decided',decision:action};
 return state;
}
