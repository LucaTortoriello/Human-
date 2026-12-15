import { labs } from '../labs/registry.js';
import { renderOverview } from '../pages/overview.js';
import { renderLab } from '../pages/lab.js';
import { renderNotFound } from '../pages/not-found.js';
import {courseSections,topicId} from '../course/catalog.js';
import {presentationTarget} from '../presentation/model.js';
import {renderPresentation} from '../presentation/view.js';
import {mountPresentation} from '../presentation/controller.js';

export function resolveRoute(hash) {
  const fragment=hash.replace(/^#/, '') || '/';
  const [path,query='']=fragment.split('?');
  const params=new URLSearchParams(query);
  if(path==='/presentation'){
    const index=presentationTarget(hash);
    if(index>=0)return {path,title:'Presentazione',presentation:true,html:renderPresentation(index,labs),mount:main=>mountPresentation(main,index,labs)};
    return {path,title:'Pagina non trovata',html:renderNotFound()};
  }
  if (path === '/') {
    const chapter=params.get('chapter');
    return { path: '/', title: 'Panoramica', html: renderOverview(),target:/^(?:[1-9]|1[0-8])$/.test(chapter??'')?`course-chapter-${chapter}`:null };
  }
  const lab = labs.find(item => path === `/labs/${item.id}`);
  if (lab){const topic=courseSections.find(s=>s.id===params.get('topic')&&s.lab===lab.id);return { path, title: lab.title, html: renderLab(lab), mount: lab.mount,target:topic?topicId(topic.id):null };}
  return { path, title: 'Pagina non trovata', html: renderNotFound() };
}

export function startRouter(onNavigate) {
  const main = document.querySelector('#main-content');
  let unmount;
  function navigate({ initial = false } = {}) {
    const route = resolveRoute(window.location.hash);
    unmount?.();
    unmount = undefined;
    document.body.classList.toggle('presentation-active',Boolean(route.presentation));
    document.querySelector('#sidebar').inert=Boolean(route.presentation);
    main.innerHTML = route.html;
    document.title = `${route.title} — HUMAN+`;
    document.querySelector('#current-page').textContent = route.title;
    document.querySelectorAll('[data-route]').forEach(link => {
      if (link.dataset.route === route.path) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    onNavigate?.();
    unmount = route.mount?.(main);
    const target=route.target?document.getElementById(route.target):null;
    if(target){
      for(let element=target;element&&element!==main;element=element.parentElement)if(element.tagName==='DETAILS')element.open=true;
      target.querySelector('summary')?.focus({preventScroll:true});
      target.scrollIntoView({block:'start',behavior:'instant'});
    }else if (!initial) {
      main.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
  window.addEventListener('hashchange', () => navigate());
  navigate({ initial: true });
}
