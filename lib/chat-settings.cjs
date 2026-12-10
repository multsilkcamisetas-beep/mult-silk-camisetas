// Estado global do chat, independente do catálogo.
const repo=process.env.GITHUB_REPOSITORY||'multsilkcamisetas-beep/mult-silk-camisetas';
const branch=process.env.GITHUB_BRANCH||'main';
const path='chat-settings.json';
async function request(method='GET',data){
 if(!process.env.GITHUB_TOKEN||! /^[\w.-]+\/[\w.-]+$/.test(repo)) throw Error('Configuração do GitHub indisponível.');
 const res=await fetch('https://api.github.com/repos/'+repo+'/contents/'+path+(method==='GET'?'?ref='+encodeURIComponent(branch):''),{method,headers:{Authorization:'Bearer '+process.env.GITHUB_TOKEN,Accept:'application/vnd.github+json','User-Agent':'mult-silk-chat','Content-Type':'application/json'},...(data?{body:JSON.stringify(data)}:{}),signal:AbortSignal.timeout(7000)});
 if(method==='GET'&&res.status===404)return null;
 if(!res.ok)throw Error('Não foi possível acessar a configuração do atendimento.');
 return res.json();
}
async function read(){const f=await request();if(!f)return {enabled:false,sha:null};const v=JSON.parse(Buffer.from(f.content,'base64').toString('utf8'));return {enabled:v.enabled===true,sha:f.sha};}
async function write(enabled){const previous=await read();await request('PUT',{message:'Atualiza status do atendente virtual',branch,content:Buffer.from(JSON.stringify({enabled},null,2)+'\n').toString('base64'),...(previous.sha?{sha:previous.sha}:{})});return {enabled};}
module.exports={read,write};
