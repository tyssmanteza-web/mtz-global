import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './supabase-config.js';

const status = document.getElementById('supabaseStatus');
const form = document.getElementById('supabaseAuthForm');
const signOut = document.getElementById('authSignOut');
const emailInput = document.getElementById('authEmail');
const passwordInput = document.getElementById('authPassword');
const buttons = document.querySelectorAll('[data-auth-action]');

if (!form || !status) {
  // Auth section not present on this page.
} else if (!SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.startsWith('COLLER_ICI')) {
  status.textContent = 'Supabase est relié au projet, mais la clé publique manque encore. La connexion client reste désactivée pour le moment.';
  buttons.forEach((button) => { button.disabled = true; });
} else {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  const setStatus = (message) => { status.textContent = message; };
  const emailRedirectTo = window.location.origin + window.location.pathname;
  const run = async (action) => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    if (!email) { setStatus('Saisissez votre adresse e-mail.'); return; }
    setStatus('Traitement en cours…');
    let result;
    if (action === 'signup') {
      if (password.length < 8) { setStatus('Choisissez un mot de passe de 8 caractères minimum.'); return; }
      result = await supabase.auth.signUp({ email, password, options: { emailRedirectTo } });
    } else if (action === 'signin') {
      result = await supabase.auth.signInWithPassword({ email, password });
    } else {
      result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: emailRedirectTo });
    }
    if (result.error) { setStatus(result.error.message); return; }
    if (action === 'signup') setStatus('Compte demandé. Consultez votre boîte e-mail pour confirmer votre adresse.');
    else if (action === 'reset') setStatus('Si cette adresse correspond à un compte, un e-mail de réinitialisation a été envoyé.');
    else setStatus('Connexion réussie.');
  };
  buttons.forEach((button) => button.addEventListener('click', () => run(button.dataset.authAction)));
  form.addEventListener('submit', (event) => { event.preventDefault(); run('signin'); });
  signOut?.addEventListener('click', async () => {
    const { error } = await supabase.auth.signOut();
    setStatus(error ? error.message : 'Vous êtes déconnecté.');
  });
  supabase.auth.getSession().then(({ data }) => {
    if (data.session) {
      setStatus('Vous êtes connecté avec ' + data.session.user.email + '.');
      if (signOut) signOut.hidden = false;
    }
  });
  supabase.auth.onAuthStateChange((_event, session) => {
    if (session) {
      setStatus('Connecté : ' + session.user.email);
      if (signOut) signOut.hidden = false;
    } else if (signOut) signOut.hidden = true;
  });
}
