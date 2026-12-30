const picker=document.getElementById('filePicker');
const video=document.getElementById('video');
const audio=document.getElementById('audio');
const stage=document.getElementById('videoStage');
const list=document.getElementById('mediaList');
const drop=document.getElementById('dropZone');
const media=[];
let current=-1, active=null, filter='all', toastTimer;
const $=id=>document.getElementById(id);
function notify(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2400)}
function formatTime(s){if(!Number.isFinite(s))return '0:00';return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
function isVideo(file){return file.type.startsWith('video/')||/\.(mp4|webm|mkv|avi|mov|m4v)$/i.test(file.name)}
function addFiles(files){let added=0;for(const file of files){if(!(file.type.startsWith('audio/')||file.type.startsWith('video/')||/\.(mkv|avi|mov|mp4|webm|mp3|wav|flac|m4a|ogg)$/i.test(file.name)))continue;media.push({file,url:URL.createObjectURL(file),video:isVideo(file)});added++}render();if(added)notify(`${added} file${added===1?'':'s'} added to your session`);else notify('No supported media files were selected')}
function render(){const shown=media.map((m,i)=>({...m,index:i})).filter(m=>filter==='all'||(filter==='video'?m.video:!m.video));list.innerHTML='';$('mediaCount').textContent=media.length;$('emptyHint').hidden=shown.length>0;drop.hidden=shown.length>0;list.hidden=shown.length===0;$('sectionTitle').textContent=filter==='all'?'Your library':filter==='video'?'Your videos':'Your audio';$('sectionSubtitle').textContent=media.length?`${shown.length} item${shown.length===1?'':'s'} shown · Files remain on your device`:'Choose files from your Chromebook to get started.';for(const item of shown){const el=document.createElement('div');el.className='media-item';const art=document.createElement('div');art.className='file-art';art.textContent=item.video?'▻':'♫';const info=document.createElement('div');info.className='file-info';const name=document.createElement('strong');name.textContent=item.file.name;const sub=document.createElement('small');sub.textContent=(item.video?'VIDEO':'AUDIO')+' · '+(item.file.size/1048576).toFixed(1)+' MB';info.append(name,sub);const play=document.createElement('button');play.className='item-play';play.textContent='Play';play.onclick=()=>playIndex(item.index);el.append(art,info,play);list.append(el)}}
function playIndex(i){const item=media[i];if(!item)return;current=i;const player=item.video?video:audio;const other=item.video?audio:video;other.pause();other.removeAttribute('src');other.load();active=player;player.src=item.url;player.play().catch(()=>notify('This format may not be supported by your browser.'));$('trackName').textContent=item.file.name;$('trackType').textContent=item.video?'Video':'Audio';$('miniArt').textContent=item.video?'▻':'♫';$('playBtn').textContent='Ⅱ';if(item.video){stage.hidden=false;video.controls=true}else{stage.hidden=true}render()}
function currentTime(){return active?.currentTime||0}
function updateProgress(){if(!active)return;$('currentTime').textContent=formatTime(active.currentTime);$('duration').textContent=formatTime(active.duration);$('seek').value=active.duration?active.currentTime/active.duration*1000:0;$('playBtn').textContent=active.paused?'▶':'Ⅱ'}
$('addFiles').onclick=$('openFolder').onclick=$('browseLink').onclick=()=>picker.click();
picker.onchange=e=>{addFiles([...e.target.files]);picker.value=''};
$('playBtn').onclick=()=>{if(!active){if(media.length)playIndex(0);else picker.click();return}if(active.paused)active.play();else active.pause();updateProgress()};
$('prevBtn').onclick=()=>{if(media.length)playIndex(Math.max(0,current-1))};
$('nextBtn').onclick=()=>{if(media.length)playIndex(Math.min(media.length-1,current+1))};
$('seek').oninput=e=>{if(active?.duration)active.currentTime=Number(e.target.value)/1000*active.duration};
$('volume').oninput=e=>{if(active)active.volume=Number(e.target.value);video.volume=audio.volume=Number(e.target.value)};
$('volumeBtn').onclick=()=>{if(!active)return;active.muted=!active.muted;$('volumeBtn').textContent=active.muted?'◖×)':'◖))'};
$('speed').onchange=e=>{if(active)active.playbackRate=Number(e.target.value)};
$('fullscreenBtn').onclick=()=>{const target=active===video?video:document.documentElement;if(document.fullscreenElement)document.exitFullscreen?.();else target.requestFullscreen?.()};
$('closeStage').onclick=()=>{video.pause();stage.hidden=true};
for(const p of [video,audio]){p.addEventListener('timeupdate',updateProgress);p.addEventListener('play',updateProgress);p.addEventListener('pause',updateProgress);p.addEventListener('ended',()=>{if(current<media.length-1)playIndex(current+1);else updateProgress()})}
$('libraryNav').onclick=()=>setFilter('all');$('audioNav').onclick=()=>setFilter('audio');$('videoNav').onclick=()=>setFilter('video');
function setFilter(f){filter=f;document.querySelectorAll('.nav').forEach(n=>n.classList.remove('active'));$(f==='all'?'libraryNav':f==='audio'?'audioNav':'videoNav').classList.add('active');render()}
for(const ev of ['dragenter','dragover'])drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('drag')});
for(const ev of ['dragleave','drop'])drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('drag')});
drop.addEventListener('drop',e=>addFiles([...e.dataTransfer.files]));
window.addEventListener('dragover',e=>e.preventDefault());window.addEventListener('drop',e=>{if(e.target!==drop){e.preventDefault();addFiles([...e.dataTransfer.files])}});
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
window.addEventListener('beforeunload',()=>media.forEach(m=>URL.revokeObjectURL(m.url)));
render();video.volume=audio.volume=.8;
