import {bindings} from '../../core/experiment.js';
import {generateDataset,trainingSet,groupNames} from './dataset.js';
import {predict} from './knn.js';
import {confusionMatrix,classificationMetrics} from './metrics.js';
import {scatter} from './charts.js';
export function mountDataLab(root){
 const {$,on,cleanup}=bindings(root), dataset=generateDataset();
 function render(){const training=trainingSet(dataset,Number($('#rare-count').value)), predictions=predict(training,dataset.test), m=classificationMetrics(confusionMatrix(dataset.test,predictions));
 $('#rare-value').textContent=$('#rare-count').value;
 $('#accuracy').textContent=`${(m.accuracy*100).toFixed(1)}%`;
 $('#rare-sensitivity').textContent=`${(m.rareSensitivity*100).toFixed(1)}%`;
 $('#result').textContent=`${training.length} esempi di training. Il test resta invariato; confronta entrambe le metriche.`;
 scatter($('#training-plot'),training);scatter($('#test-plot'),dataset.test,predictions);
 const rows=[];for(const [set,points] of [['Training',training],['Test',dataset.test]])points.forEach((point,i)=>{const row=document.createElement('tr');[set,point.id,groupNames[point.group],point.x.toFixed(3),point.y.toFixed(3),set==='Test'?(predictions[i].label?'Positivo':'Negativo'):'—'].forEach(value=>{const cell=document.createElement('td');cell.textContent=value;row.append(cell);});rows.push(row);});$('#samples').replaceChildren(...rows);
 }
 on($('#rare-count'),'input',render);on($('#balance'),'click',()=>{$('#rare-count').value=80;render();});on($('#reset'),'click',()=>{$('#rare-count').value=2;render();});render();return cleanup;
}
