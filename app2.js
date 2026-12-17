const E={id:null,title:'',category:CATS[0],description:'',source:'upload',video_url:'',thumb_url:'',featured:false};
async function up(b,f){const n=Date.now()+'-'+f.name.replace(/[^\w.]/g,'_'),{error}=await sb.storage.from(b).upload(n,f,{contentType:f.type});if(error)throw error;return sb.storage.from(b).getPublicUrl(n).data.publicUrl}
function Login(){const[em,setE]=useState(''),[pw,setP]=useState(''),[m,setM]=useState('');
const go=async e=>{e.preventDefault();setM('Signing in…');const{error}=await sb.auth.signInWithPassword({email:em,password:pw});setM(error?error.message:'')};
return h`<form onSubmit=${go}><h3>Admin Login</h3><label>Email</label><input type="email" value=${em} onInput=${e=>setE(e.target.value)} required/><label>Password</label><input type="password" value=${pw} onInput=${e=>setP(e.target.value)} required/><p class="msg">${m}</p><button class="btn">Login</button></form>`}
function Dash(){const[vs,setVs]=useState([]),[f,setF]=useState(E),[th,setTh]=useState(null),[vf,setVf]=useState(null),[m,setM]=useState(''),[k,setK]=useState(0);
const load=()=>sb.from('videos').select('*').order('created_at',{ascending:false}).then(r=>setVs(r.data||[]));useEffect(()=>{load()},[]);
const set=n=>e=>setF({...f,[n]:e.target.value});
const save=async e=>{e.preventDefault();setM('Saving… (badi file mein time lagta hai)');try{
const mx=C.maxMB*1048576;if((th&&th.size>mx)||(vf&&vf.size>mx))throw Error('File '+C.maxMB+'MB se badi hai. Link use karo.');
const d={title:f.title,category:f.category,description:f.description,source:f.source,video_url:f.video_url,thumb_url:f.thumb_url,featured:!!f.featured};
if(th)d.thumb_url=await up('thumbs',th);if(f.source==='upload'&&vf)d.video_url=await up('videos',vf);
if(!d.video_url)throw Error('Video file ya link do');
const{error}=await(f.id?sb.from('videos').update(d).eq('id',f.id):sb.from('videos').insert(d));if(error)throw error;
setF(E);setTh(null);setVf(null);setK(k+1);setM('Saved ✓');load()}catch(x){setM('Error: '+x.message)}};
const del=async v=>{if(confirm('Delete "'+v.title+'"?')){await sb.from('videos').delete().eq('id',v.id);load()}};
return h`<div><div style=${{display:'flex',gap:8,justifyContent:'space-between',flexWrap:'wrap'}}><h2 class="grad">Dashboard</h2><button class="btn o sm" onClick=${()=>sb.auth.signOut()}>Logout</button></div>
<form onSubmit=${save} key=${k}><h3>${f.id?'Edit video':'Add video'}</h3>
<label>Title</label><input value=${f.title} onInput=${set('title')} required/>
<label>Category</label><select value=${f.category} onChange=${set('category')}>${CATS.map(c=>h`<option key=${c}>${c}</option>`)}</select>
<label>Description</label><textarea rows="2" value=${f.description} onInput=${set('description')}></textarea>
<label>Thumbnail image (YouTube link ho to khaali chhod sakte ho) ${f.thumb_url&&'(purani rahegi agar nayi na chuno)'}</label><input type="file" accept="image/*" onChange=${e=>setTh(e.target.files[0])}/>
<label>Video type</label><select value=${f.source} onChange=${set('source')}><option value="upload">Upload file</option><option value="embed">YouTube / Vimeo / Drive link</option></select>
${f.source==='upload'?h`<label>Video file (max ${C.maxMB}MB) ${f.video_url&&'(purani rahegi agar nayi na chuno)'}</label><input type="file" accept="video/*" onChange=${e=>setVf(e.target.files[0])}/>`:h`<label>Video link</label><input value=${f.video_url} onInput=${set('video_url')} placeholder="https://youtu.be/..."/>`}
<label style=${{display:'flex',gap:10,alignItems:'center'}}><input type="checkbox" style=${{width:'auto'}} checked=${!!f.featured} onChange=${e=>setF({...f,featured:e.target.checked})}/> ★ Featured (site ke top par dikhao)</label>
<p class="msg">${m}</p><button class="btn">${f.id?'Update':'Add'}</button> ${f.id&&h`<button type="button" class="btn o" onClick=${()=>{setF(E);setK(k+1)}}>Cancel</button>`}</form>
<div class="rows">${vs.map(v=>h`<div key=${v.id}>${thumb(v)?h`<img src=${thumb(v)}/>`:h`<img/>`}<b>${v.featured?'★ ':''}${v.title}<small>${v.category}</small></b><button class="btn o sm" onClick=${()=>{setF({...E,...v,featured:!!v.featured});setK(k+1);scrollTo(0,0)}}>Edit</button><button class="btn r sm" onClick=${()=>del(v)}>Delete</button></div>`)}</div></div>`}
function Admin(){const[s,setS]=useState(undefined),[ok,setOk]=useState(null);
useEffect(()=>{let l;sb.auth.getSession().then(({data})=>setS(data.session)).catch(()=>setS(null));try{l=sb.auth.onAuthStateChange((_,x)=>setS(x)).data.subscription}catch(e){}return()=>l&&l.unsubscribe()},[]);
useEffect(()=>{setOk(null);if(s)sb.from('admins').select('user_id').eq('user_id',s.user.id).maybeSingle().then(r=>setOk(!!r.data))},[s]);
return h`<nav><a class="logo" href="#">CONNIXYZ</a><a class="btn o sm" href="#">← Website</a></nav><div class="adm">
${s===undefined?'Loading…':!s?h`<${Login}/>`:ok===null?'Checking…':ok?h`<${Dash}/>`:h`<form><p>Ye account admin nahi hai.</p><br/><button type="button" class="btn" onClick=${()=>sb.auth.signOut()}>Logout</button></form>`}</div>`}
function App(){const[r,setR]=useState(location.hash);useEffect(()=>{const f=()=>setR(location.hash);addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);return r==='#admin'?h`<${Admin}/>`:h`<${Home}/>`}
class EB extends React.Component{constructor(p){super(p);this.state={e:null}}static getDerivedStateFromError(e){return{e}}render(){return this.state.e?h`<pre style=${{color:'#fff',padding:'90px 16px',whiteSpace:'pre-wrap'}}>ERROR: ${String(this.state.e.message||this.state.e)}</pre>`:this.props.children}}
const showErr=t=>document.body.insertAdjacentHTML('beforeend','<pre style="position:fixed;bottom:0;left:0;right:0;z-index:999;background:#900;color:#fff;padding:10px;white-space:pre-wrap">'+String(t).replace(/</g,'&lt;')+'</pre>');
addEventListener('error',e=>showErr('JS ERROR: '+e.message));
addEventListener('unhandledrejection',e=>showErr('PROMISE ERROR: '+((e.reason&&e.reason.message)||e.reason)));
ReactDOM.createRoot(document.getElementById('app')).render(h`<${EB}><${App}/></${EB}>`);
