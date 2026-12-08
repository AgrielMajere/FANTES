export const REVIEW_PREFIX='[FANTES-MODEL-REVIEW]';
export function reviewIssue(model,comment,animation,draftId,variant=''){
 const body='FANTES-MODEL-ID: '+model.id+'\nFANTES-REVIEW-ID: '+draftId+'\n\nМодель: '+model.name+'\nДжерело: '+model.source+'\nАнімація: '+(animation||'Загальний вигляд')+(variant?'\nКомплектація: '+variant:'')+'\n\n### Зауваження\n'+comment.trim();
 return {title:REVIEW_PREFIX+' '+model.name,body};
}
export function indexReviews(issues){
 const result=new Map();
 for(const i of issues){if(i.pull_request||!String(i.title||'').startsWith(REVIEW_PREFIX))continue;
  const body=String(i.body||''),id=body.match(/^FANTES-MODEL-ID: ([^\r\n]+)$/m)?.[1]?.trim();if(!id)continue;
  const draftId=body.match(/^FANTES-REVIEW-ID: ([^\r\n]+)$/m)?.[1]?.trim();
  const comment=body.split('### Зауваження\n').slice(1).join('### Зауваження\n')||body;
  const status=i.state==='closed'?(i.state_reason==='not_planned'?'rejected':'done'):'open';
  const list=result.get(id)||[];list.push({number:i.number,url:i.html_url,comment,animation:body.match(/^Анімація: ([^\r\n]+)$/m)?.[1]||'',status,draftId,variant:body.match(/^Комплектація: ([^\r\n]+)$/m)?.[1]||''});result.set(id,list);
 }
 return result;
}
export function archiveModel(group,item,root){
 if(!item||typeof item.id!=='string'||!item.id.startsWith(group.id+':')||!/^models\/[a-f0-9]{20}\.glb$/.test(item.path))return null;
 return {...item,source:group.source,category:group.category,url:root+group.branch+'/'+item.path,kind:'archive'};
}
