import {reviewIssue,indexReviews,collectReviewDrafts} from './review-policy.mjs';
const prefix='fantes.model-review.draft:';
export const draftStorageKey=id=>prefix+id;
export function readReviewDraft(storage,id){try{return JSON.parse(storage.getItem(draftStorageKey(id))||'null')||{};}catch{return {};}}
export function persistReviewDraft(storage,id,value){
 // Never remove old text on refresh, upload, empty input, or server failure.
 if(typeof value.text!=='string'||!value.text.trim())return false;
 storage.setItem(draftStorageKey(id),JSON.stringify(value));return true;
}
export function reviewDraftsForModel(storage,model){
 return [model.id,...(model.aliases||[])].map(id=>({id,...readReviewDraft(storage,id)})).filter(x=>typeof x.text==='string'&&x.text.trim());
}
export function matchRemote(index,draft){
 const list=[...(index.get(draft.modelId)||[]),...(draft.canonicalId===draft.modelId?[]:index.get(draft.canonicalId)||[])];
 return list.find(n=>draft.draftId&&n.draftId===draft.draftId)||null;
}
export function makeSyncPlan(storage,models,issues){
 const index=indexReviews(issues);
 return collectReviewDrafts(storage,models).map(d=>{
  const remote=matchRemote(index,d);
  if(remote&&remote.comment.trim()===d.comment&&(!d.animation||remote.animation===d.animation)&&(!d.variant||remote.variant===d.variant))return {type:'unchanged',draft:d,remote};
  if(remote&&remote.status!=='open')return {type:'closed',draft:d,remote};
  return {type:remote?'update':'create',draft:d,remote};
 });
}
export function issuePayload(d){return reviewIssue({id:d.canonicalId,name:d.name,source:d.source},d.comment,d.animation,d.draftId,d.variant);}
