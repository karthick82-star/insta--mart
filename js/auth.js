import { saveUserToFirebase, findUserByEmailInFirebase, saveStoreToFirebase } from './firebase.js';

const $ = s => document.querySelector(s);
const isValidEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function go(n) {
  document.querySelectorAll('.step').forEach(s => s.classList.toggle('on', s.id === n));
  document.querySelectorAll('.err').forEach(e => e.textContent = '');
}
window.go = go;

window.fillDemo = (email, password) => {
  $('#loginEmail').value = email;
  $('#loginPass').value = password;
  $('#e1').textContent = '';
};

if ($('#regRole')) {
  $('#regRole').innerHTML = Object.entries(ROLES)
    .map(([k, r]) => `<option value="${k}">${r.label}</option>`)
    .join('');
}

function enter(u) {
  if (u.blocked) return toast('Your account is deactivated. Contact support.', 'bad');
  if (u.approved === false) return toast('Registration received. Awaiting admin approval.', 'bad');
  Session.set(u);
  toast('Welcome, ' + u.name, 'ok');
  setTimeout(() => location.href = ROLES[u.role].page, 600);
}

$('#loginBtn').onclick = async () => {
  $('#e1').textContent = '';
  const email = $('#loginEmail').value.trim().toLowerCase();
  const password = $('#loginPass').value;

  if (!isValidEmail(email)) return $('#e1').textContent = 'Enter a valid email address';
  if (!password) return $('#e1').textContent = 'Enter your password';

  let u = null;
  const us = DB.get('users', []);

  try {
    u = await findUserByEmailInFirebase(email);
  } catch (err) {
    console.error('Firebase lookup failed, falling back to local DB:', err);
  }

  if (!u) {
    u = us.find(x => (x.email || '').trim().toLowerCase() === email) || null;
  } else {
    const idx = us.findIndex(x => x.id === u.id);
    if (idx >= 0) {
      if (us[idx].approved === true && u.approved === false) {
        u.approved = true;
      }
      us[idx] = u;
    } else {
      us.push(u);
    }
    DB.set('users', us);
  }

  if (!u) return $('#e1').textContent = 'Account not found. Please create an account';
  if (u.password !== password) return $('#e1').textContent = 'Incorrect password';

  enter(u);
};

$('#regBtn').onclick = async () => {
  $('#e2').textContent = '';
  const role = $('#regRole').value || 'customer';
  const name = $('#regName').value.trim();
  const email = $('#regEmail').value.trim().toLowerCase();
  const password = $('#regPass').value;
  const address = $('#regAddr').value.trim();

  if (name.length < 2) return $('#e2').textContent = 'Enter your full name';
  if (!isValidEmail(email)) return $('#e2').textContent = 'Enter a valid email address';
  if (password.length < 6) return $('#e2').textContent = 'Password must be at least 6 characters';
  if (!address) return $('#e2').textContent = 'Enter your area / delivery address';

  const us = DB.get('users', []);
  let existing = null;

  try {
    existing = await findUserByEmailInFirebase(email);
  } catch (err) {
    console.error('Firebase check failed:', err);
  }

  if (!existing) {
    existing = us.find(x => (x.email || '').trim().toLowerCase() === email) || null;
  }

  if (existing) return $('#e2').textContent = 'Email already registered. Please login';

  const u = {
    id: 'U' + Date.now(),
    name,
    email,
    password,
    role,
    address,
    approved: !['rider', 'shop', 'hotel'].includes(role),
    createdAt: Date.now()
  };

  us.push(u);
  DB.set('users', us);

  try {
    await saveUserToFirebase(u);
    if (role === 'shop' || role === 'hotel') {
      const k = role === 'shop' ? 'shops' : 'rests';
      const storeItem = {
        id: (role === 'shop' ? 'S' : 'R') + Date.now(),
        name,
        online: false,
        owner: u.id,
        status: 'pending'
      };
      const a = DB.get(k, []);
      a.push(storeItem);
      DB.set(k, a);
      await saveStoreToFirebase(k, storeItem);
    }
  } catch (err) {
    console.error('Firebase save failed:', err);
    toast('Saved locally (Firebase sync failed)', 'bad');
  }

  DB.set('notifs', [
    { to: 'admin', msg: 'New registration: ' + name + ' (' + ROLES[role].label + ')', t: Date.now() },
    ...DB.get('notifs', [])
  ]);

  toast('Account created! Please login.', 'ok');
  $('#loginEmail').value = email;
  $('#loginPass').value = '';
  go('login');
};

$('#fpBtn').onclick = () => {
  $('#e3').textContent = '';
  const email = $('#fpEmail').value.trim();
  if (!isValidEmail(email)) return $('#e3').textContent = 'Enter a valid email address';
  toast('Password reset instructions sent (demo)', 'ok');
  go('login');
};
