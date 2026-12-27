(()=>{
'use strict';
function start(){
 const C=window.XGCInfestationCore,service=C.createSaveService(window.XGCProgress),$=id=>document.getElementById(id);
 const status=text=>{$('progress-file-status').textContent=text;};
 const snapshot=()=>{const save=service.snapshot();const sel=window.XGCPersonalMastery?.getSelection();if(Array.isArray(sel))save.personalMastery={selected:sel};return save;};
 const exportButton=$('export-json'),importButton=$('import-json'),fileInput=$('progress-json-file');
 if(!exportButton||!importButton||!fileInput)throw Error('Combined save controls unavailable');
 $('progress-files-description').textContent='Export all nine categories in one JSON. Older combined saves are upgraded on import; absent categories start empty. Legacy single-category saves change only their matching category. Unknown entry IDs are retained for future-compatible export, without counting toward progress. Keep your original backup.';
 exportButton.textContent='Export All Progress (9 categories)';importButton.textContent='Import Progress (legacy supported)';
 function importObject(value,{confirmed=false}={}){if(window.XGCInfestation?.isReadOnly())throw Error('Cannot replace progress while viewing a read-only save');service.validate(value);if(!confirmed&&!confirm('Replace progress from this save? Combined saves replace all nine categories; categories absent in old saves start empty. Export first to keep your current progress.'))return null;const result=service.apply(value);if(Array.isArray(value.personalMastery?.selected))window.XGCPersonalMastery?.setSelection(value.personalMastery.selected);window.dispatchEvent(new Event('xgc-progress-restored'));window.XGCDashboard?.refresh();return result;}
 exportButton.addEventListener('click',()=>{let url;try{const save=snapshot();url=URL.createObjectURL(new Blob([JSON.stringify(save,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='xgc-bo7-all-progress-'+save.exportedAt.replace(/[:.]/g,'-')+'.json';document.body.append(a);a.click();a.remove();status('Export requested: all nine categories included. Verify and keep your downloaded backup.');}catch(e){status('Export failed: '+e.message);}finally{if(url)setTimeout(()=>URL.revokeObjectURL(url),30000);}});
 importButton.addEventListener('click',()=>{if(window.XGCInfestation?.isReadOnly()){status('Import is disabled in read-only view.');return;}fileInput.value='';fileInput.click();});
 fileInput.addEventListener('change',async()=>{const file=fileInput.files[0];if(!file)return;importButton.disabled=true;try{if(file.size>1048576)throw Error('File exceeds the 1 MB limit');const result=importObject(JSON.parse(await file.text()));status(result?'Restored '+result.categories+' categories. Next export includes all nine.'+(result.retained?' '+result.retained+' unknown entries retained safely.':''):'Import cancelled.');}catch(e){status('Import failed: '+e.message);}finally{fileInput.value='';importButton.disabled=false;}});
 window.XGCSaveFiles={snapshot,serialize:()=>JSON.stringify(snapshot(),null,2),importObject,validate:service.validate};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
