(() => {
'use strict';
const root=document.getElementById('bas-app'); if(!root) return;
let missingSource=false;
let loginMedia={...BAS_DATA.loginMedia},loginDevice='desktop';
let state=structuredClone(BAS_DATA.settings),savedState=JSON.stringify(BAS_DATA.settings),allowNavigation=false, sources={bricks:[],core:[],acss:[],wordpress:[],elementor:[],'oxygen-classic':[],breakdance:[],'oxygen-6':[],divi:[]},selected=0,preview=null,canUndo=!!BAS_DATA.canUndo;
const t=key=>BAS_DATA.i18n?.[key]||key;
// Shared workflows use the existing editor draft; only explicit save/restore writes branding.
let revision=BAS_DATA.revision,workflow={history:[],templates:{}},refreshFrame=0,colorRoot=null,colorInput=null,colorTrigger=null;
const colorDialog=document.createElement('dialog');colorDialog.className='bas-color-dialog';colorDialog.setAttribute('aria-label',t('Choose color'));
colorDialog.innerHTML=`<h2>${t('Choose color')}</h2><div class="bas-color-mount"></div><button type="button" class="button">${t('Done')}</button>`;
document.body.append(colorDialog);
// WordPress delegates these two slider names to react-colorful; localize within this host dialog only.
new MutationObserver(()=>{colorDialog.querySelectorAll('[role=slider]').forEach(slider=>{const label=slider.getAttribute('aria-label');if(label==='Color'||label==='Hue')slider.setAttribute('aria-label',t(label))});colorDialog.querySelectorAll('.bas-color-mount button.has-icon').forEach(button=>{if(!button.getAttribute('aria-label')&&!button.textContent.trim())button.setAttribute('aria-label',t('Copy color value'))})}).observe(colorDialog.querySelector('.bas-color-mount'),{childList:true,subtree:true});
colorDialog.querySelector('button').onclick=()=>colorDialog.close();
colorDialog.addEventListener('click',e=>{if(e.target===colorDialog){const r=colorDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)colorDialog.close()}});
colorDialog.addEventListener('close',()=>{colorRoot?.unmount();colorRoot=null;const input=colorInput,trigger=colorTrigger,label=trigger?.getAttribute('aria-label');colorInput=null;if(input?.isConnected)input.dispatchEvent(new Event('change',{bubbles:true}));const restored=trigger?.isConnected?trigger:Array.from(root.querySelectorAll('.bas-color-open')).find(button=>button.getAttribute('aria-label')===label);if(restored)restored.focus();else root.querySelector('#bas-source')?.focus()});
/**
 * Attach HEX fields to one reusable WordPress color dialog; never open an OS color picker.
 * @returns {void}
 */
function prepareColorControls(){root.querySelectorAll('.bas-color-hex').forEach(input=>{input.pattern='#[a-fA-F0-9]{6}';input.maxLength=7;input.setAttribute('aria-label',input.getAttribute('aria-label')||input.closest('label')?.querySelector('strong')?.textContent.trim()||input.closest('label')?.textContent.trim().slice(0,120)||t('Color'));const button=document.createElement('button');button.type='button';button.className='button bas-color-open';button.disabled=input.disabled;const context=input.dataset.iconColor?.split(':')[0],scope=context?t({frontend:'Website browser tab',admin:'WordPress admin browser tab',builder:'Builder editor browser tab'}[context])+' · ':'';button.setAttribute('aria-label',t('Choose color')+' · '+scope+input.getAttribute('aria-label'));button.innerHTML=`<span aria-hidden="true" style="background:${hex(input.value)}"></span>${t('Choose color')}`;button.onclick=()=>{if(input.disabled)return;colorInput=input;colorTrigger=button;colorDialog.setAttribute('aria-label',button.getAttribute('aria-label'));colorRoot=wp.element.createRoot(colorDialog.querySelector('.bas-color-mount'));/** Render the active WordPress ColorPicker. @returns {Object} */ function Picker(){const [color,setColor]=wp.element.useState(hex(input.value));return wp.element.createElement(wp.components.ColorPicker,{color,enableAlpha:false,onChange:value=>{if(/^#[0-9a-f]{8}$/i.test(value)&&value.endsWith('ff'))value=value.slice(0,7);if(!/^#[0-9a-f]{6}$/i.test(value))return;setColor(value);input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}))}})}colorRoot.render(wp.element.createElement(Picker));colorDialog.showModal();colorDialog.querySelector('button').focus()};input.parentElement.append(button);input.addEventListener('input',()=>{button.querySelector('span').style.background=hex(input.value)});});}
root.addEventListener('input',e=>{if(e.target.matches('.bas-color-hex')){e.target.setCustomValidity(/^#[0-9a-f]{6}$/i.test(e.target.value)?'':t('Enter a six-digit hex color, for example #245A91.'));if(!e.target.checkValidity()){updateDirty();e.stopImmediatePropagation();return}schedulePreview();}},true);
/**
 * Coalesce color changes into one animation-frame preview refresh.
 * @returns {void}
 */
function schedulePreview(){cancelAnimationFrame(refreshFrame);refreshFrame=requestAnimationFrame(()=>{const cs=colors();window.basSchemes=['balanced','calm','bold','dark'].map(m=>({...generate(cs,m,state.strength),...(m===state.mood?state.scheme_overrides:{})}));root.querySelectorAll('[data-card]').forEach((el,i)=>{const s=window.basSchemes[i];el.querySelector('.bas-mini').style.cssText=`--m:${s.menu};--b:${s.bar};--h:${s.highlight};--t:${s.text};--a:${s.button}`;el.querySelector('small').textContent=s.menu+' · '+s.highlight;const badge=el.querySelector('.bas-contrast'),a=contrast(s.menu,s.text),b=contrast(s.button,'#ffffff');badge.textContent=t('Contrast')+': '+t('Menu')+' '+a.toFixed(1)+':1 · '+t('Button')+' '+b.toFixed(1)+':1';badge.classList.toggle('bas-contrast-warn',Math.min(a,b)<4.5)});updateToolbarPreview();refreshEnvironment();refreshIconPreviews();refreshLoginPreview();refreshContrast();updateDirty();});}
/**
 * Open an accessible draft-review dialog and restore focus when it closes.
 * @param {*} title Localized dialog title.
 * @param {*} content Escaped or locally generated dialog markup.
 * @param {*} onApply Optional confirmed draft action.
 * @returns {HTMLDialogElement}
 */
function modal(title,content,onApply=null){const d=document.createElement('dialog');d.className='bas-workflow-dialog';d.setAttribute('aria-label',title);const trigger=document.activeElement;d.innerHTML=`<h2>${esc(title)}</h2>${content}<div class="bas-actions">${onApply?`<button class="button button-primary" data-apply>${t('Apply to draft')}</button>`:''}<form method="dialog"><button class="button" data-close>${t('Close')}</button></form></div>`;document.body.append(d);d.querySelector('[data-close]').onclick=event=>{event.preventDefault();HTMLDialogElement.prototype.close.call(d)};d.addEventListener('click',event=>{if(event.target===d){const box=d.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)HTMLDialogElement.prototype.close.call(d);}});if(onApply)d.querySelector('[data-apply]').onclick=()=>{const field=d.querySelector('input[required]');if(field&&!field.reportValidity())return;onApply(d);HTMLDialogElement.prototype.close.call(d)};d.addEventListener('close',()=>{d.remove();if(trigger?.isConnected)trigger.focus();else{const replacement=trigger?.classList.contains('bas-section-reset')?root.querySelector('[data-bas-tabpanel]:not([hidden]) .bas-section-reset'):null;(replacement||root.querySelector('[data-bas-tab][aria-selected="true"]')||root.querySelector('#bas-top-save'))?.focus();}});try{HTMLDialogElement.prototype.showModal.call(d);}catch(error){d.remove();throw error;}d.querySelector('[data-close]').focus();requestAnimationFrame(fitLoginPreviews);return d;}
/**
 * Request an authenticated workflow with the current editor revision.
 * @param {*} operation Known workflow operation identifier.
 * @param {*} settings Candidate settings or action payload.
 * @returns {Promise<Object>}
 */
async function workflowRequest(operation,settings={}){const b=new URLSearchParams({action:'bas_workflow',_ajax_nonce:BAS_DATA.nonce,revision,operation,settings:JSON.stringify(settings)}),r=await fetch(BAS_DATA.ajax,{method:'POST',credentials:'same-origin',body:b}),j=await r.json();if(!j.success)throw Error(typeof j.data==='string'?j.data:t('Save failed'));return j.data;}
/**
 * Load bounded template/history metadata without refreshing a stale editor revision.
 * @returns {Promise<void>}
 */
async function loadWorkflow(){try{const data=await workflowRequest('state');workflow=data;if(!revision)revision=data.revision;renderWorkflowLists();}catch(e){status(e.message)}}
/**
 * Render website-owned templates and this account’s restorable history.
 * @returns {void}
 */
function renderWorkflowLists(){const box=root.querySelector('#bas-workflow-list');if(!box)return;box.replaceChildren();const select=document.createElement('select');select.setAttribute('aria-label',t('Branding templates'));select.innerHTML=`<option value="">${t('Choose a template')}</option>`+Object.entries(workflow.templates||{}).map(([id,item])=>`<option value="${esc(id)}">${esc(item.name)}${item.origin==='network'?' · '+t('Network'):''}</option>`).join('');box.append(select);const apply=document.createElement('button');apply.type='button';apply.className='button';apply.textContent=t('Preview template');apply.onclick=()=>{const item=workflow.templates[select.value];if(item){if(item.origin==='network')reviewLatestNetworkTemplate();else reviewTemplate(item)}};box.append(apply);const remove=document.createElement('button');remove.type='button';remove.className='button';remove.textContent=t('Delete template');const updateRemove=()=>{remove.disabled=!select.value||!!workflow.templates[select.value]?.readonly;remove.title=workflow.templates[select.value]?.readonly?t('Manage this template in network settings.'):''};select.onchange=updateRemove;updateRemove();remove.onclick=()=>{if(!select.value||workflow.templates[select.value]?.readonly)return;persistentModal(t('Delete template'),`<p>${t('Delete this template? Website branding is retained.')}</p>`,async()=>{try{workflow=await workflowRequest('template_delete',{id:select.value});revision=workflow.revision;renderWorkflowLists()}catch(e){status(e.message)}})};box.append(remove);const list=document.createElement('ul');for(const entry of workflow.history||[]){const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.className='button';button.textContent=entry.date+' · '+entry.name;button.onclick=()=>persistentModal(t('Restore saved branding'),`<p>${t('This restores website settings and your prior personal color. Current settings are retained in history. Unsaved drafts will be replaced.')}</p>`,async()=>{try{const data=await workflowRequest('restore',{id:entry.id});state=data.settings;revision=data.revision;loginMedia=data.loginMedia||loginMedia;BAS_DATA.loginMedia={...loginMedia};savedState=JSON.stringify(state);qolCommitted();canUndo=false;selected=Math.max(0,['balanced','calm','bold','dark'].indexOf(state.mood));syncLoginMedia();draw();loadWorkflow();status(t('Branding restored.'))}catch(e){status(e.message)}});li.append(button);list.append(li);}const h=document.createElement('h3');h.textContent=t('Recent changes');box.append(h,list);if(!list.childNodes.length){const p=document.createElement('p');p.textContent=t('History begins with your next save. Up to ten entries are retained.');box.append(p)}renderNetworkUpdate();queueTabDraft();}
/**
 * Label an immediate template/history action distinctly from draft changes.
 * @param {*} title Localized dialog title.
 * @param {*} content Escaped or locally generated dialog markup.
 * @param {*} apply Confirmed immediate workflow action.
 * @returns {HTMLDialogElement}
 */
function persistentModal(title,content,apply){const d=modal(title,content,apply);d.querySelector('[data-apply]').textContent=t('Confirm change');return d;}
/**
 * Valuesummary.
 * @param {*} value Candidate value to summarize.
 * @returns {string}
 */
function valueSummary(value){if(value===true)return t('Enabled');if(value===false)return t('Disabled');if(value&&typeof value==='object')return t('Color collection');return String(value??'').slice(0,90)||t('None')}
/**
 * Collect at most 120 changed settings leaves for a bounded import comparison.
 * @param {*} before Saved value for comparison.
 * @param {*} after Proposed value for comparison.
 * @param {*} path Current setting path.
 * @param {*} rows Bounded comparison accumulator.
 * @returns {Array}
 */
function differences(before,after,path=[],rows=[]){const same=JSON.stringify(before)===JSON.stringify(after);if(same||rows.length>=120)return rows;if(path.length===1&&path[0]==='schemes'){rows.push({path,before:Object.values(before||{}).map(x=>x.name).join(', '),after:Object.values(after||{}).map(x=>x.name).join(', ')});return rows;}const object=after&&typeof after==='object'&&!Array.isArray(after);if(object&&path.length<3){const keys=new Set([...Object.keys(before&&typeof before==='object'?before:{}),...Object.keys(after)]);for(const key of keys)differences(before?.[key],after[key],[...path,key],rows);return rows;}rows.push({path,before,after});return rows;}

/**
 * Show proposed import differences before replacing the current draft.
 * @param {*} next Server-validated imported settings.
 * @param {*} message Localized result message.
 * @returns {void}
 */
function reviewImport(next,message,context=null){next={...structuredClone(BAS_DATA.defaults),...structuredClone(next)};if(next.source!=='manual'&&(!(sources[next.source]||[]).length||(groupedSources.includes(next.source)&&!(sources[next.source]||[]).some(palette=>palette.id===next.palette)))){for(const role of roles){next.manual[role]=next.scheme?.['brand_'+role]||next.manual[role];next.mapping[role]='';}next.source='manual';next.palette='';message+=' '+t('Unavailable source. Draft colors are retained as manual colors.');}const names=settingNames,rows=differences(state,next).map(({path,before,after})=>{const [key,...rest]=path,label=[t(names[key]||key),...rest.map(k=>t({primary:'Primary',secondary:'Secondary',tertiary:'Tertiary',accent:'Accent',frontend:'Website browser tab',admin:'WordPress admin browser tab',builder:'Builder editor browser tab',background:'Background color',foreground:'Foreground color',label:'Abbreviation (up to 3 characters)',symbol:'Symbol',menu:'Admin menu',submenu:'Admin submenu',bar:'Admin toolbar',brand_primary:'Primary',brand_secondary:'Secondary',brand_tertiary:'Tertiary',brand_accent:'Accent',toolbar_primary:'Primary',toolbar_secondary:'Secondary',toolbar_tertiary:'Tertiary',toolbar_accent:'Accent',highlight:'Highlight color',button:'Button color',link:'Link color',text:'Text color',page:'Page background',surface:'Surface',name:'Scheme name',enabled:'Enabled',audience:'Who can see contextual tab icons?',builder_style:'Builder color preset',environment_marker:'Mark the installation environment on generated favicons',frontend_mode:'Website browser tab',local:'Local',development:'Development',staging:'Staging',production:'Live'}[k]||k))].join(' · ');return `<tr><th>${esc(label)}</th><td>${esc(key.endsWith('_id')?t(before?'Image selected':'None'):valueSummary(before))}</td><td>${esc(key.endsWith('_id')?t(after?'Image selected':'None'):valueSummary(after))}</td></tr>`}).join('');modal(t('Review imported changes'),`<p>${esc(message)}</p>${context?.template?`<p><strong>${t('Template adoption summary')}</strong> · ${t('Changed values')}: ${differences(state,next).length}</p><p>${t('Local images, website text, labels and audience rules are retained.')}</p>`:''}<table class="widefat"><thead><tr><th>${t('Setting')}</th><th>${t('Current')}</th><th>${t('Imported')}</th></tr></thead><tbody>${rows}</tbody></table><p>${t('Nothing is applied to website branding until you save all changes.')}</p>`,()=>{state={...structuredClone(BAS_DATA.defaults),...structuredClone(next),active:context?.restore?(next.active||''):'',schemes:{...state.schemes,...next.schemes}};if(context?.restore)clearTabDraft();pendingTemplateOrigin=context?context.origin||'':'detach';selected=Math.max(0,['balanced','calm','bold','dark'].indexOf(state.mood));syncLoginMedia();draw();status(message)})}
/**
 * Strip images, site text, forced preferences and provider dependencies from a branding template.
 * @returns {Object}
 */
function portableDraft(){const o=structuredClone(draftSettings());for(const k of ['login_logo_id','login_banner_id','login_background_id'])o[k]=0;for(const k of ['login_heading','login_message','login_quote','login_quote_author'])o[k]='';o.delete_workflows=false;o.environment_audience='administrators';o.login_svg_confirmed=false;o.source='manual';o.palette='';for(const r of roles){o.manual[r]=o.scheme['brand_'+r]||o.manual[r];o.mapping[r]='';}o.environment_mode='auto';o.default_mode='off';o.icons.audience='capability';for(const c of ['frontend','admin','builder'])o.icons[c].label='';return o;}
/**
 * Download the portable draft locally without changing WordPress settings.
 * @returns {void}
 */
function exportPortable(){const dialog=modal(t('Export portable template'),`<label>${t('Template name')} <input required maxlength="80" value="${esc(state.name||'')}"></label>`,d=>{const name=d.querySelector('input').value.trim();if(!name)return;const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify({format:'bas/v1',template_name:name,portable:true,settings:portableDraft()},null,2)],{type:'application/json'}));a.href=url;a.download='brand-admin-schemes-template.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});dialog.querySelector('[data-apply]').textContent=t('Export portable template')}
/**
 * Schemeactions.
 * @returns {string}
 */
function schemeActions(){return `<div class="bas-actions"><button class="button" data-scheme-duplicate>${t('Duplicate scheme')}</button><button class="button" data-scheme-rename>${t('Rename scheme')}</button><button class="button" data-scheme-delete>${t('Delete scheme')}</button></div>`}
/**
 * Duplicate, rename or remove a named scheme in the draft after confirmation.
 * @param {*} action Known scheme-management action.
 * @returns {void}
 */
function manageScheme(action){if(action==='duplicate'){state.active='';state.name=(state.name||t('Color scheme'))+' · '+t('Copy');draw();return}if(action==='rename'){modal(t('Rename scheme'),`<label>${t('Scheme name')} <input name="scheme-name" required maxlength="80" value="${esc(state.name||'')}"></label>`,d=>{state.name=d.querySelector('input').value.trim();if(state.active&&state.schemes[state.active])state.schemes[state.active].name=state.name;draw()});return}if(!state.active)return;modal(t('Delete scheme'),`<p>${t('Delete the active scheme from this draft? Saving creates a new active scheme; other users may need to choose another scheme.')}</p>`,()=>{delete state.schemes[state.active];state.active='';state.name='';draw()})}

const resetGroups={colors:['source','palette','mapping','manual','locked_roles','gutenberg_palette'],atmosphere:['mood','strength','scheme_overrides'],scheme:['default_mode','frontend_bar','bar_color','environment_mode','environment_audience','environment_colors'],login:Object.keys(BAS_DATA.defaults).filter(k=>k.startsWith('login_')),icons:['icons']};
/**
 * Bind color, template, history and section-reset controls after an editor redraw.
 * @returns {void}
 */
function advancedBind(){prepareColorControls();const name=root.querySelector('#bas-name');if(name)name.title=state.name||'';for(const action of ['duplicate','rename','delete'])root.querySelector('[data-scheme-'+action+']')?.addEventListener('click',()=>manageScheme(action));
 root.querySelectorAll('[data-lock-role]').forEach(input=>input.onchange=()=>{const role=input.dataset.lockRole;state.locked_roles[role]=input.checked?colors()[role]:'';draw()});
 for(const [section,keys]of Object.entries(resetGroups)){const panel=root.querySelector('#bas-section-'+section);if(!panel)continue;const b=document.createElement('button');b.type='button';b.className='button bas-section-reset';b.textContent=t('Reset this section');b.onclick=()=>{modal(t('Reset this section'),`<p>${t('Reset this section in the draft? Save all changes to apply it.')}</p>`,()=>{for(const key of keys)state[key]=structuredClone(BAS_DATA.defaults[key]);if(section==='atmosphere')selected=0;if(section==='login')syncLoginMedia();draw()})};panel.append(b);}
 const transfer=root.querySelector('#bas-section-transfer');transfer.insertAdjacentHTML('beforeend',`<h3>${t('Branding templates')}</h3><p>${t('Portable templates exclude images, site text, initials and forced user defaults.')}</p><div class="bas-actions"><button type="button" class="button" id="bas-portable-export">${t('Export portable template')}</button><button type="button" class="button" id="bas-template-save">${t('Save branding template')}</button><button type="button" class="button" id="bas-gallery">${t('Compare saved and draft')}</button></div><div id="bas-workflow-list"></div><label><input id="bas-delete-workflows" type="checkbox" ${state.delete_workflows?'checked':''}> ${t('Remove saved templates and history when uninstalling BAS. Branding, images and personal colors are retained.')}</label>`);
 root.querySelector('#bas-delete-workflows').onchange=e=>state.delete_workflows=e.target.checked;root.querySelector('#bas-portable-export').onclick=exportPortable;root.querySelector('#bas-template-save').onclick=()=>persistentModal(t('Save branding template'),`<label>${t('Template name')} <input required maxlength="80"></label>`,async d=>{const name=d.querySelector('input').value.trim();if(!name)return;try{workflow=await workflowRequest('template_save',{name,settings:draftSettings()});revision=workflow.revision;renderWorkflowLists();status(t('Template saved. Website branding is unchanged.'))}catch(e){status(e.message)}});root.querySelector('#bas-gallery').onclick=gallery;renderWorkflowLists();
 const roleBox=root.querySelector('.bas-colors');if(roleBox)roleBox.insertAdjacentHTML('afterend',`<div class="bas-role-locks">${roles.map(r=>`<label><input type="checkbox" data-lock-role="${r}" ${state.locked_roles?.[r]?'checked':''}> ${t('Lock color')} · ${t(r[0].toUpperCase()+r.slice(1))}</label>`).join('')}</div><p class="description">${t('Color origin')}: ${state.source==='manual'?t('Manual colors'):esc(t(providerNames[state.source]||({core:'Core Framework',acss:'Automatic.css'})[state.source]||state.source))} · ${t('Locked roles retain their exact brand color.')}</p>`);
 root.querySelectorAll('[data-lock-role]').forEach(input=>input.onchange=()=>{const r=input.dataset.lockRole;state.locked_roles[r]=input.checked?colors()[r]:'';draw()});
 for(const r of roles){const control=root.querySelector(`[data-color="${r}"],[data-map="${r}"]`);if(control&&state.locked_roles?.[r]){control.disabled=true;const button=control.parentElement.querySelector('.bas-color-open');if(button)button.disabled=true}}
 for(const type of ['logo','banner','background'])if(state['login_'+type+'_id']&&!loginMedia[type]){const p=document.createElement('p');p.className='description';p.textContent=t('An image is unavailable. Choose a local replacement or remove the selection.');root.querySelector('#bas-section-login').append(p);}
 root.querySelectorAll('[data-icon-auto]').forEach(input=>input.addEventListener('change',()=>{const [c,k]=input.dataset.iconAuto.split(':');const picker=root.querySelector(`[data-icon-color="${c}:${k}"]`);const button=picker.parentElement.querySelector('.bas-color-open');if(button)button.disabled=picker.disabled}));
 root.querySelectorAll('[data-contrast-apply]').forEach(button=>button.onclick=()=>applyContrast(Number(button.dataset.contrastApply)));
}
/**
 * Compare saved and draft admin/login/favicon previews without changing either state.
 * @returns {void}
 */
function gallery(){const draft=structuredClone(state),draftSchemes=window.basSchemes,draftSelected=selected,draftMedia=loginMedia;function pane(o,label){state=o;if(label==='Saved'){state={...o,source:'manual',manual:Object.fromEntries(roles.map(r=>[r,o.scheme?.['brand_'+r]||o.manual[r]]))};}selected=Math.max(0,['balanced','calm','bold','dark'].indexOf(o.mood));window.basSchemes=['balanced','calm','bold','dark'].map(m=>({...generate(colors(),m,o.strength),...(m===o.mood?o.scheme_overrides:{})}));if(label==='Saved'&&o.scheme?.menu)window.basSchemes[selected]=o.scheme;loginMedia=label==='Saved'?{...BAS_DATA.loginMedia}:draftMedia;const html=`<section><h3>${t(label)}</h3>${card(o.scheme?.menu?o.scheme:window.basSchemes[selected],t('Admin preview'),selected)}${loginPreview()}<div class="bas-gallery-icons">${['frontend','admin','builder'].map(c=>iconPreviewSvg(c)).join('')}</div></section>`;return html;}let content;try{content=`<div class="bas-preview-gallery">${pane(JSON.parse(savedState),'Saved')}${pane(draft,'Draft')}</div>`;}finally{state=draft;selected=draftSelected;window.basSchemes=draftSchemes;loginMedia=draftMedia;}modal(t('Compare saved and draft'),content)}
/**
 * Offer a reviewed contrast adjustment affecting only the current draft.
 * @param {*} index Contrast row index.
 * @returns {void}
 */
function applyContrast(index){const s=window.basSchemes[selected];if(index<4){const fields=['menu','submenu','bar','button'],key=fields[index],before=s[key],after=darken(before);modal(t('Review contrast adjustment'),`<p>${esc(t('Current'))}: ${before} → ${esc(t('Suggested'))}: ${after}</p><div class="bas-contrast-sample" style="background:${after};color:#fff">Aa</div><p>${t('Only this draft changes. Review the previews before saving.')}</p>`,()=>{state.scheme_overrides[key]=after;if(index<3)state.scheme_overrides.text='#ffffff';draw()});}else{const p=loginPalette(),key=index===4?'page':'button',before=p[key],after=darken(before);modal(t('Review contrast adjustment'),`<p>${before} → ${after}</p>`,()=>{state.login_color_mode='custom';state.login_colors[key]=after;draw()});}}


const settingNames={"delete_workflows": "Workflow cleanup", "source": "Color source", "palette": "Palette", "mapping": "Color mapping", "manual": "Brand colors", "mood": "Atmosphere", "strength": "Brand strength", "locked_roles": "Locked colors", "scheme_overrides": "Contrast adjustments", "scheme": "Color scheme", "name": "Scheme name", "schemes": "Saved schemes", "active": "Active scheme", "default_mode": "Default for users", "frontend_bar": "Color frontend admin bar", "bar_color": "Frontend admin bar color", "environment_audience": "Environment badge visibility", "environment_mode": "Environment display", "environment_colors": "Status colors", "icons": "Browser tab icons", "gutenberg_palette": "Offer brand colors in the Gutenberg palette", "login_enabled": "Style the WordPress login", "login_layout": "Layout", "login_alignment": "Content alignment", "login_logo_id": "Customer logo", "login_banner_id": "Customer banner", "login_brand_mode": "Branding display", "login_quote": "Quote on the visual panel", "login_quote_author": "Attribution (optional)", "login_background_id": "Background image", "login_position_x": "Image focal point X", "login_position_y": "Image focal point Y", "login_overlay": "Gradient overlay strength", "login_heading": "Website title", "login_message": "Website tagline", "login_show_title": "Show website title", "login_show_tagline": "Show website tagline", "login_gradient": "Gradient", "login_svg_confirmed": "Safe SVG logos", "login_color_mode": "Login colors", "login_colors": "Login colors"};
// Editor conveniences keep draft-only changes separate from explicit server writes.
let loginPreviewState='login',providerDiagnostics={},pendingTemplateOrigin='',qolReady=false,pendingRecovery=null,draftTimer=0,groupTimer=0;
const mediaInfoCache=new Map(),groupPreferences={...(BAS_DATA.editorContext?.groups||{})};
/** Read a known setting leaf. @param {Object} object Settings object. @param {Array<string>} path Setting path. @returns {*} Value. */
function settingAt(object,path){return path.reduce((value,key)=>value?.[key],object)}
/** Write one existing setting leaf. @param {Object} object Settings object. @param {Array<string>} path Known path. @param {*} value New value. @returns {void} */
function setSettingAt(object,path,value){let target=object;for(const key of path.slice(0,-1)){if(!target[key]||typeof target[key]!=='object')target[key]={};target=target[key]}target[path.at(-1)]=structuredClone(value)}
/** Map visible controls to known setting paths. @param {HTMLElement} input Editor control. @returns {Array<string>|null} Known path. */
function fieldPath(input){
 if(input.dataset.color)return ['manual',input.dataset.color];
 if(input.dataset.loginColor)return ['login_colors',input.dataset.loginColor];
 if(input.dataset.iconColor)return ['icons',...input.dataset.iconColor.split(':')];
 if(input.dataset.envColor)return ['environment_colors',input.dataset.envColor];
 if(input.dataset.map)return ['mapping',input.dataset.map];
 if(input.dataset.iconLabel)return ['icons',input.dataset.iconLabel,'label'];
 if(input.dataset.iconSymbol)return ['icons',input.dataset.iconSymbol,'symbol'];
 if(input.dataset.lockRole)return ['locked_roles',input.dataset.lockRole];
 const iconIds={'bas-icons-enabled':'enabled','bas-icons-audience':'audience','bas-icon-environment':'environment_marker','bas-icons-frontend-mode':'frontend_mode','bas-icons-builder-style':'builder_style'};if(iconIds[input.id])return ['icons',iconIds[input.id]];
 const ids={'bas-name':'name','bas-strength':'strength','bas-source':'source','bas-palette':'palette','bas-default':'default_mode','bas-front':'frontend_bar','bas-bar-color':'bar_color','bas-gutenberg-palette':'gutenberg_palette','bas-environment-audience':'environment_audience','bas-environment-mode':'environment_mode','bas-delete-workflows':'delete_workflows'};
 if(ids[input.id])return [ids[input.id]];
 const key=input.id?.replace(/^bas-login-/,'login_').replaceAll('-','_');
 const aliases={login_enabled:'login_enabled',login_position_x:'login_position_x',login_position_y:'login_position_y',login_svg:'login_svg_confirmed'};
 const actual=aliases[key]||key;
 return actual?.startsWith('login_')&&Object.hasOwn(BAS_DATA.defaults,actual)?[actual]:null;
}
/** Name a changed setting using the same labels as import review. @param {Array<string>} path Known setting path. @returns {string} Localized name. */
function settingName(path){const names={primary:'Primary',secondary:'Secondary',tertiary:'Tertiary',accent:'Accent',page:'Page background',surface:'Surface',button:'Button color',background:'Background color',foreground:'Foreground color',frontend:'Website browser tab',admin:'WordPress admin browser tab',builder:'Builder editor browser tab'};return [t(settingNames[path[0]]||path[0]),...path.slice(1).map(key=>t(names[key]||key))].join(' · ')}
/** Refresh text indicators without rebuilding fields or losing focus. @returns {void} */
function markFieldChanges(){const saved=JSON.parse(savedState);root.querySelectorAll('[data-bas-setting]').forEach(input=>{const path=JSON.parse(input.dataset.basSetting),changed=JSON.stringify(settingAt(state,path))!==JSON.stringify(settingAt(saved,path)),tools=input.parentElement.querySelector(':scope>.bas-value-tools');input.classList.toggle('bas-field-changed',changed);if(tools){tools.hidden=!changed&&JSON.stringify(settingAt(state,path))===JSON.stringify(settingAt(BAS_DATA.defaults,path));tools.querySelector('.bas-field-change').hidden=!changed;tools.querySelector('button').disabled=input.disabled||JSON.stringify(settingAt(state,path))===JSON.stringify(settingAt(BAS_DATA.defaults,path));}});root.querySelectorAll('[data-bas-choice]').forEach(group=>{const path=JSON.parse(group.dataset.basChoice),changed=JSON.stringify(settingAt(state,path))!==JSON.stringify(settingAt(saved,path)),defaults=JSON.stringify(settingAt(state,path))===JSON.stringify(settingAt(BAS_DATA.defaults,path)),tools=group.querySelector(':scope>.bas-value-tools');group.classList.toggle('bas-field-changed',changed);if(tools){tools.hidden=!changed&&defaults;tools.querySelector('.bas-field-change').hidden=!changed;tools.querySelector('button').disabled=defaults;}});root.querySelectorAll('.bas-login-media>div').forEach(card=>{const type=card.querySelector('[data-login-media]')?.dataset.loginMedia;if(!type)return;const changed=state['login_'+type+'_id']!==saved['login_'+type+'_id'];card.classList.toggle('bas-field-changed',changed);const chip=card.querySelector('.bas-media-change');if(chip)chip.hidden=!changed;});}
/** Restore one value to the shipped default in the draft only. @param {Array<string>} path Known settings path. @returns {void} */
function resetValue(path){setSettingAt(state,path,settingAt(BAS_DATA.defaults,path));if(path[0]==='mood')selected=0;if(path[0].endsWith('_id')||path[0]==='login_svg_confirmed')syncLoginMedia();draw();status(t('Value reset in the draft. Save all changes to apply it.'))}
/** Add bounded reset controls, preview states and contextual conveniences once per redraw. @returns {void} */
function bindConveniences(){
 root.querySelectorAll('input:not([type=file]):not([type=hidden]),select,textarea').forEach(input=>{const path=fieldPath(input);if(!path||settingAt(BAS_DATA.defaults,path)===undefined||!input.closest('label'))return;input.dataset.basSetting=JSON.stringify(path);const tools=document.createElement('span');tools.className='bas-value-tools';const chip=document.createElement('small');chip.className='bas-field-change';chip.textContent=t('Changed');chip.hidden=true;const reset=document.createElement('button');reset.type='button';reset.className='button-link bas-value-reset';reset.textContent='↶';reset.title=t('Reset value')+' · '+settingName(path);reset.setAttribute('aria-label',reset.title);reset.onclick=event=>{event.preventDefault();resetValue(path)};tools.append(chip,reset);input.parentElement.append(tools);});
 for(const [selector,key]of [['.bas-login-alignment','login_alignment'],['.bas-login-brand-options','login_brand_mode'],['.bas-login-gradient-picker','login_gradient'],['.bas-cards','mood']]){const group=root.querySelector(selector);if(!group)continue;group.dataset.basChoice=JSON.stringify([key]);const tools=document.createElement('span');tools.className='bas-value-tools';const chip=document.createElement('small');chip.className='bas-field-change';chip.textContent=t('Changed');chip.hidden=true;const reset=document.createElement('button');reset.type='button';reset.className='button-link bas-value-reset';reset.textContent='↶';reset.title=t('Reset value')+' · '+settingName([key]);reset.setAttribute('aria-label',reset.title);reset.onclick=()=>resetValue([key]);tools.append(chip,reset);group.append(tools);}
 const bar=root.querySelector('.bas-sticky>div:first-child');if(bar){const button=document.createElement('button');button.type='button';button.className='button-link bas-review-changes';button.textContent=t('Review changes');button.onclick=reviewDraftChanges;bar.append(button);}
 const devices=root.querySelector('.bas-login-preview-tools');if(devices){const select=document.createElement('select');select.id='bas-login-preview-state';select.setAttribute('aria-label',t('Example login state'));select.innerHTML=[['login','Sign in'],['recovery','Password recovery'],['error','Example error']].map(([value,label])=>`<option value="${value}" ${value===loginPreviewState?'selected':''}>${esc(t(label))}</option>`).join('');select.onchange=()=>{loginPreviewState=select.value;refreshLoginPreview()};devices.prepend(select);}
 const sliders=root.querySelector('.bas-login-sliders');if(sliders){const center=document.createElement('button');center.type='button';center.className='button bas-center-image';center.textContent=t('Center image');center.onclick=()=>{state.login_position_x=state.login_position_y=50;for(const axis of ['x','y']){const field=root.querySelector('#bas-login-position-'+axis);field.value='50';field.nextElementSibling.textContent='50%'}refreshLoginPreview();updateDirty()};sliders.append(center);}
 root.querySelectorAll('details[data-bas-detail]').forEach(details=>{const key=details.dataset.basDetail;groupPreferences[key]=details.open;details.addEventListener('toggle',()=>{if(!details.isConnected||groupPreferences[key]===details.open)return;groupPreferences[key]=details.open;detailState[key]=details.open;clearTimeout(groupTimer);groupTimer=setTimeout(()=>editorTool('groups',groupPreferences).catch(()=>status(t('Group preferences could not be saved. Branding is unchanged.'))),350);});});
 root.querySelectorAll('.bas-login-media-info').forEach(info=>{const chip=document.createElement('small');chip.className='bas-field-change bas-media-change';chip.textContent=t('Changed');chip.hidden=true;info.append(chip);});
 const transfer=root.querySelector('#bas-section-transfer');if(transfer){const button=document.createElement('button');button.type='button';button.className='button';button.id='bas-diagnostics';button.textContent=t('Copy diagnostic report');button.onclick=diagnosticDialog;transfer.append(button);}
 const source=root.querySelector('#bas-section-colors');if(source){const details=document.createElement('details');details.className='bas-source-diagnostics';const summary=document.createElement('summary');summary.textContent=t('Why are colors missing?');details.append(summary);const select=document.createElement('select');select.setAttribute('aria-label',t('Palette provider'));select.innerHTML=Object.entries({core:'Core Framework',acss:'Automatic.css',...providerNames}).map(([id,name])=>`<option value="${id}">${esc(t(name))}</option>`).join('');select.value=state.source==='manual'?'wordpress':state.source;const info=document.createElement('p');const render=()=>{const entries=Object.entries(providerDiagnostics[select.value]||{}),labels={transparent:'Transparency',dynamic:'Dynamic expressions',responsive:'Responsive values',gradient:'Gradients',unsupported:'Unsupported color format',invalid_entry:'Invalid entry',duplicate:'Duplicate identifier',generated:'Colors generated by BAS'};info.textContent=t('Only supported solid colors are imported. Sources are never changed.')+' '+(select.value==='core'?t('Core Framework reads six-digit HEX colors from its generated stylesheet.'):select.value==='bricks'?t('This adapter reads six-digit HEX colors from the palette.'):'')+' '+(entries.length?entries.map(([key,count])=>t(labels[key]||'Unsupported color format')+': '+count).join(' · '):t('No skipped entries recorded. An unavailable source may be inactive or have no readable palette.'));};select.onchange=render;render();details.append(select,info);source.append(details);}
 renderRecovery();renderNetworkUpdate();mediaDetails();markFieldChanges();
}
/** Send a nonce- and capability-protected editor utility request. @param {string} operation Known operation. @param {Object} settings Bounded payload. @returns {Promise<Object>} Result. */
async function editorTool(operation,settings={}){const body=new URLSearchParams({action:'bas_editor_tools',_ajax_nonce:BAS_DATA.nonce,operation,settings:JSON.stringify(settings)}),response=await fetch(BAS_DATA.ajax,{method:'POST',credentials:'same-origin',body}),data=await response.json();if(!data.success)throw Error(typeof data.data==='string'?data.data:t('Request failed'));return data.data;}
/** Review grouped draft changes without saving or changing them. @returns {void} */
function reviewDraftChanges(){const rows=differences(JSON.parse(savedState),state),groups=tabDefinitions.map(tab=>({name:t(tab.label),count:rows.filter(row=>tab.keys.includes(row.path[0])).length})).filter(item=>item.count);modal(t('Review changes'),`<p>${t('These changes are not saved yet.')}</p>${pendingTemplateOrigin?`<p>${t('The network template selection is not saved yet.')}</p>`:''}${rows.length?`<ul>${groups.map(item=>`<li>${esc(item.name)}: ${item.count}</li>`).join('')}</ul><table class="widefat"><thead><tr><th>${t('Setting')}</th><th>${t('Saved')}</th><th>${t('Draft')}</th></tr></thead><tbody>${rows.map(row=>`<tr><th>${esc(settingName(row.path))}</th><td>${esc(valueSummary(row.before))}</td><td>${esc(valueSummary(row.after))}</td></tr>`).join('')}</tbody></table>`:`<p>${t('No settings changes.')}</p>`}<p>${t('Up to 120 changed values are shown. Use Save all changes to apply the complete draft.')}</p>`);}
/** Show allowlisted diagnostic data with an explicit copy action and selectable fallback. @returns {Promise<void>} */
async function diagnosticDialog(){try{const data=await editorTool('diagnostics'),text=JSON.stringify(data,null,2),dialog=modal(t('Diagnostic report'),`<p>${t('Versions and provider availability only. No URLs, accounts, credentials or branding contents are included.')}</p><textarea class="bas-diagnostic-text" readonly aria-label="${esc(t('Diagnostic report'))}">${esc(text)}</textarea><button type="button" class="button" data-copy-report>${t('Copy report')}</button><p role="status" data-copy-status></p>`);dialog.querySelector('[data-copy-report]').onclick=async()=>{try{await navigator.clipboard.writeText(text);dialog.querySelector('[data-copy-status]').textContent=t('Report copied.')}catch(error){dialog.querySelector('textarea').select();dialog.querySelector('[data-copy-status]').textContent=t('Select and copy the report manually.')}};}catch(error){status(error.message)}}
/** Resolve local attachment metadata lazily, suppressing outdated async responses. @returns {void} */
function mediaDetails(){if(activeTab!=='login'||!window.wp?.media?.attachment)return;root.querySelectorAll('.bas-login-media>div').forEach(card=>{const type=card.querySelector('[data-login-media]')?.dataset.loginMedia;if(!type)return;const id=Number(state['login_'+type+'_id']||(type==='logo'?BAS_DATA.mediaDefaults?.logo:0));card.querySelector('.bas-image-meta')?.remove();if(!id)return;const details=document.createElement('details');details.className='bas-image-meta';details.innerHTML=`<summary>${t('Image details')}</summary>`;card.append(details);if(!mediaInfoCache.has(id)){const model=wp.media.attachment(id);mediaInfoCache.set(id,model.fetch().then(()=>({filename:String(model.get('filename')||''),width:Number(model.get('width')||0),height:Number(model.get('height')||0)})));}mediaInfoCache.get(id).then(info=>{if(!details.isConnected||id!==Number(state['login_'+type+'_id']||(type==='logo'?BAS_DATA.mediaDefaults?.logo:0)))return;const summary=details.querySelector('summary');summary.textContent=info.filename||t('Image details');summary.title=[info.filename,info.width&&info.height?info.width+' × '+info.height+' px':''].filter(Boolean).join(' · ');const paragraph=document.createElement('p');paragraph.textContent=info.width&&info.height?info.width+' × '+info.height+' px · ':'';const link=document.createElement('a');link.href=BAS_DATA.mediaEditBase+id;link.target='_blank';link.rel='noopener noreferrer';link.textContent=t('Open in Media Library');paragraph.append(link);details.append(paragraph);}).catch(()=>{details.querySelector('summary').textContent=t('Image information unavailable.');});});}
/** Build a template draft while retaining website-owned identity and audience settings. @param {Object} item Stored template. @returns {Object} Candidate draft. */
function templateCandidate(item){const next=structuredClone(item.settings);for(const key of ['login_logo_id','login_banner_id','login_background_id','login_svg_confirmed','login_heading','login_message','login_quote','login_quote_author','default_mode','environment_mode','environment_audience','delete_workflows'])next[key]=structuredClone(state[key]);next.icons.audience=state.icons.audience;for(const context of ['frontend','admin','builder'])next.icons[context].label=state.icons[context].label;return {...next,name:item.name};}
/** Review an explicit template selection, including retained local values. @param {Object} item Validated stored template. @returns {void} */
function reviewTemplate(item){reviewImport(templateCandidate(item),t('Template loaded for review.'),{origin:item.origin==='network'?item.fingerprint:'detach',template:true});}
/** Render one quiet network update hint only for a tracked prior adoption. @returns {void} */
function renderNetworkUpdate(){const box=root.querySelector('#bas-workflow-list');if(!box)return;box.querySelector('.bas-network-update')?.remove();box.querySelector('.bas-template-pending')?.remove();if(/^[a-f0-9]{64}$/.test(pendingTemplateOrigin)){const pending=document.createElement('div');pending.className='bas-template-pending';const text=document.createElement('p');text.textContent=t('The network template selection is not saved yet.');const detach=document.createElement('button');detach.type='button';detach.className='button';detach.textContent=t('Keep draft independent');detach.onclick=()=>modal(t('Keep draft independent'),`<p>${t('Save this draft without a network template reference? Branding changes only when you save.')}</p>`,()=>{pendingTemplateOrigin='detach';renderWorkflowLists();updateDirty()});pending.append(text,detach);box.append(pending);}const origin=workflow.template_origin,item=workflow.templates?.['network-starter'];if(!origin?.fingerprint||item?.fingerprint===origin.fingerprint)return;const note=document.createElement('div');note.className='bas-network-update';const text=document.createElement('p');text.textContent=t(item?'Your previously used network template has changed. Local branding stays unchanged until you review and save.':'Your previously used network template is no longer available. Local branding is retained.');note.append(text);if(item){const button=document.createElement('button');button.type='button';button.className='button';button.textContent=t('Review network template update');button.onclick=reviewLatestNetworkTemplate;note.append(button);}box.prepend(note);}
/** Fetch the latest network template before an explicit review, preserving the editor revision. @returns {Promise<void>} */
async function reviewLatestNetworkTemplate(){try{workflow=await workflowRequest('state');renderWorkflowLists();const item=workflow.templates?.['network-starter'];if(item)reviewTemplate(item);else status(t('Your previously used network template is no longer available. Local branding is retained.'));}catch(error){status(error.message)}}
/** Storage key separates website and current account; sessionStorage is scoped to this tab. @returns {string} Key. */
function draftKey(){return 'bas-tab-draft-v1:'+BAS_DATA.editorContext?.scope;}
/** Remove a completed or explicitly discarded tab draft. @returns {void} */
function clearTabDraft(){try{sessionStorage.removeItem(draftKey())}catch(error){}pendingRecovery=null;clearTimeout(draftTimer);}
/** Clear temporary draft provenance only after a successful explicit commit. @returns {void} */
function qolCommitted(){clearTabDraft();pendingTemplateOrigin='';}
/** Queue at most one bounded valid draft backup; never replace a pending recovery offer. @returns {void} */
function queueTabDraft(){if(!qolReady||pendingRecovery||!BAS_DATA.editorContext?.scope)return;clearTimeout(draftTimer);draftTimer=setTimeout(persistTabDraft,350);}
/** Flush a bounded valid backup synchronously before navigation. @returns {void} */
function persistTabDraft(){if(allowNavigation||!qolReady||pendingRecovery||!BAS_DATA.editorContext?.scope||root.querySelector('.bas-color-hex:invalid'))return;try{if(!isDirty()){sessionStorage.removeItem(draftKey());return;}const payload=JSON.stringify({schema:1,scope:BAS_DATA.editorContext.scope,build:BAS_DATA.editorContext.build,revision,time:Date.now(),origin:pendingTemplateOrigin,settings:draftSettings()});if(payload.length<=300000)sessionStorage.setItem(draftKey(),payload);}catch(error){status(t('Tab draft backup is unavailable. Save or export your draft before leaving.'));}}
window.addEventListener('pagehide',persistTabDraft);

/** Check a persisted draft once, without applying it or updating the editor revision. @returns {void} */
function initializeConveniences(){if(qolReady)return;if(!BAS_DATA.editorContext?.scope){qolReady=true;return;}try{const text=sessionStorage.getItem(draftKey());if(text&&text.length<=300000){const data=JSON.parse(text);if(data?.schema===1&&data.scope===BAS_DATA.editorContext?.scope&&data.build===BAS_DATA.editorContext?.build&&Number.isFinite(data.time)&&Date.now()-data.time<86400000&&data.time<Date.now()+300000&&data.settings&&typeof data.settings==='object')pendingRecovery=data;else sessionStorage.removeItem(draftKey());}}catch(error){}qolReady=true;renderRecovery();}
/** Download an old draft locally even when its server baseline has changed. @returns {void} */
function exportRecoveredDraft(){if(!pendingRecovery)return;const url=URL.createObjectURL(new Blob([JSON.stringify({format:'bas/v1',settings:pendingRecovery.settings},null,2)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='brand-admin-schemes-recovered-draft.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
/** Recheck the live server revision and sanitize a recovered draft before explicit review. @returns {Promise<void>} */
async function reviewRecoveredDraft(){if(!pendingRecovery)return;try{const fresh=await workflowRequest('state');if(fresh.revision!==revision||fresh.revision!==pendingRecovery.revision){pendingRecovery.stale=true;renderRecovery();return;}const result=await post('bas_import',{format:'bas/v1',settings:pendingRecovery.settings});const active=pendingRecovery.settings.active;if(Object.hasOwn(JSON.parse(savedState).schemes||{},active))result.settings.active=active;reviewImport(result.settings,t('Recovered draft. Nothing is saved automatically.'),{restore:true,origin:pendingRecovery.origin||''});}catch(error){status(error.message)}}
/** Offer restore/export/discard and visibly block restoring an outdated baseline. @returns {void} */
function renderRecovery(){root.querySelector('#bas-draft-recovery')?.remove();if(!pendingRecovery)return;const stale=pendingRecovery.stale||pendingRecovery.revision!==revision,box=document.createElement('section');box.id='bas-draft-recovery';box.className='bas-draft-recovery';box.setAttribute('aria-label',t('Draft recovery'));const text=document.createElement('p');text.textContent=t(stale?'Saved settings changed. This old draft can be exported or discarded; it will not overwrite newer settings.':'An unsaved draft from this tab is available. Review it before restoring.');box.append(text);for(const [label,action]of [['Review recovered draft',reviewRecoveredDraft],['Export draft',exportRecoveredDraft],['Discard tab backup',()=>{clearTabDraft();renderRecovery();queueTabDraft()}]]){if(stale&&label==='Review recovered draft')continue;const button=document.createElement('button');button.type='button';button.className='button';button.textContent=t(label);button.onclick=action;box.append(button);}root.querySelector('.bas-sticky')?.after(box);}

const tabDefinitions=[
 {id:'colors',label:'Colors & schemes',sections:['colors','atmosphere','saved-schemes'],keys:['source','palette','mapping','manual','locked_roles','mood','strength','scheme_overrides','name','schemes','active','gutenberg_palette']},
 {id:'admin',label:'Admin & toolbar',sections:['scheme'],keys:['default_mode','frontend_bar','bar_color','environment_mode','environment_audience','environment_colors']},
 {id:'login',label:'Login',sections:['login'],keys:Object.keys(BAS_DATA.defaults).filter(k=>k.startsWith('login_'))},
 {id:'icons',label:'Browser tabs',sections:['icons'],keys:['icons']},
 {id:'transfer',label:'Templates & history',sections:['transfer'],keys:['delete_workflows']}
];
let activeTab='colors';const detailState={...(BAS_DATA.editorContext?.groups||{})};
/** Resolve current and legacy section fragments without changing the saved branding.
 * @returns {string} Known tab identifier, falling back to colors.
 */
function tabFromHash(){const key=location.hash.replace(/^#bas-(?:tab|section)-/,'');return tabDefinitions.find(tab=>tab.id===key||tab.sections.includes(key))?.id||'colors';}
activeTab=tabFromHash();
/** Activate one panel, leaving every control and the shared draft mounted.
 * @param {string} id Known tab identifier.
 * @param {boolean} focus Whether to focus the selected tab.
 * @param {boolean} remember Whether to replace the navigation fragment.
 * @returns {void}
 */
function selectTab(id,focus=false,remember=true){if(!tabDefinitions.some(tab=>tab.id===id))return;activeTab=id;root.closest('.bas-root')?.classList.toggle('bas-login-wide',id==='login');clearPreview();root.querySelectorAll('[data-bas-tab]').forEach(button=>{const on=button.dataset.basTab===id;button.setAttribute('aria-selected',String(on));button.tabIndex=on?0:-1;if(on&&focus)button.focus()});root.querySelectorAll('[data-bas-tabpanel]').forEach(panel=>panel.hidden=panel.dataset.basTabpanel!==id);if(remember)history.replaceState(history.state,'','#bas-tab-'+id);requestAnimationFrame(fitLoginPreviews);if(id==='login')mediaDetails();}
/** Surface validation targets even when their tab or details group is closed.
 * @param {HTMLElement|null} control Invalid or review-required control.
 * @returns {void}
 */
function revealControl(control){if(!control)return;const panel=control.closest('[data-bas-tabpanel]');if(panel)selectTab(panel.dataset.basTabpanel);for(let parent=control.parentElement;parent&&parent!==root;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;}
/** Mark tabs with changed settings; presentation state is never serialized into branding.
 * @returns {void}
 */
function updateTabMarkers(){let saved;try{saved=JSON.parse(savedState)}catch{return}for(const tab of tabDefinitions){const button=root.querySelector('[data-bas-tab="'+tab.id+'"]');if(!button)continue;const dirty=tab.keys.some(key=>JSON.stringify(state[key])!==JSON.stringify(saved[key]))||!!root.querySelector('#bas-tabpanel-'+tab.id+' .bas-color-hex:invalid');button.classList.toggle('is-dirty',dirty);button.setAttribute('aria-label',t(tab.label)+(dirty?' · '+t('Unsaved changes'):''));}}
/** Group already bound controls in themed tabs while preserving existing actions and IDs.
 * @returns {void}
 */
function arrangeTabs(){if(setupStep)return;const nav=root.querySelector('.bas-section-nav');nav.className='bas-section-nav bas-tabs';nav.setAttribute('role','tablist');nav.setAttribute('aria-label',t('Branding sections'));nav.innerHTML=tabDefinitions.map(tab=>`<button type="button" class="bas-tab" role="tab" id="bas-tab-${tab.id}" data-bas-tab="${tab.id}" aria-controls="bas-tabpanel-${tab.id}" aria-selected="false">${esc(t(tab.label))}<span class="bas-tab-dirty" aria-hidden="true">•</span></button>`).join('');
 const scheme=root.querySelector('#bas-section-scheme'),saved=document.createElement('section');saved.id='bas-section-saved-schemes';saved.className='bas-panel';saved.innerHTML=`<h2>${esc(t('Saved schemes'))}</h2>`;saved.append(scheme.querySelector('.bas-row'));const actions=scheme.querySelector('.bas-actions');if(actions)saved.append(actions);scheme.before(saved);scheme.querySelector('h2').textContent=t('Admin & toolbar');
 const gutenberg=scheme.querySelector('.bas-gutenberg-option');root.querySelector('#bas-section-colors').append(gutenberg);
 for(const tab of tabDefinitions){const panel=document.createElement('div');panel.id='bas-tabpanel-'+tab.id;panel.dataset.basTabpanel=tab.id;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby','bas-tab-'+tab.id);for(const section of tab.sections){const node=root.querySelector('#bas-section-'+section);if(node)panel.append(node);}if(tab.id==='colors'){const drift=root.querySelector('.bas-drift');if(drift)panel.prepend(drift);}root.append(panel);}
 arrangeLogin();
 const buttons=[...nav.querySelectorAll('[role=tab]')];buttons.forEach((button,index)=>{button.onclick=()=>selectTab(button.dataset.basTab);button.onkeydown=event=>{let target;if(event.key==='ArrowRight')target=(index+1)%buttons.length;if(event.key==='ArrowLeft')target=(index+buttons.length-1)%buttons.length;if(event.key==='Home')target=0;if(event.key==='End')target=buttons.length-1;if(target!==undefined){event.preventDefault();selectTab(buttons[target].dataset.basTab,true);}}});selectTab(activeTab,false,false);
}
/** Keep login controls beside their preview, with optional settings in persistent native details.
 * @returns {void}
 */
function arrangeLogin(){const panel=root.querySelector('#bas-section-login'),layout=document.createElement('div'),controls=document.createElement('div'),preview=document.createElement('div');layout.className='bas-login-columns';controls.className='bas-login-edit';preview.className='bas-login-live';let inPreview=false;for(const child of [...panel.children]){if(child.classList.contains('bas-login-preview-heading'))inPreview=true;(inPreview?preview:controls).append(child);}const audit=document.createElement('div');audit.id='bas-login-contrast-audit';audit.innerHTML=contrastPanel('login');preview.append(audit);audit.querySelectorAll('[data-contrast-apply]').forEach(b=>b.onclick=()=>applyContrast(Number(b.dataset.contrastApply)));const dock=document.createElement('div');dock.className='bas-login-preview-dock';for(const node of [...preview.children]){if(node.classList.contains('bas-login-preview-heading')||node.id==='bas-login-preview')dock.append(node);}preview.prepend(dock);layout.append(controls,preview);panel.append(layout);
 const groups=[['images','Logo & images',['.bas-login-brand-options','.bas-login-media','.bas-login-sliders']],['texts','Text & quote',['.bas-login-text-settings','.bas-login-quote-fields']],['colors','Colors & background',['.bas-login-gradient-picker','.bas-login-color-options']]];
 for(const [id,title,selectors] of groups){const details=document.createElement('details');details.dataset.basDetail='login-'+id;details.className='bas-login-detail';details.open=detailState[details.dataset.basDetail]??id==='images';const summary=document.createElement('summary');summary.textContent=t(title);details.append(summary);for(const selector of selectors){const node=controls.querySelector(selector);if(node)details.append(node);}controls.append(details);}
 compactLogin(controls,preview,dock);
}
/**
 * Condense login controls while retaining labels, help text and bound actions.
 * @param {HTMLElement} controls Left editing column.
 * @param {HTMLElement} preview Right preview column.
 * @param {HTMLElement} dock Sticky device preview container.
 * @returns {void}
 */
function compactLogin(controls,preview,dock){
 const heading=dock.querySelector('.bas-login-preview-heading');
 const tools=document.createElement('div');tools.className='bas-login-preview-tools';
 const devices=heading.querySelector('.bas-device-buttons');
 devices.querySelectorAll('button').forEach(button=>button.querySelector('span').classList.add('screen-reader-text'));
 tools.append(devices);
 const real=preview.querySelector('#bas-login-real-preview'),link=preview.querySelector('a[target="_blank"]');
 if(real){const parent=real.parentElement;real.textContent=t('View saved');real.title=t('Preview saved login in a dialog');real.setAttribute('aria-label',t('Preview saved login in a dialog'));tools.append(real);parent.remove();}
 if(link){const parent=link.parentElement;link.textContent=t('New tab')+' ↗';link.classList.add('button');link.title=t('Preview login in a new tab');link.setAttribute('aria-label',t('Preview login in a new tab'));tools.append(link);parent.remove();}
 heading.append(tools);
 const status=document.createElement('small');status.id='bas-login-draft-status';status.setAttribute('aria-live','polite');heading.append(status);
 const oldHint=[...preview.children].find(node=>node.classList.contains('description'));oldHint?.remove();
 const reset=preview.querySelector('.bas-section-reset');if(reset){reset.textContent=t('Reset login');controls.append(reset);}
 controls.querySelectorAll('.bas-login-media>div').forEach(card=>{
  const thumb=card.querySelector('.bas-login-media-thumb'),name=card.querySelector('strong'),choose=card.querySelector('[data-login-media]'),remove=card.querySelector('[data-login-remove]');
  const info=document.createElement('div');info.className='bas-login-media-info';const actions=document.createElement('div');actions.className='bas-login-media-actions';
  choose.textContent=t(loginMedia[choose.dataset.loginMedia]?'Change':'Choose');remove.textContent=t('Remove');
  for(const [button,label]of [[choose,'Choose image'],[remove,'Remove image']]){button.title=t(label)+': '+name.textContent;button.setAttribute('aria-label',button.title);actions.append(button);}
  info.append(name,actions);card.prepend(thumb,info);
 });
 controls.querySelectorAll('.bas-login-sliders>label').forEach(label=>{
  const slider=label.querySelector('input'),output=label.querySelector('output');if(!slider||!output)return;
  const caption=document.createElement('span');caption.className='bas-login-slider-caption';
  [...label.childNodes].filter(node=>node.nodeType===Node.TEXT_NODE).forEach(node=>caption.append(node));
  // The range handler uses nextElementSibling to update this output.
  label.prepend(caption);label.append(slider,output);
 });
 let helpIndex=0;
 controls.querySelectorAll('p.description').forEach(paragraph=>{
  // Keep the SVG requirement visible, together with the existing explicit confirmation.
  if(paragraph.textContent===t('Install and activate Safe SVG to use sanitized SVG logos.'))return;
  const help=document.createElement('details');help.className='bas-login-help';const summary=document.createElement('summary');
  const context=paragraph.closest('.bas-login-detail')?.querySelector(':scope>summary')?.textContent||t('Login design');
  summary.title=t('More information');summary.setAttribute('aria-label',t('More information')+': '+context);summary.innerHTML='<span aria-hidden="true">ⓘ</span>';
  paragraph.id='bas-login-help-'+(++helpIndex);const previous=paragraph.previousElementSibling;
  if(previous?.matches('input,textarea,select'))previous.setAttribute('aria-describedby',paragraph.id);
  paragraph.before(help);help.append(summary,paragraph);
 });
 const surprise=controls.querySelector('[data-login-gradient="surprise"]>span:last-child');if(surprise)surprise.textContent=t('Surprise');
 for(const button of [...devices.querySelectorAll('button'),...controls.querySelectorAll('[data-login-alignment]')]){const tooltip=document.createElement('span');tooltip.className='bas-login-tooltip';tooltip.setAttribute('aria-hidden','true');tooltip.textContent=button.getAttribute('aria-label');button.append(tooltip);button.classList.add('bas-has-tooltip');button.removeAttribute('title');button.addEventListener('keydown',event=>{if(event.key==='Escape')button.classList.add('bas-tooltip-dismissed');});for(const event of ['blur','mouseleave'])button.addEventListener(event,()=>button.classList.remove('bas-tooltip-dismissed'));}
}

window.addEventListener('hashchange',()=>{if(!setupStep)selectTab(tabFromHash(),false,false)});

const roles=['primary','secondary','tertiary','accent'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hex=s=>/^#[0-9a-f]{6}$/i.test(s||'')?s:'#3858e9';
const rgb=s=>{s=hex(s).slice(1);return [0,2,4].map(i=>parseInt(s.slice(i,i+2),16))};
const toHex=v=>'#'+v.map(n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>toHex(rgb(a).map((v,i)=>v*(1-t)+rgb(b)[i]*t));
const light=s=>{const c=rgb(s).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=light(a),y=light(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const textOn=bg=>contrast(bg,'#ffffff')>=4.5?'#ffffff':'#17202b';
const darken=(s,target=4.5)=>{let c=hex(s);for(let i=0;i<18&&contrast(c,'#ffffff')<target;i++) c=mix(c,'#000000',.10);return c};
const groupedSources=['bricks','wordpress','elementor','oxygen-classic','breakdance','oxygen-6','divi'];
const providerNames={bricks:'Bricks Builder',wordpress:'WordPress / Site Editor',elementor:'Elementor', 'oxygen-classic':'Oxygen Classic',breakdance:'Breakdance','oxygen-6':'Oxygen 6+',divi:'Divi 5'};
/** Resolve the selected palette from a source without changing owner settings. @returns {Array} Readable colors. */
const palette=()=>groupedSources.includes(state.source)?(sources[state.source]||[]).find(p=>p.id===state.palette)?.colors||[]:state.source==='core'?sources.core:state.source==='acss'?sources.acss:[];
/**
 * Resolve brand roles from provider mappings, stored fallback colors and exact color locks.
 * @returns {Object}
 */
function colors(){const p=palette(),o={};roles.forEach((r,i)=>{const found=p.find(x=>x.id===state.mapping[r]);o[r]=state.locked_roles?.[r]||found?.hex||((state.source==='manual'||!p.length)?hex(state.manual[r]):i===2?mix(o.primary||'#3858e9',o.secondary||'#23282d',.46):hex(state.manual[r]))});return o}
/**
 * Derive one atmosphere and toolbar palette from brand colors and strength.
 * @param {*} c Validated brand color palette.
 * @param {*} mood Selected atmosphere identifier.
 * @param {*} strength Brand intensity from zero to one hundred.
 * @returns {Object}
 */
function generate(c,mood,strength){const k=strength/100, primary=c.primary,secondary=c.secondary,accent=c.accent,tertiary=c.tertiary;
 let menu,sub,bar,hi,button;
 if(mood==='dark'){menu=mix(primary,'#111827',.72);sub=mix(secondary,'#0b1220',.76);bar=mix(menu,'#000000',.2);hi=mix(accent,menu,.25);button=accent}
 else if(mood==='bold'){menu=mix(primary,'#171d2b',.35);sub=mix(secondary,'#111827',.46);bar=mix(primary,'#121820',.42);hi=accent;button=accent}
 else if(mood==='calm'){menu=mix(primary,'#28313d',.77);sub=mix(tertiary,'#26313b',.79);bar=mix(secondary,'#1b2734',.72);hi=mix(accent,menu,.32);button=accent}
 else {menu=mix(primary,'#252b35',.56);sub=mix(secondary,'#252b35',.56);bar=mix(tertiary,'#252b35',.61);hi=mix(accent,menu,.18);button=accent}
 menu=mix('#23282d',menu,k);sub=mix('#32373c',sub,k);bar=mix('#1d2327',bar,k);hi=mix('#3858e9',hi,k);button=darken(mix('#3858e9',button,k));
 // Store each role's mood- and strength-adjusted toolbar tone with the scheme.
 const toolbar=Object.fromEntries(roles.map(role=>{const base=mood==='dark'?mix(c[role],'#111827',.72):mood==='calm'?mix(c[role],'#28313d',.72):mood==='bold'?mix(c[role],'#121820',.42):mix(c[role],'#252b35',.56);return ['toolbar_'+role,mix('#1d2327',base,k)]}));
 return {menu,submenu:sub,bar,highlight:hi,button,link:darken(mix('#3858e9',accent,k)),text:textOn(menu),...toolbar};
}
const options=(arr,current)=>arr.map(x=>`<option value="${esc(x.id)}" ${x.id===current?'selected':''}>${esc(x.name)} · ${esc(x.hex||'')}</option>`).join('');
/**
 * Ensure mapping.
 * @returns {void}
 */
function ensureMapping(){const p=palette();roles.forEach((r,i)=>{if(p.some(x=>x.id===state.mapping[r]))return;const match=p.find(x=>new RegExp(r==='accent'?'accent|akzent':r,'i').test(x.name));state.mapping[r]=(match||(r==='tertiary'?null:p[i]||p[0]))?.id||''})}
/**
 * Card.
 * @param {*} s Generated scheme colors.
 * @param {*} mood Selected atmosphere identifier.
 * @param {*} i Scheme index.
 * @returns {string}
 */
function card(s,mood,i){const menuRatio=contrast(s.menu,s.text),buttonRatio=contrast(s.button,'#ffffff');return `<button type="button" class="bas-card ${selected===i?'is-selected':''}" data-card="${i}" aria-label="${esc(mood)} ${esc(t('Preview'))}"><span class="bas-mini" style="--m:${s.menu};--b:${s.bar};--h:${s.highlight};--t:${s.text};--a:${s.button}"><span class="bas-mini-bar"></span><span class="bas-mini-side"><i></i><i></i><i></i></span><span class="bas-mini-content"><b></b><i></i><em></em></span></span><strong>${esc(mood)}</strong><small>${esc(s.menu)} · ${esc(s.highlight)}</small><small class="bas-contrast ${Math.min(menuRatio,buttonRatio)<4.5?'bas-contrast-warn':''}">${t('Contrast')}: ${t('Menu')} ${menuRatio.toFixed(1)}:1 · ${t('Button')} ${buttonRatio.toFixed(1)}:1</small></button>`}
/**
 * Changes.
 * @returns {Array}
 */
function changes(){if(state.source==='manual'||!state.active||!state.schemes?.[state.active])return [];const old=state.schemes[state.active].colors,now=colors();return roles.filter(r=>old['brand_'+r]&&old['brand_'+r].toLowerCase()!==now[r].toLowerCase()).map(r=>({role:r,before:old['brand_'+r],after:now[r]}))}
const environmentTypes=['local','development','staging','production'];
/**
 * Environmentstatus.
 * @returns {Object}
 */
function environmentStatus(){const mode=state.environment_mode||'auto', type=mode==='auto'?BAS_DATA.environment.type:mode, source=mode==='auto'?BAS_DATA.environment.source:'manual';return {type,source}}
const environmentNames={local:'Local',development:'Development',staging:'Staging',production:'Live'};
/**
 * Environmenttone.
 * @param {*} type Environment or media context identifier.
 * @param {*} bar Current toolbar background color.
 * @returns {Object}
 */
function environmentTone(type,bar){return BAS_ENV_COLORS.resolve(type,state.environment_colors?.[type],bar)}
/**
 * Environment markup.
 * @returns {string}
 */
function environmentMarkup(){const {type,source}=environmentStatus(),sources={manual:t('Manual selection'),wordpress:t('WordPress setting'),url:t('Site address hint'),default:t('WordPress default')},bar=window.basSchemes?.[selected]?.bar||'#1d2327',tone=environmentTone(type,bar);return `<span class="bas-env-strip" style="background:${bar}"><span class="bas-env-preview" style="background:${tone.background};color:${tone.text}"><img src="${esc(BAS_DATA.environmentIconBase+type+'.svg')}" alt="" width="16" height="16" style="filter:${tone.text!=='#ffffff'?'brightness(0) saturate(100%)':'none'}">${esc(t(environmentNames[type]))}</span></span><span class="description">${esc(sources[source])}</span>`}
/**
 * Environmentcolorrows.
 * @returns {string}
 */
function environmentColorRows(){const bar=window.basSchemes?.[selected]?.bar||'#1d2327';return environmentTypes.map(type=>{const custom=state.environment_colors?.[type]||'',tone=environmentTone(type,bar);return `<div class="bas-env-color-row" data-env-card="${type}"><strong>${esc(t(environmentNames[type]))}</strong><span class="bas-env-color-result" style="background:${tone.background};color:${tone.text}">${esc(t(environmentNames[type]))}</span><label><input type="checkbox" data-env-custom="${type}" ${custom?'checked':''}> ${t('Custom color')}</label><input type="text" class="bas-color-hex" inputmode="text" data-env-color="${type}" value="${custom||tone.background}" ${custom?'':'disabled'} aria-label="${esc(t(environmentNames[type])+' · '+t('Custom color'))}"><code>${tone.background}</code></div>`}).join('')}
/**
 * Refreshenvironment.
 * @returns {void}
 */
function refreshEnvironment(){const shown=root.querySelector('#bas-environment-preview');if(shown)shown.innerHTML=environmentMarkup();const bar=window.basSchemes?.[selected]?.bar||'#1d2327';root.querySelectorAll('[data-env-card]').forEach(row=>{const type=row.dataset.envCard,tone=environmentTone(type,bar),swatch=row.querySelector('.bas-env-color-result');swatch.style.background=tone.background;swatch.style.color=tone.text;row.querySelector('code').textContent=tone.background;if(!state.environment_colors?.[type])row.querySelector('[data-env-color]').value=tone.background})}
/**
 * Loginpalette.
 * @returns {Object}
 */
function loginPalette(){const scheme=window.basSchemes?.[selected]||generate(colors(),state.mood,state.strength),c=colors(),custom=state.login_color_mode==='custom',v=state.login_colors||{},brand=custom&&/^#[0-9a-f]{6}$/i.test(v.background)?v.background:c.primary,accent=c.accent;return {brand,deep:scheme.menu,accent,button:custom&&/^#[0-9a-f]{6}$/i.test(v.button)?v.button:accent,surface:custom&&/^#[0-9a-f]{6}$/i.test(v.surface)?v.surface:'#ffffff',page:custom&&/^#[0-9a-f]{6}$/i.test(v.page)?v.page:mix(brand,'#ffffff',.94)}}
const loginGradientOptions=[['diagonal','Diagonal'],['aurora','Aurora'],['radial','Radial'],['dusk','Dusk'],['mist','Mist'],['bloom','Bloom'],['horizon','Horizon'],['satin','Satin'],['surprise','Surprise me (stable per site)']];
/**
 * Logingradient.
 * @param {*} p P.
 * @param {*} chosen Chosen.
 * @returns {string}
 */
function loginGradient(p,chosen=state.login_gradient||'diagonal'){let style=chosen;if(style==='surprise')style=loginGradientOptions[BAS_DATA.gradientVariant||0][0];const base=mix(p.brand,p.deep,.58),soft=mix(p.brand,'#ffffff',.36),glow=mix(p.accent,p.brand,.72),night=mix(p.deep,'#101827',.28),muted=mix(p.brand,p.deep,.25);
 switch(style){case 'aurora':return `radial-gradient(ellipse at 24% 18%,${soft},transparent 63%),radial-gradient(ellipse at 85% 82%,${glow},transparent 62%),${base}`;
 case 'radial':return `radial-gradient(circle at 42% 34%,${soft} 0%,${muted} 46%,${base} 100%)`;
 case 'dusk':return `linear-gradient(160deg,${muted} 0%,${base} 52%,${night} 100%)`;
 case 'mist':return `radial-gradient(ellipse at 75% 22%,${soft},transparent 70%),linear-gradient(125deg,${base},${muted})`;
 case 'bloom':return `radial-gradient(ellipse at 70% 62%,${glow},transparent 65%),linear-gradient(145deg,${muted},${base})`;
 case 'horizon':return `linear-gradient(180deg,${muted} 0%,${base} 63%,${night} 100%)`;
 case 'satin':return `linear-gradient(115deg,${base} 0%,${muted} 42%,${soft} 100%)`;
 default:return `linear-gradient(135deg,${muted} 0%,${base} 55%,${night} 100%)`}}
/**
 * Loginlogo.
 * @returns {string}
 */
function loginLogo(){return state.login_brand_mode==='banner'&&loginMedia.banner?loginMedia.banner:loginMedia.logo||BAS_DATA.siteIcon||BAS_DATA.themeLogo||''}

/**
 * Balancedlogintitle.
 * @param {*} value Candidate value to summarize.
 * @returns {void}
 */
function balancedLoginTitle(value){return String(value).replace(/\s+(e\.\s?V\.|eG|GmbH|UG|Ltd\.|Inc\.)$/iu,'\u00a0$1')}
/**
 * Login icon.
 * @param {*} name Name.
 * @returns {string}
 */
function loginIcon(name){const paths={left:'<path d="M4 5h2v14H4zM9 6h11M9 10h8M9 14h11M9 18h7"/>',center:'<path d="M6 6h12M8 10h8M5 14h14M8 18h8"/>',desktop:'<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',tablet:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M11 19h2"/>',mobile:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 19h2"/>'};return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]||''}</svg>`}
/**
 * Login preview.
 * @returns {string}
 */
/** Render example login/recovery/error content, never a functioning authentication form.
 * @param {Object} palette Current draft login colors.
 * @returns {string} Escaped illustrative markup.
 */
function loginExampleForm(palette){const recovery=loginPreviewState==='recovery',notice=loginPreviewState==='error'?`<p class="bas-login-example-notice">${t('Example: the password is incorrect.')}</p>`:recovery?`<p class="bas-login-example-notice">${t('Example: enter your username or email address to reset your password.')}</p>`:'';return `${notice}<div class="bas-login-form" style="background:${palette.surface};color:${textOn(palette.surface)}"><label>${t('Username or email address')}<span></span></label>${recovery?'':`<label>${t('Password')}<span></span></label><div class="bas-login-formline"><small>☐ ${t('Remember Me')}</small></div>`}<b class="bas-login-preview-button" style="background:${palette.button};color:${textOn(palette.button)}">${t(recovery?'Get new password':'Log In')}</b></div><small class="bas-login-lost">${t(recovery?'Sign in':'Lost your password?')}</small><div class="bas-login-sample-footer">${BAS_DATA.hasPrivacyPolicy?`<small>${t('Privacy policy')}</small>`:''}${BAS_DATA.hasLoginLanguages?`<small>${t('Language')} ▾</small>`:''}</div>`;}
function loginPreview(){const p=loginPalette(),layout=state.login_layout||'left',opacity=(Number(state.login_overlay)||0)/100,image=loginMedia.background,background=image?`linear-gradient(135deg,rgba(${rgb(p.deep).join(',')},${opacity}),transparent),url(${JSON.stringify(image)})`:loginGradient(p),style=`--bas-login-page-text:${textOn(p.page)};--bas-login-brand:${p.brand};--bas-login-deep:${p.deep};--bas-login-button:${p.button};--bas-login-surface:${p.surface};--bas-login-page:${p.page};--bas-login-image:${background};--bas-login-x:${Number(state.login_position_x)||0}%;--bas-login-y:${Number(state.login_position_y)||0}%`,title=state.login_heading||BAS_DATA.siteName||t('Welcome back'),tagline=state.login_message||BAS_DATA.siteTagline||'',logo=loginLogo(),banner=state.login_brand_mode==='banner'&&!!loginMedia.banner,quote=String(state.login_quote||'').trim();return `<div class="bas-login-preview-viewport"><div class="bas-login-device bas-device-${loginDevice} bas-login-${layout} bas-login-align-${state.login_alignment==='center'?'center':'left'}" style="${esc(style)}"><div class="bas-login-art"><span></span>${quote?`<figure class="bas-login-quote"><blockquote>${esc(quote)}</blockquote>${state.login_quote_author?`<figcaption>${esc(state.login_quote_author)}</figcaption>`:''}</figure>`:''}</div><div class="bas-login-formarea"><div class="bas-login-brand ${banner?'bas-login-brand-banner':''}">${logo?`<img src="${esc(logo)}" alt="${esc(BAS_DATA.siteName)}">`:esc(BAS_DATA.siteName)}</div>${state.login_show_title!==false?`<h3>${esc(balancedLoginTitle(title))}</h3>`:''}${state.login_show_tagline!==false&&tagline?`<p>${esc(tagline)}</p>`:''}${loginExampleForm(p)}</div></div></div>`}
/**
 * Login panel.
 * @returns {string}
 */
function loginPanel(){const layout=state.login_layout||'left',mode=state.login_color_mode||'scheme',v=state.login_colors||{},p=loginPalette(),logo=loginMedia.logo||BAS_DATA.siteIcon||BAS_DATA.themeLogo||'';return `<div class="bas-panel bas-login-settings" id="bas-section-login"><h2>${t('Login design')}</h2><label class="bas-login-switch"><input type="checkbox" id="bas-login-enabled" ${state.login_enabled?'checked':''}> ${t('Style the WordPress login')}</label><p class="description">${t('Logo and background image are optional. The standard WordPress forms remain available.')}</p><div class="bas-row bas-login-controls"><label>${t('Layout')} <select id="bas-login-layout"><option value="left" ${layout==='left'?'selected':''}>${t('Image on the left')}</option><option value="right" ${layout==='right'?'selected':''}>${t('Image on the right')}</option><option value="center" ${layout==='center'?'selected':''}>${t('Centered')}</option></select></label><fieldset class="bas-login-alignment"><legend>${t('Alignment')}</legend><div class="bas-login-align-buttons">${[['left','Align left'],['center','Align center']].map(([value,label])=>`<button type="button" class="button ${state.login_alignment===value||(!state.login_alignment&&value==='left')?'button-primary':''}" data-login-alignment="${value}" aria-label="${t(label)}" title="${t(label)}" aria-pressed="${(state.login_alignment||'left')===value}">${loginIcon(value)}<span>${t(label)}</span></button>`).join('')}</div></fieldset></div><div class="bas-login-text-settings"><label><input type="checkbox" id="bas-login-show-title" ${state.login_show_title!==false?'checked':''}> ${t('Show site title')}</label><input id="bas-login-heading" type="text" maxlength="100" placeholder="${esc(BAS_DATA.siteName||t('Welcome back'))}" value="${esc(state.login_heading||'')}"><p class="description">${t('Uses the WordPress site title when empty; falls back to Welcome back.')}</p><label><input type="checkbox" id="bas-login-show-tagline" ${state.login_show_tagline!==false?'checked':''}> ${t('Show site tagline')}</label><input id="bas-login-message" type="text" maxlength="240" placeholder="${esc(BAS_DATA.siteTagline||'')}" value="${esc(state.login_message||'')}"><p class="description">${t('Uses the WordPress tagline when empty.')}</p></div><div class="bas-login-brand-options"><strong>${t('Logo display')}</strong><div class="bas-login-align-buttons" role="group" aria-label="${t('Logo display')}">${[['logo','Use logo or Site Icon'],['banner','Use banner']].map(([value,label])=>`<button type="button" class="button ${(state.login_brand_mode||'logo')===value?'button-primary':''}" data-login-brand="${value}" aria-pressed="${(state.login_brand_mode||'logo')===value}">${t(label)}</button>`).join('')}</div><p class="description">${t('A banner replaces the logo and stays within the form width.')}</p></div><div class="bas-login-media"><div><strong>${t('Logo')}</strong><div class="bas-login-media-thumb">${logo?`<img src="${esc(logo)}" alt="">`:esc(BAS_DATA.siteName)}</div><button type="button" class="button" data-login-media="logo">${t('Choose image')}</button> <button type="button" class="button" data-login-remove="logo" ${loginMedia.logo?'':'disabled'}>${t('Remove image')}</button><p class="description">${t('Site Icon is used automatically. Choose an image to override it.')}</p>${BAS_DATA.safeSvg?`<label class="bas-login-svg"><input type="checkbox" id="bas-login-svg" ${state.login_svg_confirmed?'checked':''}> ${t('I understand: SVG files must be sanitized. Only administrators can choose one here.')}</label>`:`<p class="description">${t('Install and activate Safe SVG to use sanitized SVG logos.')}</p>`}</div><div><strong>${t('Banner')}</strong><div class="bas-login-media-thumb bas-login-media-banner">${loginMedia.banner?`<img src="${esc(loginMedia.banner)}" alt="">`:'—'}</div><button type="button" class="button" data-login-media="banner">${t('Choose image')}</button> <button type="button" class="button" data-login-remove="banner" ${loginMedia.banner?'':'disabled'}>${t('Remove image')}</button><p class="description">${t('A wide image works best; its full shape remains visible.')}</p></div><div><strong>${t('Background image')}</strong><div class="bas-login-media-thumb bas-login-media-background">${loginMedia.background?`<img src="${esc(loginMedia.background)}" alt="">`:'—'}</div><button type="button" class="button" data-login-media="background">${t('Choose image')}</button> <button type="button" class="button" data-login-remove="background" ${loginMedia.background?'':'disabled'}>${t('Remove image')}</button></div></div><div class="bas-row bas-login-sliders"><label>${t('Image position')} X <input id="bas-login-position-x" type="range" min="0" max="100" value="${state.login_position_x}"> <output>${state.login_position_x}%</output></label><label>${t('Image position')} Y <input id="bas-login-position-y" type="range" min="0" max="100" value="${state.login_position_y}"> <output>${state.login_position_y}%</output></label><label>${t('Overlay strength')} <input id="bas-login-overlay" type="range" min="0" max="80" value="${state.login_overlay}"> <output>${state.login_overlay}%</output></label></div><fieldset class="bas-login-gradient-picker"><legend>${t('Gradient')}</legend><p class="description">${t('Gradients use the current scheme colors. A selected background image takes priority.')}</p><div class="bas-login-gradient-grid">${loginGradientOptions.map(([key,name])=>`<button type="button" class="bas-login-gradient-option ${state.login_gradient===key?'is-selected':''}" data-login-gradient="${key}" aria-pressed="${state.login_gradient===key}" title="${esc(t(name))}"><span class="bas-login-gradient-swatch" style="background:${loginGradient(p,key)}" aria-hidden="true"></span><span>${esc(t(name))}</span></button>`).join('')}</div></fieldset><div class="bas-login-quote-fields"><label>${t('Quote')} <textarea id="bas-login-quote" maxlength="160" rows="2" placeholder="${esc(t('Optional short quote'))}">${esc(state.login_quote||'')}</textarea></label><label>${t('Attribution (optional)')} <input id="bas-login-quote-author" type="text" maxlength="60" value="${esc(state.login_quote_author||'')}"></label><p class="description">${t('A short quote appears only on the image or gradient panel.')}</p></div><div class="bas-login-color-options"><label>${t('Colors')} <select id="bas-login-color-mode"><option value="scheme" ${mode==='scheme'?'selected':''}>${t('Use scheme colors')}</option><option value="custom" ${mode==='custom'?'selected':''}>${t('Customize login colors')}</option></select></label>${mode==='custom'?`<div class="bas-row">${[['background','Background',p.brand],['page','Page background',p.page],['surface','Surface',p.surface],['button','Button color',p.button]].map(([key,label,value])=>`<label>${t(label)} <input type="text" class="bas-color-hex" inputmode="text" data-login-color="${key}" value="${v[key]||value}"></label>`).join('')}</div>`:''}</div><div class="bas-login-preview-heading"><h3>${t('Login preview')}</h3><div class="bas-device-buttons" role="group" aria-label="${t('Login preview')}">${['desktop','tablet','mobile'].map(device=>`<button type="button" class="button ${loginDevice===device?'button-primary':''}" data-login-device="${device}" aria-pressed="${loginDevice===device}" aria-label="${esc(t(device[0].toUpperCase()+device.slice(1)))}" title="${esc(t(device[0].toUpperCase()+device.slice(1)))}">${loginIcon(device)}<span>${t(device[0].toUpperCase()+device.slice(1))}</span></button>`).join('')}</div></div><div id="bas-login-preview">${loginPreview()}</div><p class="description">${t('Draft preview. Changes are not saved automatically.')}</p><p><button type="button" class="button" id="bas-login-real-preview">${t('Preview saved login in a dialog')}</button></p><p><a href="${esc(BAS_DATA.loginUrl)}" target="_blank" rel="noopener noreferrer">${t('Preview login in a new tab')} ↗</a></p></div>`}
/**
 * Scale each draft device as one composition, without changing its viewport geometry.
 * @returns {void}
 */
function fitLoginPreviews(){const bar=root.querySelector('.bas-sticky'),top=bar?parseFloat(getComputedStyle(bar).top)+bar.getBoundingClientRect().height+12:44;root.style.setProperty('--bas-login-preview-top',top+'px');document.querySelectorAll('.bas-login-preview-viewport').forEach(viewport=>{const device=viewport.firstElementChild;if(!device||!viewport.clientWidth)return;const width=device.classList.contains('bas-device-mobile')?390:device.classList.contains('bas-device-tablet')?768:1440;device.style.width=width+'px';const dock=viewport.closest('.bas-login-preview-dock'),heading=dock?.querySelector('.bas-login-preview-heading'),available=dock&&matchMedia('(min-width:1201px)').matches?Math.max(120,Math.min(window.innerHeight,dock.parentElement.getBoundingClientRect().bottom)-Math.max(top,dock.getBoundingClientRect().top)-(heading?.getBoundingClientRect().height||0)-40):Infinity;const scale=Math.min(1,viewport.clientWidth/width,available/device.offsetHeight);device.style.transform=`scale(${scale})`;viewport.style.height=Math.ceil(device.offsetHeight*scale)+'px';});}
/**
 * Show the public saved login page in an inert, sandboxed frame. No settings or session actions run.
 * @returns {void}
 */
function showSavedLoginPreview(){if(typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function'){window.open(BAS_DATA.loginUrl,'_blank','noopener,noreferrer');return;}let dialog;try{dialog=modal(t('Saved login preview'),`<p>${t('This is the saved WordPress login page. Save your changes first to include them. This preview is read-only.')}</p><p>${t('If the page cannot be embedded, open it in a new tab.')}</p><p><a href="${esc(BAS_DATA.loginUrl)}" target="_blank" rel="noopener noreferrer">${t('Preview login in a new tab')} ↗</a></p><iframe class="bas-login-real-frame" title="${esc(t('Saved login preview'))}" src="${esc(BAS_DATA.loginUrl)}" sandbox="" referrerpolicy="no-referrer" tabindex="-1" inert></iframe>`);dialog.classList.add('bas-login-real-dialog');}catch(error){window.open(BAS_DATA.loginUrl,'_blank','noopener,noreferrer');}}
const loginPreviewObserver=typeof ResizeObserver==='function'?new ResizeObserver(fitLoginPreviews):null;
if(loginPreviewObserver)loginPreviewObserver.observe(root);
window.addEventListener('resize',fitLoginPreviews);
let loginPreviewFitFrame=0;
window.addEventListener('scroll',()=>{if(loginPreviewFitFrame)return;loginPreviewFitFrame=requestAnimationFrame(()=>{loginPreviewFitFrame=0;fitLoginPreviews();});},{passive:true});

/**
 * Refresh the draft login composition and its contrast checks.
 * @returns {void}
 */
function refreshLoginPreview(){const el=root.querySelector('#bas-login-preview');if(el)el.innerHTML=loginPreview();fitLoginPreviews();refreshContrast()}
/**
 * Resolve local attachment URLs and ignore obsolete asynchronous responses.
 * @returns {void}
 */
function syncLoginMedia(){if(!window.wp?.media?.attachment)return;for(const type of ['logo','banner','background']){const id=state['login_'+type+'_id'];loginMedia[type]='';if(id){const item=wp.media.attachment(id);item.fetch().then(()=>{if(state['login_'+type+'_id']===id){loginMedia[type]=item.get('sizes')?.[['logo','banner'].includes(type)?(type==='logo'?'medium':'large'):'full']?.url||item.get('url')||'';draw()}}).catch(()=>{})}}}
/**
 * Chooseloginimage.
 * @param {*} type Environment or media context identifier.
 * @returns {void}
 */
function chooseLoginImage(type){if(!window.wp?.media){status(t('Media library unavailable.'));return}const frame=wp.media({title:t(type==='logo'?'Customer logo':type==='banner'?'Customer banner':'Background image'),button:{text:t('Choose image')},multiple:false,library:{type:'image'}});frame.on('select',()=>{const item=frame.state().get('selection').first()?.toJSON();if(!item)return;if(item.mime==='image/svg+xml'&&(!['logo','banner'].includes(type)||!BAS_DATA.safeSvg||!state.login_svg_confirmed)){status(t('Confirm sanitized SVG logos first.'));return}state['login_'+type+'_id']=item.id;loginMedia[type]=item.sizes?.[['logo','banner'].includes(type)?(type==='logo'?'medium':'large'):'full']?.url||item.url;if(type==='banner')state.login_brand_mode='banner';draw()});frame.open()}
/**
 * Icondefaults.
 * @returns {Object}
 */
function iconDefaults(){return {enabled:false,audience:'capability',frontend_mode:'generated',builder_style:'auto',environment_marker:true,frontend:{label:'',symbol:'text',background:'',foreground:''},admin:{label:'',symbol:'text',background:'',foreground:''},builder:{label:'',symbol:'auto',background:'',foreground:''}}}
/**
 * Icon state.
 * @returns {Object}
 */
function iconState(){state.icons={...iconDefaults(),...(state.icons||{})};for(const context of ['frontend','admin','builder'])state.icons[context]={...iconDefaults()[context],...(state.icons[context]||{})};return state.icons}
/**
 * Iconinitials.
 * @param {*} value Candidate value to summarize.
 * @returns {string}
 */
function iconInitials(value){const clean=String(value||'').replace(/[^\p{L}\p{N}]/gu,'');const site=(BAS_DATA.siteName||'W').trim().split(/\s+/u).slice(0,2).map(word=>Array.from(word)[0]||'').join('');return Array.from(clean||site||'W').slice(0,3).join('').toUpperCase()}
/**
 * Iconcolors.
 * @param {*} context Website, admin or builder icon context.
 * @returns {void}
 */
function iconColors(context){const saved=BAS_DATA.iconPalette||{},active=window.basSchemes?.[selected],c=colors();if(context==='frontend')return [c.primary||saved.frontend||'#3858e9','#ffffff'];if(context==='admin')return [active?.menu||saved.admin||'#23282d','#ffffff'];const style=state.icons?.builder_style==='auto'?(BAS_DATA.detectedBuilder||'bricks'):state.icons.builder_style;return {bricks:['#ffd54a','#111111'],elementor:['#92003b','#ffffff'],oxygen:['#2563eb','#ffffff']}[style]||['#384b65','#ffffff']}
/**
 * Iconmarker.
 * @returns {string}
 */
function iconMarker(){if(!state.icons?.environment_marker)return '';const type=environmentStatus().type,marks={local:['#087e70','L'],development:['#b45f09','D'],staging:['#7654c5','S'],production:['#25804a','P']},mark=marks[type];return mark?`<circle cx="52" cy="52" r="11" fill="${mark[0]}" stroke="#ffffff" stroke-width="3"/><text x="52" y="53" text-anchor="middle" dominant-baseline="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="12" font-weight="800">${mark[1]}</text>`:''}
/**
 * Icon previewsvg.
 * @param {*} context Website, admin or builder icon context.
 * @param {*} includeMarker Whether to include the optional environment marker.
 * @returns {string}
 */
function iconPreviewSvg(context,includeMarker=true){const icon=iconState(),design=icon[context],fallback=iconColors(context),bg=hex(design.background||fallback[0]),fg=design.foreground?hex(design.foreground):textOn(bg),style=icon.builder_style==='auto'?(BAS_DATA.detectedBuilder||'bricks'):icon.builder_style,symbol=design.symbol==='auto'?(context==='builder'?style:'text'):design.symbol,label=iconInitials(design.label);const art={circle:`<circle cx="32" cy="32" r="16" fill="none" stroke="${fg}" stroke-width="5"/>`,spark:`<path d="M32 9 38 26 55 32 38 38 32 55 26 38 9 32 26 26Z" fill="none" stroke="${fg}" stroke-width="4" stroke-linejoin="round"/>`,leaf:`<path d="M48 14C23 14 13 25 16 39c2 10 17 13 26 4 8-8 7-19 6-29ZM19 45c6-8 13-14 24-20" fill="none" stroke="${fg}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,shield:`<path d="M32 9 51 17v14c0 12-8 19-19 24-11-5-19-12-19-24V17Z" fill="none" stroke="${fg}" stroke-width="4" stroke-linejoin="round"/>`,diamond:`<path d="M32 12 52 32 32 52 12 32Z" fill="none" stroke="${fg}" stroke-width="5" stroke-linejoin="round"/>`,grid:`<path d="M15 15h14v14H15zM35 15h14v14H35zM15 35h14v14H15zM35 35h14v14H35z" fill="none" stroke="${fg}" stroke-width="4"/>`,elementor:`<path d="M15 15h14v14H15zM35 15h14v14H35zM15 35h14v14H15zM35 35h14v14H35z" fill="none" stroke="${fg}" stroke-width="4"/>`,bricks:`<path d="M9 14h22v15H9zM33 14h22v15H33zM9 35h22v15H9zM33 35h22v15H33z" fill="none" stroke="${fg}" stroke-width="4"/>`,oxygen:`<circle cx="32" cy="32" r="18" fill="none" stroke="${fg}" stroke-width="5"/><circle cx="32" cy="32" r="8" fill="none" stroke="${fg}" stroke-width="4"/>`}[symbol]||`<text x="32" y="33" text-anchor="middle" dominant-baseline="middle" fill="${fg}" font-family="system-ui,sans-serif" font-size="${Array.from(label).length>2?24:31}" font-weight="750">${esc(label)}</text>`;return `<svg viewBox="0 0 64 64" width="56" height="56" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(context)}"><rect width="64" height="64" rx="13" fill="${bg}"/>${art}${includeMarker?iconMarker():''}</svg>`}
/**
 * Icons panel.
 * @returns {string}
 */
function iconsPanel(){const icons=iconState(),contexts=[['frontend','Website browser tab'],['admin','WordPress admin browser tab'],['builder','Builder editor browser tab']],symbols=[['auto','Automatic builder symbol'],['text','Letters'],['circle','Circle outline'],['diamond','Diamond outline'],['spark','Spark outline'],['leaf','Leaf outline'],['shield','Shield outline'],['grid','Grid outline'],['bricks','Bricks outline'],['oxygen','Oxygen outline']];return `<div class="bas-panel bas-icons-settings" id="bas-section-icons"><h2>${t('Browser tab icons (favicons)')}</h2><p class="description">${t('These small icons appear in browser tabs, helping you tell the public website, WordPress admin and builder editor apart.')}</p><label>${t('Who can see contextual tab icons?')} <select id="bas-icons-audience"><option value="capability" ${icons.audience==='capability'?'selected':''}>${t('Administrators and users with permission')}</option><option value="everyone" ${icons.audience==='everyone'?'selected':''}>${t('Everyone, including visitors')}</option></select></label><p class="description">${t('Restricted by default using bas_view_context_icons. Everyone also makes generated frontend icons and their optional environment marker public. Save all changes to apply this choice.')}</p><label class="bas-login-switch"><input id="bas-icons-enabled" type="checkbox" ${icons.enabled?'checked':''}> ${t('Use different icons in browser tabs')}</label><label class="bas-icon-environment"><input id="bas-icon-environment" type="checkbox" ${icons.environment_marker?'checked':''}> ${t('Mark the installation environment on generated favicons')}</label><p class="description">${t('A small letter and color distinguish Local, Development, Staging and Live tabs. A retained WordPress Site Icon stays unchanged.')}</p><div class="bas-icons-top"><label>${t('Website browser tab')} <select id="bas-icons-frontend-mode"><option value="generated" ${icons.frontend_mode==='generated'?'selected':''}>${t('Generate a website favicon')}</option><option value="wordpress" ${icons.frontend_mode==='wordpress'?'selected':''}>${t('Keep the WordPress Site Icon as favicon')}</option></select></label><label>${t('Builder color preset')} <select id="bas-icons-builder-style">${[['auto','Automatically detected'],['bricks','Bricks'],['elementor','Elementor'],['oxygen','Oxygen']].map(([value,label])=>`<option value="${value}" ${icons.builder_style===value?'selected':''}>${t(label)}</option>`).join('')}</select></label></div><p class="description">${t('In a detected builder editor tab, the favicon uses the builder color preset. Ordinary website tabs keep their website icon.')}</p><div class="bas-icons-grid">${contexts.map(([context,title])=>`<div class="bas-icon-card"><div class="bas-icon-card-top"><span data-icon-preview="${context}">${context==='frontend'&&icons.frontend_mode==='wordpress'&&BAS_DATA.siteIcon?`<img src="${esc(BAS_DATA.siteIcon)}" width="56" height="56" alt="">`:iconPreviewSvg(context)}</span><strong>${t(title)}</strong></div><label>${t('Abbreviation (up to 3 characters)')} <input type="text" maxlength="3" data-icon-label="${context}" value="${esc(icons[context].label)}" placeholder="${esc(iconInitials(''))}"></label><label>${t('Symbol')} <select data-icon-symbol="${context}">${symbols.map(([value,label])=>`<option value="${value}" ${icons[context].symbol===value?'selected':''}>${t(label)}</option>`).join('')}</select></label><div class="bas-icon-colors">${[['background','Background color'],['foreground','Foreground color']].map(([key,label])=>`<label>${t(label)} <span><input type="checkbox" data-icon-auto="${context}:${key}" ${icons[context][key]?'':'checked'} aria-label="${t('Automatic from scheme')}"><input type="text" class="bas-color-hex" inputmode="text" data-icon-color="${context}:${key}" value="${icons[context][key]||iconColors(context)[key==='background'?0:1]}" ${icons[context][key]?'':'disabled'}></span></label>`).join('')}</div><details class="bas-icon-actions"><summary>${t('Use & export')}</summary><div>${[['svg','Download SVG'],['png','Download PNG'],['media','Save to Media Library'],['siteicon','Use as official Site Icon']].map(([action,label])=>`<button type="button" class="button" data-icon-action="${action}" data-icon-context="${context}">${t(label)}</button>`).join('')}</div></details></div>`).join('')}</div><p class="description">${t('Exports use the generated design. PNGs are 512 × 512 pixels. Media and Site Icon actions take effect immediately; the official Site Icon omits the environment marker.')} </p><p id="bas-icon-action-notice" role="status"></p><p class="description">${t('Leave colors empty to follow the active scheme or builder preset.')}</p></div>`}
let iconActionBusy=false;
/**
 * Render a trusted generated SVG into a local PNG and clean up temporary URLs.
 * @param {*} context Website, admin or builder icon context.
 * @param {*} includeMarker Whether to include the optional environment marker.
 * @returns {Promise<string>}
 */
function iconPng(context,includeMarker=true){
 return new Promise((resolve,reject)=>{
  const svg=iconPreviewSvg(context,includeMarker).replace('width="56" height="56"','width="512" height="512"');
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'})),image=new Image();
  const finish=()=>{clearTimeout(timer);URL.revokeObjectURL(url)};
  const timer=setTimeout(()=>{finish();reject(Error(t('The icon could not be rendered. Please try again.')))},10000);
  image.onload=()=>{try{const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const ctx=canvas.getContext('2d');if(!ctx)throw Error(t('PNG export is not supported by this browser.'));ctx.drawImage(image,0,0,512,512);const png=canvas.toDataURL('image/png');if(!png.startsWith('data:image/png;base64,'))throw Error(t('PNG export is not supported by this browser.'));finish();resolve(png)}catch(error){finish();reject(error)}};
  image.onerror=()=>{finish();reject(Error(t('The icon could not be rendered. Please try again.')))};
  image.src=url;
 });
}
/**
 * Download icon.
 * @param {*} context Website, admin or builder icon context.
 * @param {*} type Environment or media context identifier.
 * @param {*} png Locally generated PNG data URL.
 * @returns {void}
 */
function downloadIcon(context,type,png=''){
 const link=document.createElement('a');let url=png;
 if(type==='svg')url=URL.createObjectURL(new Blob([iconPreviewSvg(context).replace('width="56" height="56"','width="512" height="512"')],{type:'image/svg+xml;charset=utf-8'}));
 link.href=url;link.download='brand-admin-schemes-'+context+'.'+type;link.click();if(type==='svg')setTimeout(()=>URL.revokeObjectURL(url),1000);
}
/**
 * Perform an explicit immediate download/media action separate from draft saves.
 * @param {*} context Website, admin or builder icon context.
 * @param {*} purpose Explicit requested icon/media action.
 * @returns {Promise<void>}
 */
async function iconAction(context,purpose){
 if(iconActionBusy)return;
 if(purpose==='siteicon'&&!window.confirm(t('Use this design as the official WordPress Site Icon? This immediately adds a PNG to the Media Library, replaces the Site Icon and switches the frontend to the WordPress Site Icon. Other draft settings are not saved.')))return;
 iconActionBusy=true;root.querySelectorAll('[data-icon-action]').forEach(button=>button.disabled=true);
 try{
  if(purpose==='svg'){downloadIcon(context,'svg');return}
  status(t('Preparing icon…'));
  const png=await iconPng(context,purpose!=='siteicon');
  if(purpose==='png'){downloadIcon(context,'png',png);status(t('Icon downloaded.'));return}
  const body=new URLSearchParams({action:'bas_icon_media',_ajax_nonce:BAS_DATA.nonce,context,purpose,png}),res=await fetch(BAS_DATA.ajax,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded'},body}),data=await res.json();
  if(!data.success)throw Error(typeof data.data==='string'?data.data:t('The icon could not be saved to the Media Library.'));
  if(purpose==='siteicon'){
   BAS_DATA.siteIcon=data.data.url;state.icons.frontend_mode='wordpress';
   revision=(await workflowRequest('state')).revision;const saved=JSON.parse(savedState);saved.icons={...saved.icons,frontend_mode:'wordpress'};savedState=JSON.stringify(saved);clearPreview();draw();
  }
  status(t(purpose==='siteicon'?'Official Site Icon updated. Other draft settings have not been saved.':'Icon saved to the Media Library.'));
  const notice=root.querySelector('#bas-icon-action-notice');if(notice){notice.textContent=t('Open in Media Library');const link=document.createElement('a');link.href=BAS_DATA.mediaEditBase+Number(data.data.id);link.textContent=t('Open in Media Library');notice.replaceChildren(link)}
 }catch(error){status(error.message)}finally{iconActionBusy=false;root.querySelectorAll('[data-icon-action]').forEach(button=>button.disabled=false)}
}

/**
 * Refresh icon previews.
 * @returns {void}
 */
function refreshIconPreviews(){root.querySelectorAll('[data-icon-preview]').forEach(el=>el.innerHTML=el.dataset.iconPreview==='frontend'&&state.icons.frontend_mode==='wordpress'&&BAS_DATA.siteIcon?`<img src="${esc(BAS_DATA.siteIcon)}" width="56" height="56" alt="">`:iconPreviewSvg(el.dataset.iconPreview))}

/**
 * Contrast panel.
 * @returns {string}
 */
function contrastPanel(scope='admin'){const s=window.basSchemes?.[selected];if(!s)return '';const login=loginPalette(),checks=[['Admin menu',s.menu,s.text],['Admin submenu',s.submenu,s.text],['Admin toolbar',s.bar,s.text],['Admin buttons',s.button,'#ffffff'],['Login background',login.page,textOn(login.page)],['Login button',login.button,textOn(login.button)]],items=checks.map(([name,bg,fg],index)=>{if((scope==='login')!==(index>=4))return '';const ratio=contrast(bg,fg),good=ratio>=4.5,white=contrast(bg,'#ffffff'),dark=contrast(bg,'#17202b'),preferred=white>=dark?'#ffffff':'#17202b',suggest=contrast(bg,preferred)>=4.5?`${t('Try text')} ${preferred}`:`${t('Try background')} ${darken(bg)}`;return `<div class="bas-contrast-row"><span class="bas-contrast-sample" style="background:${bg};color:${fg}">Aa</span><span><strong>${t(name)}</strong><small>${bg} / ${fg}</small></span><span class="${good?'bas-contrast-good':'bas-contrast-low'}">${ratio.toFixed(1)}:1 · ${t(good?'Readable':'Check contrast')}</span>${good?'':`<small class="bas-contrast-suggestion">${suggest}</small><button type="button" class="button" data-contrast-apply="${index}">${t('Review adjustment')}</button>`}</div>`});return `<div class="bas-contrast-audit"><h3>${t('Color contrast check')}</h3><p class="description">${t('Estimated text contrast. Other plugins can change the final appearance.')}</p><div class="bas-contrast-grid">${items.join('')}</div></div>`}
/**
 * Refreshcontrast.
 * @returns {void}
 */
function refreshContrast(){for(const [id,scope] of [['bas-contrast-audit','admin'],['bas-login-contrast-audit','login']]){const el=root.querySelector('#'+id);if(el){el.innerHTML=contrastPanel(scope);el.querySelectorAll('[data-contrast-apply]').forEach(b=>b.onclick=()=>applyContrast(Number(b.dataset.contrastApply)));}}}
/**
 * Sectionnav.
 * @returns {string}
 */
function sectionNav(){const items=[['colors','Brand colors'],['atmosphere','Atmosphere'],['scheme','Scheme & toolbar'],['login','Login design'],['icons','Browser favicons'],['transfer','Import & export']];return `<nav class="bas-section-nav" aria-label="${t('Jump to a section')}"><span>${t('Jump to:')}</span>${items.map(([id,label])=>`<a href="#bas-section-${id}">${t(label)}</a>`).join('')}</nav>`}
/**
 * Compare the current draft with its saved snapshot.
 * @returns {boolean}
 */
function isDirty(){return JSON.stringify(state)!==savedState||!!pendingTemplateOrigin||!!root.querySelector('.bas-color-hex:invalid')}
/**
 * Update dirty.
 * @returns {void}
 */
function updateDirty(){updateTabMarkers();const dirty=isDirty(),previewStatus=root.querySelector('#bas-login-draft-status');if(previewStatus){const text=t(dirty?'Draft · unsaved changes':'Draft matches saved settings');if(previewStatus.textContent!==text)previewStatus.textContent=text;}const bar=root.querySelector('.bas-sticky'),label=root.querySelector('#bas-unsaved-status');bar?.classList.toggle('is-dirty',dirty);if(label)label.textContent=dirty?t('Unsaved changes'):t('All changes saved');markFieldChanges();queueTabDraft();}
/**
 * Confirm discarding unsaved changes before navigation.
 * @returns {void}
 */
function reloadEditor(){const dirty=isDirty();if(dirty&&!window.confirm(t('Discard unsaved changes and reload the page?')))return;allowNavigation=true;if(dirty&&!pendingRecovery)clearTabDraft();location.reload()}
window.addEventListener('beforeunload',e=>{if(!allowNavigation&&isDirty()){e.preventDefault();e.returnValue=''}});
root.addEventListener('input',()=>queueMicrotask(updateDirty));root.addEventListener('change',()=>queueMicrotask(updateDirty));root.addEventListener('click',()=>queueMicrotask(updateDirty));
// Guided setup shares the editor's draft; navigation never writes to WordPress.
let setupStep=0;
const setupTitles=['Choose your colors','Find your atmosphere','Optional finishing touches','Review and save'];
/**
 * Setup markup.
 * @returns {string}
 */
function setupMarkup(){
 if(!setupStep)return `<div class="bas-setup-entry"><button type="button" class="button" id="bas-setup-open">${t('Guided setup')}</button><span>${t('Four simple steps. Your existing settings stay available.')}</span></div>`;
 const summary=setupStep===4?`<div class="bas-setup-review"><h3>${t('Your brand at a glance')}</h3><div class="bas-gutenberg-swatches">${roles.map(role=>`<span style="background:${colors()[role]}" title="${esc(t(role[0].toUpperCase()+role.slice(1)))}"></span>`).join('')}</div><p>${esc(t(['Balanced','Calm','Bold','Dark'][selected]))} · ${t('Brand strength')}: ${state.strength}%</p><p>${t('Login design')}: ${t(state.login_enabled?'Enabled':'Disabled')} · ${t('Browser tab icons')}: ${t(state.icons.enabled?'Enabled':'Disabled')}</p><p>${t('Review the scheme name and user default below, then save in the fixed bar above.')}</p></div>`:'';
 const optional=setupStep===3?`<div class="bas-setup-options"><label><input type="checkbox" id="bas-setup-login" ${state.login_enabled?'checked':''}> ${t('Style the WordPress login')}</label><p>${t('Your Site Icon and site title are used when no custom logo or title is selected. Existing images and settings are retained.')}</p><div class="bas-setup-login-preview">${loginPreview()}</div><label><input type="checkbox" id="bas-setup-icons" ${state.icons.enabled?'checked':''}> ${t('Use different icons in browser tabs')}</label><p>${t('Existing icon settings are retained. Colors and initials provide automatic fallbacks.')}</p><p class="description">${t(state.icons.audience==='everyone'?'Contextual tab icons are currently available to everyone, including visitors.':'Contextual tab icons are available to administrators by default. Other users and visitors keep the WordPress Site Icon.')}</p><div class="bas-setup-tab-previews">${[['frontend','Website browser tab'],['admin','WordPress admin browser tab'],['builder','Builder editor browser tab']].map(([context,label])=>`<span>${context==='frontend'&&state.icons.frontend_mode==='wordpress'?(BAS_DATA.siteIcon?`<img src="${esc(BAS_DATA.siteIcon)}" width="56" height="56" alt="">`:'') :iconPreviewSvg(context)}<small>${t(label)}</small></span>`).join('')}</div><p class="description">${t('Previews show the optional designs, even when they are disabled.')}</p></div>`:'';
 return `<section class="bas-setup-widget" aria-labelledby="bas-setup-title"><div class="bas-setup-heading"><h2 id="bas-setup-title" tabindex="-1">${t('Guided setup')} · ${setupStep}/4</h2><button type="button" class="button" id="bas-setup-exit">${t('Continue in full settings')}</button></div><ol class="bas-setup-progress">${setupTitles.map((title,i)=>`<li ${setupStep===i+1?'aria-current="step"':''}>${i+1}. ${t(title)}</li>`).join('')}</ol><h3>${t(setupTitles[setupStep-1])}</h3><p class="description">${t('Changes remain a draft until you save. You can leave setup at any time and continue in the full settings.')}</p>${optional}${summary}</section>`;
}
/**
 * Focus setup.
 * @returns {void}
 */
function focusSetup(){const heading=root.querySelector('#bas-setup-title');if(heading){heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:'instant'})}}
/**
 * Bind setup.
 * @returns {void}
 */
function bindSetup(){
 const open=root.querySelector('#bas-setup-open');if(open)open.onclick=()=>{setupStep=1;clearPreview();draw();focusSetup()};
 if(!setupStep)return;
 root.querySelector('.bas-section-nav').hidden=true;
 const visible={1:['bas-section-colors'],2:['bas-section-atmosphere'],3:[],4:['bas-section-scheme']}[setupStep];
 root.querySelectorAll('.bas-panel').forEach(panel=>panel.hidden=!visible.includes(panel.id)&&!(setupStep===4&&panel.classList.contains('bas-drift')));
 // Keep the fixed save action, but require the review step in guided mode.
 root.querySelector('#bas-top-save').disabled=setupStep!==4;
 root.querySelector('#bas-undo').disabled=true;
 root.querySelector('#bas-setup-exit').onclick=()=>{setupStep=0;clearPreview();draw();root.querySelector('#bas-setup-open').focus()};
 const footer=document.createElement('div');footer.className='bas-setup-navigation';
 footer.innerHTML=`<button type="button" class="button" id="bas-setup-back" ${setupStep===1?'disabled':''}>${t('Back')}</button>${setupStep<4?`<button type="button" class="button button-primary" id="bas-setup-next">${t('Next')}</button>`:`<p>${t('Use Save all changes in the fixed bar above to apply your design.')}</p>`}`;
 root.append(footer);
 footer.querySelector('#bas-setup-back').onclick=()=>{setupStep--;clearPreview();draw();focusSetup()};
 const next=footer.querySelector('#bas-setup-next');if(next)next.onclick=()=>{setupStep++;clearPreview();draw();focusSetup()};
 for(const [id,key] of [['bas-setup-login','login_enabled'],['bas-setup-icons','icons']]){const input=root.querySelector('#'+id);if(input)input.onchange=e=>{if(key==='icons')state.icons.enabled=e.target.checked;else state.login_enabled=e.target.checked;updateDirty()}}
}

/**
 * Render and bind the current editor draft while preserving saved branding.
 * @returns {void}
 */
function draw(){root.querySelectorAll('details[data-bas-detail]').forEach(d=>detailState[d.dataset.basDetail]=d.open);if(colorDialog.open){colorInput=null;colorDialog.close();}ensureMapping();const changed=changes(),c=colors(), moods=['balanced','calm','bold','dark'],names=['Balanced','Calm','Bold','Dark'].map(t),schemes=moods.map(m=>({...generate(c,m,state.strength),...(m===state.mood?state.scheme_overrides:{})}));window.basSchemes=schemes;
 root.innerHTML=`<div class="bas-sticky"><div><strong>${t('Brand Admin Schemes')}</strong><span id="bas-unsaved-status" role="status" aria-live="polite"></span><span id="bas-top-status" role="status" aria-live="polite"></span></div><div class="bas-actions"><button class="button button-primary" id="bas-top-save">${t('Save all changes')}</button><button class="button" id="bas-reload">${t('Reload page')}</button><button class="button" id="bas-undo" ${canUndo?'':'disabled'}>${t('Undo last save')}</button></div></div>${setupMarkup()}${sectionNav()}<div class="bas-panel" id="bas-section-colors"><h2>${t('Color source')}</h2>${missingSource?`<p role="status">${t('Missing color source. Saved colors remain available.')}</p>`:''}<div class="bas-row"><label>${t('Source')} <select id="bas-source"><option value="manual" ${state.source==='manual'?'selected':''}>${t('Manual colors')}</option>${sources.core.length?`<option value="core" ${state.source==='core'?'selected':''}>Core Framework</option>`:''}${sources.acss.length?`<option value="acss" ${state.source==='acss'?'selected':''}>Automatic.css (ACSS)</option>`:''}${groupedSources.map(source=>(sources[source]||[]).length?`<option value="${source}" ${state.source===source?'selected':''}>${esc(t(providerNames[source]))}</option>`:'').join('')}</select></label>${groupedSources.includes(state.source)?`<label>${t('Palette')} <select id="bas-palette">${(sources[state.source]||[]).map(p=>`<option value="${esc(p.id)}" ${p.id===state.palette?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>`:''}</div><p class="description">${t('Sources appear only when readable colors are available. Palettes are read without changing them. Saved colors remain available without the source.')}</p><div class="bas-colors">${roles.map(r=>`<label><strong>${t(r[0].toUpperCase()+r.slice(1))}${r==='tertiary'?' ('+t('optional')+')':''}</strong>${state.source==='manual'?`<input type="text" class="bas-color-hex" inputmode="text" data-color="${r}" value="${hex(state.locked_roles?.[r]||state.manual[r])}"><code>${esc(state.manual[r])}</code>`:`<select data-map="${r}"><option value="">${t('Derive automatically')}</option>${options(palette(),state.mapping[r])}</select><span class="bas-color-preview"><span class="bas-swatch" style="background:${c[r]}" aria-hidden="true"></span><code>${esc(c[r])}</code></span>`}</label>`).join('')}</div></div>
 <div class="bas-panel" id="bas-section-atmosphere"><h2>${t('Atmosphere')}</h2><label>${t('Brand strength')} <input id="bas-strength" type="range" min="0" max="100" value="${state.strength}"> <output>${state.strength}%</output></label><p class="description">${t('Higher brand strength makes the brand colors more prominent. Text and button colors are adjusted for readability.')}</p><p class="description bas-atmosphere-help">${t('Hover over a card or focus it with the keyboard. Escape ends the temporary preview.')}</p><div class="bas-cards">${schemes.map((s,i)=>card(s,names[i],i)).join('')}</div><div id="bas-contrast-audit">${contrastPanel()}</div></div>
 ${changed.length?`<div class="bas-panel bas-drift"><h2>${t('Review source color changes')}</h2><p>${t('The source palette has changed since this scheme was saved. Review the old and new colors before updating it.')}</p><div class="bas-drift-list">${changed.map(x=>`<div><strong>${t(x.role[0].toUpperCase()+x.role.slice(1))}</strong><span class="bas-swatch" style="background:${x.before}"></span>${t('Saved')} ${esc(x.before)} → <span class="bas-swatch" style="background:${x.after}"></span>${t('Current')} ${esc(x.after)}</div>`).join('')}</div><label><input type="checkbox" id="bas-accept-sync"> ${t('I reviewed the source color changes')}</label></div>`:''}<div class="bas-panel" id="bas-section-scheme"><h2>${t('Scheme & toolbar')}</h2><div class="bas-row"><label>${t('Scheme name')} <input type="text" id="bas-name" maxlength="80" placeholder="CI · ${esc(names[selected])}" value="${esc(state.name||'')}"></label><label>${t('Saved schemes')} <select id="bas-existing"><option value="">${t('New scheme')}</option>${Object.entries(state.schemes||{}).map(([id,v])=>`<option value="${esc(id)}" ${state.active===id?'selected':''}>${esc(v.name)}</option>`).join('')}</select></label></div>${schemeActions()}<div class="bas-row bas-options"><label>${t('Default for users')} <select id="bas-default"><option value="off" ${state.default_mode==='off'?'selected':''}>${t('No default')}</option><option value="default" ${state.default_mode==='default'?'selected':''}>${t('Default; allow personal selection')}</option><option value="force" ${state.default_mode==='force'?'selected':''}>${t('Force for all users')}</option></select></label><label><input type="checkbox" id="bas-front" ${state.frontend_bar?'checked':''}> ${t('Color frontend admin bar')}</label><label>${t('Frontend admin bar color')} <select id="bas-bar-color">${roles.map(r=>`<option value="${r}" ${state.bar_color===r?'selected':''}>${t(r[0].toUpperCase()+r.slice(1))}</option>`).join('')}</select><span class="bas-color-preview" id="bas-toolbar-preview"><span class="bas-swatch" style="background:${schemes[selected]['toolbar_'+state.bar_color]}" aria-hidden="true"></span><code>${schemes[selected]['toolbar_'+state.bar_color]}</code></span></label></div><p class="description">${t('The default applies to users on the WordPress default scheme; forcing also overrides personal selections.')}</p><div class="bas-gutenberg-option"><label><input id="bas-gutenberg-palette" type="checkbox" ${state.gutenberg_palette?'checked':''}> ${t('Offer brand colors in the Gutenberg palette')}</label><p class="description">${t('Adds Primary, Secondary, Tertiary and Accent as extra editor colors. Existing theme colors stay available; the saved active scheme provides the values.')}</p><div class="bas-gutenberg-swatches">${roles.map(role=>`<span title="${t(role[0].toUpperCase()+role.slice(1))}" style="background:${c[role]}"></span>`).join('')}</div></div><div class="bas-environment-settings"><h3>${t('Installation environment')}</h3><div class="bas-row"><label>${t('Environment badge visibility')} <select id="bas-environment-audience">${[['administrators','Administrators only'],['logged_in','All signed-in users with a toolbar'],['off','Off']].map(([value,label])=>`<option value="${value}" ${state.environment_audience===value?'selected':''}>${t(label)}</option>`).join('')}</select></label></div><p class="description">${t('Administrators only is the default, including after updates. This applies to the frontend and backend toolbar. Technical details remain restricted to administrators.')}</p><div class="bas-row"><label>${t('Environment display')} <select id="bas-environment-mode"><option value="auto" ${state.environment_mode==='auto'?'selected':''}>${t('Automatic detection')}</option>${environmentTypes.map(type=>`<option value="${type}" ${state.environment_mode===type?'selected':''}>${t(type==='production'?'Live':type[0].toUpperCase()+type.slice(1))}</option>`).join('')}</select></label><div class="bas-env-detection"><strong>${t('Displayed environment')}</strong><div id="bas-environment-preview">${environmentMarkup()}</div></div></div><p class="description">${t('The badge appears in the admin bar on both the frontend and backend. Automatic detection uses the WordPress environment first and cautious site address hints only when no environment is configured.')}</p><h4>${t('Status colors')}</h4><p class="description">${t('Colors adapt to the visible toolbar. Custom colors keep their hue and change brightness only when needed for contrast.')}</p><div class="bas-env-color-grid">${environmentColorRows()}</div></div></div>${loginPanel()}${iconsPanel()}<div class="bas-panel bas-transfer-panel" id="bas-section-transfer"><h2>${t('Import & export')}</h2><p>${t('Export your color schemes and plugin settings as JSON, or import a file to review it before saving. Images stay in the WordPress media library and are not included in the JSON file.')}</p><div class="bas-actions"><button type="button" class="button" id="bas-export">${t('Export settings as JSON')}</button><label class="button bas-upload">${t('Import settings from JSON')}<input type="file" id="bas-import" accept="application/json,.json"></label><button type="button" class="button" id="bas-bundle-export">${t('Export agency package (.zip)')}</button><label class="button bas-upload">${t('Import agency package (.zip)')}<input type="file" id="bas-bundle-import" accept="application/zip,.zip"></label></div><p class="description">${t('An agency package includes settings and local PNG, JPEG, WebP or GIF images (up to 4 MB each). SVG files are excluded. On import, images are added to the Media Library immediately; review and save the settings afterward. ZIP support is required on the server.')}</p><p class="description bas-save-hint">${t('Use “Save all changes” in the fixed bar above to activate the selected scheme and apply settings across this page.')}</p></div>`;
 bind();advancedBind();arrangeTabs();bindSetup();bindConveniences();updateDirty();
}
/**
 * Previewscheme.
 * @param {*} s Generated scheme colors.
 * @returns {void}
 */
function previewScheme(s){clearPreview();preview=document.createElement('style');preview.id='bas-preview';preview.textContent=`#adminmenu,#adminmenuback,#adminmenuwrap{background:${s.menu}}#adminmenu .wp-submenu,#wpadminbar .menupop .ab-sub-wrapper{background:${s.submenu}}#adminmenu a,#adminmenu .wp-submenu a,#adminmenu div.wp-menu-image:before,#wpadminbar .ab-item{color:${s.text}!important}#adminmenu li.current a.menu-top,#adminmenu li.wp-has-current-submenu a.wp-has-current-submenu,#adminmenu li.menu-top:hover{background:${s.highlight}}#wpadminbar{background:${s.bar}}.wp-core-ui .button-primary{background:${s.button};border-color:${s.button}}`;document.head.append(preview);window.BAS_ENV_UPDATE?.()}
/**
 * Remove the temporary admin stylesheet and restore toolbar environment colors.
 * @returns {void}
 */
function clearPreview(){preview?.remove();preview=null;window.BAS_ENV_UPDATE?.()}
/**
 * Status.
 * @param {*} s Generated scheme colors.
 * @returns {void}
 */
function status(message){const el=root.querySelector('#bas-top-status');if(el)el.textContent=message}
/**
 * Updatetoolbar preview.
 * @returns {void}
 */
function updateToolbarPreview(){const tone=window.basSchemes?.[selected]?.['toolbar_'+state.bar_color];const preview=root.querySelector('#bas-toolbar-preview');if(!tone||!preview)return;preview.querySelector('.bas-swatch').style.background=tone;preview.querySelector('code').textContent=tone}
/**
 * Bind.
 * @returns {void}
 */
function bind(){const realPreview=root.querySelector('#bas-login-real-preview');if(realPreview)realPreview.onclick=showSavedLoginPreview;root.querySelector('#bas-source').onchange=e=>{state.source=e.target.value;state.palette=groupedSources.includes(state.source)?(sources[state.source]||[])[0]?.id||'':'';state.mapping={primary:'',secondary:'',tertiary:'',accent:''};clearPreview();draw()};const p=root.querySelector('#bas-palette');if(p)p.onchange=e=>{state.palette=e.target.value;state.mapping={primary:'',secondary:'',tertiary:'',accent:''};draw()};root.querySelectorAll('[data-color]').forEach(el=>{el.oninput=e=>{state.manual[e.target.dataset.color]=e.target.value;if(el.nextElementSibling?.tagName==='CODE')el.nextElementSibling.textContent=e.target.value};el.onchange=()=>draw()});root.querySelectorAll('[data-map]').forEach(el=>el.onchange=e=>{state.mapping[e.target.dataset.map]=e.target.value;draw()});root.querySelector('#bas-strength').oninput=e=>{state.strength=+e.target.value;state.scheme_overrides={};e.target.nextElementSibling.textContent=state.strength+'%';schedulePreview()};root.querySelectorAll('[data-card]').forEach(el=>{const i=+el.dataset.card;el.onmouseenter=el.onfocus=()=>previewScheme(window.basSchemes[i]);el.onmouseleave=el.onblur=clearPreview;el.onclick=()=>{selected=i;state.mood=['balanced','calm','bold','dark'][i];state.scheme_overrides={};draw()}});root.querySelector('#bas-top-save').onclick=save;root.querySelector('#bas-reload').onclick=reloadEditor;root.querySelector('#bas-undo').onclick=undo;root.querySelector('#bas-name').oninput=e=>state.name=e.target.value;root.querySelector('#bas-environment-audience').onchange=e=>state.environment_audience=e.target.value;root.querySelector('#bas-environment-mode').onchange=e=>{state.environment_mode=e.target.value;refreshEnvironment();refreshIconPreviews()};root.querySelectorAll('[data-env-custom]').forEach(el=>el.onchange=e=>{const type=e.target.dataset.envCustom;state.environment_colors[type]=e.target.checked?root.querySelector(`[data-env-color=\"${type}\"]`).value:'';draw()});root.querySelectorAll('[data-env-color]').forEach(el=>el.oninput=e=>{state.environment_colors[e.target.dataset.envColor]=e.target.value;refreshEnvironment()});root.querySelector('#bas-login-enabled').onchange=e=>{state.login_enabled=e.target.checked};root.querySelector('#bas-login-show-title').onchange=e=>{state.login_show_title=e.target.checked;refreshLoginPreview()};root.querySelector('#bas-login-show-tagline').onchange=e=>{state.login_show_tagline=e.target.checked;refreshLoginPreview()};const svgBox=root.querySelector('#bas-login-svg');if(svgBox)svgBox.onchange=e=>{state.login_svg_confirmed=e.target.checked;if(!e.target.checked){for(const type of ['logo','banner'])if(state['login_'+type+'_id']&&loginMedia[type]?.toLowerCase().split('?')[0].endsWith('.svg')){state['login_'+type+'_id']=0;loginMedia[type]=''}draw()}};root.querySelectorAll('[data-login-gradient]').forEach(el=>el.onclick=()=>{state.login_gradient=el.dataset.loginGradient;root.querySelectorAll('[data-login-gradient]').forEach(button=>{const active=button===el;button.classList.toggle('is-selected',active);button.setAttribute('aria-pressed',String(active))});refreshLoginPreview()});root.querySelectorAll('[data-login-brand]').forEach(el=>el.onclick=()=>{state.login_brand_mode=el.dataset.loginBrand;draw()});root.querySelector('#bas-login-quote').oninput=e=>{state.login_quote=e.target.value;refreshLoginPreview()};root.querySelector('#bas-login-quote-author').oninput=e=>{state.login_quote_author=e.target.value;refreshLoginPreview()};root.querySelector('#bas-login-layout').onchange=e=>{state.login_layout=e.target.value;refreshLoginPreview()};root.querySelectorAll('[data-login-alignment]').forEach(el=>el.onclick=()=>{state.login_alignment=el.dataset.loginAlignment;root.querySelectorAll('[data-login-alignment]').forEach(button=>{const active=button===el;button.classList.toggle('button-primary',active);button.setAttribute('aria-pressed',String(active))});refreshLoginPreview()});root.querySelector('#bas-login-heading').oninput=e=>{state.login_heading=e.target.value;refreshLoginPreview()};root.querySelector('#bas-login-message').oninput=e=>{state.login_message=e.target.value;refreshLoginPreview()};for(const key of ['position-x','position-y','overlay'])root.querySelector('#bas-login-'+key).oninput=e=>{state['login_'+key.replace('-','_')]=+e.target.value;e.target.nextElementSibling.textContent=e.target.value+'%';refreshLoginPreview()};root.querySelector('#bas-login-color-mode').onchange=e=>{state.login_color_mode=e.target.value;draw()};root.querySelectorAll('[data-login-color]').forEach(el=>el.oninput=e=>{state.login_colors[e.target.dataset.loginColor]=e.target.value;refreshLoginPreview()});root.querySelectorAll('[data-login-media]').forEach(el=>el.onclick=()=>chooseLoginImage(el.dataset.loginMedia));root.querySelectorAll('[data-login-remove]').forEach(el=>el.onclick=()=>{const type=el.dataset.loginRemove;state['login_'+type+'_id']=0;loginMedia[type]='';draw()});root.querySelectorAll('[data-login-device]').forEach(el=>el.onclick=()=>{loginDevice=el.dataset.loginDevice;root.querySelectorAll('[data-login-device]').forEach(b=>{b.classList.toggle('button-primary',b===el);b.setAttribute('aria-pressed',String(b===el));});refreshLoginPreview()});root.querySelector('#bas-icons-audience').onchange=e=>state.icons.audience=e.target.value;root.querySelectorAll('[data-icon-action]').forEach(button=>button.onclick=()=>iconAction(button.dataset.iconContext,button.dataset.iconAction));root.querySelector('#bas-icons-enabled').onchange=e=>state.icons.enabled=e.target.checked;root.querySelector('#bas-icon-environment').onchange=e=>{state.icons.environment_marker=e.target.checked;refreshIconPreviews()};root.querySelector('#bas-icons-frontend-mode').onchange=e=>{state.icons.frontend_mode=e.target.value;refreshIconPreviews()};root.querySelector('#bas-icons-builder-style').onchange=e=>{state.icons.builder_style=e.target.value;refreshIconPreviews()};root.querySelectorAll('[data-icon-label]').forEach(el=>el.oninput=e=>{state.icons[el.dataset.iconLabel].label=e.target.value;refreshIconPreviews()});root.querySelectorAll('[data-icon-symbol]').forEach(el=>el.onchange=e=>{state.icons[el.dataset.iconSymbol].symbol=e.target.value;refreshIconPreviews()});root.querySelectorAll('[data-icon-auto]').forEach(el=>el.onchange=e=>{const [context,key]=el.dataset.iconAuto.split(':');const picker=root.querySelector(`[data-icon-color="${context}:${key}"]`);picker.disabled=e.target.checked;state.icons[context][key]=e.target.checked?'':picker.value;refreshIconPreviews()});root.querySelectorAll('[data-icon-color]').forEach(el=>el.oninput=e=>{const [context,key]=el.dataset.iconColor.split(':');state.icons[context][key]=e.target.value;refreshIconPreviews()});root.querySelector('#bas-gutenberg-palette').onchange=e=>state.gutenberg_palette=e.target.checked;root.querySelector('#bas-default').onchange=e=>state.default_mode=e.target.value;root.querySelector('#bas-front').onchange=e=>state.frontend_bar=e.target.checked;root.querySelector('#bas-bar-color').onchange=e=>{state.bar_color=e.target.value;updateToolbarPreview()};root.querySelector('#bas-existing').onchange=e=>{state.active=e.target.value; if(state.active){const item=state.schemes[state.active];state.name=item.name;state.scheme=item.colors;if(item.editor)Object.assign(state,structuredClone(item.editor));else{state.source='manual';state.manual=Object.fromEntries(roles.map(r=>[r,item.colors['brand_'+r]||state.manual[r]]));state.scheme_overrides=Object.fromEntries(['menu','submenu','bar','highlight','button','link','text'].map(k=>[k,item.colors[k]]));}selected=Math.max(0,['balanced','calm','bold','dark'].indexOf(state.mood))} else state.name='';draw()};root.querySelector('#bas-export').onclick=exportJSON;root.querySelector('#bas-import').onchange=importJSON;root.querySelector('#bas-bundle-export').onclick=exportBundle;root.querySelector('#bas-bundle-import').onchange=importBundle}
/**
 * Send a nonce-protected editor request and surface a safe server error.
 * @param {*} action Known scheme-management action.
 * @param {*} settings Candidate settings or action payload.
 * @returns {Promise<Object>}
 */
async function post(action,settings){const b=new URLSearchParams({action,_ajax_nonce:BAS_DATA.nonce,revision,settings:JSON.stringify(settings),...(action==='bas_save'?{template_origin:pendingTemplateOrigin}:{})});const res=await fetch(BAS_DATA.ajax,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:b});const json=await res.json();if(!json.success)throw Error(typeof json.data==='string'?json.data:t('Save failed'));return json.data}
/**
 * Validate the draft and persist it through the nonce-protected revision gate.
 * @returns {Promise<void>}
 */
async function save(){const invalid=root.querySelector('.bas-color-hex:invalid');if(invalid){revealControl(invalid);invalid.reportValidity();invalid.focus();return}if(changes().length&&!root.querySelector('#bas-accept-sync')?.checked){status(t('Confirm source changes before saving.'));revealControl(root.querySelector('#bas-accept-sync'));root.querySelector('#bas-accept-sync')?.focus();return}state.scheme={...window.basSchemes[selected],...Object.fromEntries(Object.entries(colors()).map(([k,v])=>['brand_'+k,v]))};state.mood=['balanced','calm','bold','dark'][selected];try{const result=await post('bas_save',state);state=result.settings;revision=result.revision||revision;loginMedia=result.loginMedia||loginMedia;BAS_DATA.loginMedia={...loginMedia};savedState=JSON.stringify(state);qolCommitted();canUndo=!!result.canUndo;setupStep=0;clearPreview();draw();loadWorkflow();status(t('All settings saved. The selected admin scheme is active for your account. Reload the page to see every change.'))}catch(e){status(e.message);if(/^[a-f0-9]{64}$/.test(pendingTemplateOrigin))loadWorkflow();}}
/**
 * Restore the last valid save in the current user and website scope.
 * @returns {Promise<void>}
 */
async function undo(){try{const result=await post('bas_undo',{});state=result.settings;revision=result.revision||revision;loginMedia=result.loginMedia||loginMedia;BAS_DATA.loginMedia={...loginMedia};savedState=JSON.stringify(state);qolCommitted();canUndo=false;clearPreview();draw();loadWorkflow();status(t('Last save undone. Reload the page to see the full result.'))}catch(e){status(e.message)}}
/**
 * Combine the editor draft with its current generated scheme colors.
 * @returns {Object}
 */
function draftSettings(){return {...state,scheme:{...window.basSchemes[selected],...Object.fromEntries(Object.entries(colors()).map(([k,v])=>['brand_'+k,v]))}}}
/**
 * Download a validated agency archive through the current website’s permission checks.
 * @returns {Promise<void>}
 */
async function exportBundle(){try{const body=new URLSearchParams({action:'bas_bundle_export',_ajax_nonce:BAS_DATA.nonce,settings:JSON.stringify(draftSettings())}),res=await fetch(BAS_DATA.ajax,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded'},body});if(!res.ok||!res.headers.get('content-type')?.includes('application/zip')){const data=await res.json();throw Error(data.data||t('Export failed'))}const url=URL.createObjectURL(await res.blob()),link=document.createElement('a');link.href=url;link.download='brand-admin-schemes-agency.zip';link.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}catch(e){status(e.message)}}
/**
 * Import permitted local images immediately and review settings before saving.
 * @param {*} e Browser input/change event.
 * @returns {Promise<void>}
 */
async function importBundle(e){const file=e.target.files?.[0];if(!file)return;if(file.size>13*1024*1024){status(t('Agency package is too large.'));return}const body=new FormData();body.append('action','bas_bundle_import');body.append('_ajax_nonce',BAS_DATA.nonce);body.append('bundle',file);try{const res=await fetch(BAS_DATA.ajax,{method:'POST',credentials:'same-origin',body}),data=await res.json();if(!data.success)throw Error(data.data||t('Import failed'));reviewImport(data.data.settings,t('Agency package imported for review. Images were added to the Media Library; save all changes to apply settings.'))}catch(error){status(error.message)}finally{e.target.value=''}}
/**
 * Exportjson.
 * @returns {void}
 */
function exportJSON(){const data={format:'bas/v1',settings:{...state,scheme:{...window.basSchemes[selected],...Object.fromEntries(Object.entries(colors()).map(([k,v])=>['brand_'+k,v]))}}};const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=url;a.download='brand-admin-scheme.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
/**
 * Validate a local JSON file on the server and show its proposed settings changes.
 * @param {*} e Browser input/change event.
 * @returns {Promise<void>}
 */
async function importJSON(e){const file=e.target.files?.[0];if(!file)return;if(file.size>100000){status(t('File too large.'));return}try{const data=JSON.parse(await file.text());const result=await post('bas_import',data);reviewImport(data.portable===true||typeof data.template_name==='string'?templateCandidate({settings:result.settings,name:String(data.template_name||result.settings.name).slice(0,80)}):result.settings,t('Settings imported for review. Check the previews, then save all changes to apply them.'),data.portable===true||typeof data.template_name==='string'?{template:true,origin:'detach'}:null)}catch(err){status(err.message)}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')clearPreview()});
post('bas_sources',{}).then(data=>{providerDiagnostics=data._diagnostics||{};sources={bricks:[],core:[],acss:[],wordpress:[],elementor:[],'oxygen-classic':[],breakdance:[],'oxygen-6':[],divi:[],...data};if((state.source!=='manual'&&!(sources[state.source]||[]).length)||(groupedSources.includes(state.source)&&!(sources[state.source]||[]).some(p=>p.id===state.palette))){missingSource=true;for(const role of roles)state.manual[role]=state.schemes?.[state.active]?.colors?.['brand_'+role]||state.manual[role];state.source='manual';state.palette='';} selected=['balanced','calm','bold','dark'].indexOf(state.mood);if(selected<0)selected=0;draw();savedState=JSON.stringify(state);updateDirty();loadWorkflow();initializeConveniences()}).catch(()=>{if(state.source!=='manual'){missingSource=true;for(const role of roles)state.manual[role]=state.schemes?.[state.active]?.colors?.['brand_'+role]||state.manual[role];state.source='manual';state.palette='';}draw();savedState=JSON.stringify(state);updateDirty();loadWorkflow();initializeConveniences();status(t('Color sources could not be loaded. Manual colors remain available.'))});
})();
