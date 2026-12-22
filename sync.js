// Đồng bộ sổ qua kho GitHub riêng tư "mam-nho-so". Mỗi tháng một tệp, mục chung nằm ở chung.json.
// Mỗi lần: tải tệp đã đổi -> trộn ba bên (bản gốc chung, máy này, máy kia) -> đẩy phần khác lên.
const SYNC=(()=>{
  const REPO='mam-nho-so',DIR='so',API='https://api.github.com',KEY='mam-nho-sync',BASE='mam-nho-base';
  let app=null,cfg=null,base={docs:{},sha:{}},busy=null,again=false,timer=0,state='',last=0;
  const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}, put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const canon=x=>Array.isArray(x)?x.map(canon):obj(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x;
  const copy=x=>JSON.parse(JSON.stringify(x));
  const str=x=>JSON.stringify(canon(x)), eq=(a,b)=>str(a)===str(b);
  // b: bản gốc lần đồng bộ trước, l: máy này, r: trên kho
  function m3(b,l,r,key){
    if(eq(l,r)||eq(r,b))return l; if(eq(l,b))return r;
    if(l===undefined)return r; if(r===undefined)return l;
    if(obj(l)&&obj(r)){const o={};for(const k of new Set([...Object.keys(r),...Object.keys(l)])){const v=m3(obj(b)?b[k]:undefined,l[k],r[k],k);if(v!==undefined)o[k]=v}return o}
    if(Array.isArray(l)&&Array.isArray(r)){const B=Array.isArray(b)?b:[];
      if([...l,...r].every(x=>obj(x)&&x.id)){const f=(a,id)=>a.find(x=>x.id===id);return[...new Set([...r,...l].map(x=>x.id))].map(id=>m3(f(B,id),f(l,id),f(r,id))).filter(x=>x!==undefined)}
      return[...new Set([...r,...l])].filter(x=>!(B.includes(x)&&!(l.includes(x)&&r.includes(x))))}
    if((key==='note'||key==='ateText')&&l&&r)return l.includes(r)?l:r.includes(l)?r:r+'\n'+l;
    return b===undefined&&r!==''&&r!==null?r:l }
  const fileOf=id=>/^d-\d{4}-\d\d-/.test(id)?id.slice(2,9)+'.json':'chung.json';
  const split=d=>{const o={};for(const id in d)(o[fileOf(id)]??={})[id]=d[id];return o};
  const enc=s=>{let o='';for(const c of new TextEncoder().encode(s))o+=String.fromCharCode(c);return btoa(o)}, dec=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
  async function call(path,tok,opt={}){const r=await fetch(API+path,{cache:'no-store',...opt,headers:{Authorization:'Bearer '+tok,Accept:'application/vnd.github+json'}});
    if(r.ok)return r.json(); const e=new Error('GitHub '+r.status);e.status=r.status;throw e}
  const url=f=>`/repos/${cfg.repo}/contents/${DIR}`+(f?'/'+f:'');
  async function once(){
    let list=[];try{list=await call(url(),cfg.t)}catch(e){if(e.status!==404)throw e}
    const names=list.filter(f=>/^(chung|\d{4}-\d\d)\.json$/.test(f.name)),parts=split(base.docs),sha={};
    for(const f of names){sha[f.name]=f.sha;if(base.sha[f.name]===f.sha)continue;
      const j=JSON.parse(dec((await call(url(f.name),cfg.t)).content)),o={};
      for(const id in j)if(/^[\w-]{1,60}$/.test(id)&&fileOf(id)===f.name&&obj(j[id])&&j[id].k)o[id]=j[id]; parts[f.name]=o}
    // Tệp mất trên kho được coi là chưa có, không phải lệnh xóa: máy này sẽ đẩy lại.
    const remote=Object.assign({},...Object.values(parts)),local=copy(app.get()),merged=copy(m3(base.docs,local,remote)||{});
    base={docs:remote,sha};put(BASE,base); if(!eq(merged,local))app.set(copy(merged)); // copy: sổ đang mở không được dùng chung đối tượng với bản gốc
    const mp=split(merged);
    for(const f of new Set([...Object.keys(mp),...Object.keys(parts)])){const v=mp[f]||{}; if(sha[f]&&eq(v,parts[f]||{}))continue; if(!sha[f]&&!mp[f])continue;
      const res=await call(url(f),cfg.t,{method:'PUT',body:JSON.stringify({message:'Đồng bộ sổ',content:enc(JSON.stringify(canon(v),null,1)),...(sha[f]?{sha:sha[f]}:{})})});
      const d={...base.docs};for(const id in d)if(fileOf(id)===f)delete d[id]; base={docs:{...d,...copy(v)},sha:{...base.sha,[f]:res.content.sha}};put(BASE,base)}
  }
  function run(){ if(!cfg||!app)return Promise.resolve(); if(busy){again=true;return busy} clearTimeout(timer);
    busy=(async()=>{state='busy';app.status();const me=cfg;
      try{for(let i=0;;i++)try{await once();break}catch(e){if(![409,422].includes(e.status)||i>3||cfg!==me)throw e;await new Promise(r=>setTimeout(r,300+Math.random()*900))}
        state='ok';last=Date.now()}
      catch(e){state=e.status===401?'key':e.status===403||e.status===429?'wait':e.status===404||e.status===409||e.status===422?'err':'off'}
      busy=null;app.status();if(again){again=false;touch()}})();return busy}
  function touch(){if(!cfg)return;if(busy){again=true;return}state='todo';clearTimeout(timer);timer=setTimeout(run,2500)}
  async function connect(tok){
    if(!/^(github_pat_|ghp_)\w{20,}$/.test(tok))throw new Error('Mã phải bắt đầu bằng github_pat_. Hãy chép lại cả đoạn.');
    let r;try{const u=await call('/user',tok);r=await call(`/repos/${u.login}/${REPO}`,tok)}
    catch(e){throw new Error(e.status===401?'Mã sai hoặc đã hết hạn.':e.status===404?'Không thấy kho mam-nho-so. Hãy tạo kho và chọn kho đó khi tạo mã.':e.status?'GitHub từ chối mã này. Kiểm tra lại quyền của mã.':'Không có mạng. Thử lại nhé.')}
    if(!r.private)throw new Error('Kho mam-nho-so đang công khai. Hãy đổi sang Private trước, vì sổ có dữ liệu sức khỏe.');
    cfg={t:tok,repo:r.full_name};base={docs:{},sha:{}};await run();
    if(state!=='ok'){const s=state;cfg=null;state='';app.status();throw new Error(s==='off'?'Mất mạng giữa chừng. Thử lại nhé.':'Mã chưa có quyền ghi. Mục Contents phải là Read and write.')}
    put(KEY,cfg)}
  const hm=t=>new Date(t).toLocaleTimeString('vi',{hour:'2-digit',minute:'2-digit'});
  return{ init(a){app=a;cfg=load(KEY,null);base=load(BASE,base);if(cfg)run();
      setInterval(()=>{if(!document.hidden&&state!=='key')run()},20000);
      document.addEventListener('visibilitychange',()=>{if(!document.hidden||state==='todo')run()});addEventListener('online',run)},
    touch,run,connect,merge:m3,on:()=>!!cfg,code:()=>cfg?.t||'',
    off(){cfg=null;state='';base={docs:{},sha:{}};clearTimeout(timer);try{localStorage.removeItem(KEY);localStorage.removeItem(BASE)}catch(e){}app.status()},
    label:()=>!cfg?'Lưu trên máy này':({busy:last?'Đã đồng bộ '+hm(last):'Đang đồng bộ…',todo:'Chờ đồng bộ…',ok:'Đã đồng bộ '+hm(last),key:'Mã đồng bộ hết hạn',wait:'GitHub bận, sẽ thử lại',err:'Lỗi kho đồng bộ',off:'Mất mạng, sẽ đồng bộ sau'}[state]||'Đang đồng bộ…')}
})();
