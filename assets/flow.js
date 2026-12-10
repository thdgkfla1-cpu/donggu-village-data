const byId=id=>document.getElementById(id);
let issuePage='overview';
function issueView(page){
 issuePage=page;
 for(const [id,key] of [['issueRaw','raw'],['issueNotes','notes'],['issueTableTitle','overview']])byId(id).closest('article').hidden=key!==page;
 document.querySelector('.issue-map').hidden=page!=='overview';
 document.querySelector('.issue-spread').classList.toggle('compact',page!=='overview');
 document.querySelectorAll('.issue-nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===page)));
}
document.querySelector('.issue-nav').onclick=e=>{const b=e.target.closest('[data-view]');if(b)issueView(b.dataset.view)};
issueView('overview');
function openRecord(title,content){
 const dialog=byId('record'),body=byId('recordBody'),copy=content.cloneNode(true);copy.hidden=false;copy.removeAttribute('id');
 byId('recordTitle').textContent=title;body.replaceChildren(copy);
 const proposal=copy.querySelector('.issue-proposal');
 if(proposal){const nav=document.createElement('nav');nav.className='issue-nav';['회의록 기록','AI 제안'].forEach((label,i)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{[...copy.children].forEach(c=>c.hidden=i?c!==proposal:c===proposal);[...nav.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};nav.append(b)});body.prepend(nav);nav.lastChild.click()}
 dialog.showModal();dialog.scrollTop=0;
}
(()=>{
 const back=byId('portalBack');let depth=0;
 const capture=()=>({tab:document.querySelector('.main-tab.active')?.id.slice(4),home:!byId('introScreen').classList.contains('hidden'),dong:portalAtlas.getSelected(),map:!byId('atlasMapPanel').hidden,group:byId('atlasMapGroup').value,metric:byId('detailMapMetricSelect').value,issue:byId('complaintSelect').value,report:byId('reportSelect').value,year:currentDiaryYear,phase:currentAgendaTab,view:issuePage,y:scrollY});
 document.addEventListener('click',e=>{if(!e.target.closest('#atlasReport,#atlasIssues,#diaryMap,.diary-links button,#issueDiary,#issueAtlas,.main-tab,#entry-village,#entry-complaint'))return;
 history.replaceState({portal:capture(),depth},'');queueMicrotask(()=>{history.pushState({portal:capture(),depth:++depth},'');back.hidden=false})},true);
 addEventListener('popstate',e=>{const s=e.state?.portal;if(!s)return;depth=e.state.depth;back.hidden=!depth;
 if(s.home)goHome();else{enterDashboard(s.tab==='tab4'?'complaint':'village');portalAtlas.selectDong(s.dong||'');switchMainTab(s.tab);
 const change=(id,v)=>{let n=byId(id);if([...n.options].some(o=>o.value===v)){n.value=v;n.dispatchEvent(new Event('change'))}};
 change('atlasMapGroup',s.group);change('detailMapMetricSelect',s.metric);portalAtlas.switchView(s.map?'map':'table');
 if(s.tab==='tab4'){chooseIssueDong(s.issue);issueView(s.view)}
 if(s.tab==='tab2'){change('reportSelect',s.report);document.querySelector('#diaryModes [data-tab="'+s.phase+'"]')?.click();document.querySelector('#diaryYears [data-year="'+s.year+'"]')?.click()}}
 requestAnimationFrame(()=>scrollTo({top:s.y,behavior:'instant'}))});
})();
