import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../supabase-config.js';
const status=document.getElementById('memberStatus');
const form=document.getElementById('memberForm');
const profileBox=document.getElementById('memberProfile');
const setStatus=(message)=>{if(status)status.textContent=message;};
const configured=SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes('COLLER_ICI');
let client=null;
if(configured){client=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);setStatus('Clé publique détectée. Terminez d’abord les réglages Supabase et exécutez les deux scripts SQL avant le test des comptes.');}
else setStatus('Pour activer les comptes membres, ajoutez la clé publique Supabase dans ../supabase-config.js. Ne partagez jamais une clé secrète.');
async function refresh(){if(!client)return;const {data:{user}}=await client.auth.getUser();if(user){form.hidden=true;profileBox.hidden=false;const {data}=await client.from('dating_profiles').select('display_name,location,bio').eq('id',user.id).maybeSingle();if(data){document.getElementById('profileName').value=data.display_name||'';document.getElementById('profileLocation').value=data.location||'';document.getElementById('profileBio').value=data.bio||'';}setStatus('Connecté : '+user.email);}else{form.hidden=false;profileBox.hidden=true;}}
async function auth(mode){if(!client){setStatus('Configuration Supabase manquante : ajoutez la clé publique anon/publishable dans supabase-config.js.');return;}const email=document.getElementById('memberEmail').value.trim();const password=document.getElementById('memberPassword').value; if(!document.getElementById('memberAdult').checked){setStatus('La plateforme est réservée aux personnes de 18 ans et plus.');return;}let result;if(mode==='signup')result=await client.auth.signUp({email,password,options:{data:{adult_confirmed:true}}});else result=await client.auth.signInWithPassword({email,password});if(result.error){setStatus(result.error.message);return;}setStatus(mode==='signup'?'Compte créé. Vérifiez votre e-mail si la confirmation est demandée.':'Connexion réussie.');await refresh();}
document.getElementById('memberSignup')?.addEventListener('click',()=>auth('signup'));
document.getElementById('memberLogin')?.addEventListener('click',()=>auth('login'));
document.getElementById('saveProfile')?.addEventListener('click',async()=>{if(!client)return;const {data:{user}}=await client.auth.getUser();if(!user)return;const profile={id:user.id,display_name:document.getElementById('profileName').value.trim(),location:document.getElementById('profileLocation').value.trim(),bio:document.getElementById('profileBio').value.trim(),adult_confirmed:true,updated_at:new Date().toISOString()};const {error}=await client.from('dating_profiles').upsert(profile);setStatus(error?'Erreur : '+error.message:'Profil enregistré.');});
document.getElementById('memberLogout')?.addEventListener('click',async()=>{await client?.auth.signOut();await refresh();});
if(client){client.auth.onAuthStateChange(()=>refresh());refresh();}
