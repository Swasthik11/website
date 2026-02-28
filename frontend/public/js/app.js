/* ══════════════════════════════════════════════
   InUnity — Main Frontend JS
   ══════════════════════════════════════════════ */

   const API = 'http://localhost:4000/api';

   /* ── Utility: fetch wrapper ──────────────────── */
   async function apiGet(endpoint) {
     try {
       const res = await fetch(`${API}${endpoint}`);
       return await res.json();
     } catch (err) {
       console.error('API error:', err);
       return null;
     }
   }
   
   async function apiPost(endpoint, data, token = null) {
     const headers = { 'Content-Type': 'application/json' };
     if (token) headers['Authorization'] = `Bearer ${token}`;
     try {
       const res = await fetch(`${API}${endpoint}`, {
         method: 'POST', headers, body: JSON.stringify(data),
       });
       return await res.json();
     } catch (err) {
       console.error('API error:', err);
       return null;
     }
   }
   
   /* ── Toast notifications ─────────────────────── */
   function showToast(message, type = 'success') {
     const toast = document.getElementById('toast');
     const el    = document.createElement('div');
     el.className = `toast-item ${type}`;
     el.innerHTML = `
       <span class="toast-icon">${type === 'success' ? '✅' : '❌'}</span>
       <span class="toast-msg">${message}</span>`;
     toast.appendChild(el);
     setTimeout(() => el.remove(), 4500);
   }
   
   /* ── Scroll animations ───────────────────────── */
   function initScrollAnimations() {
     const observer = new IntersectionObserver(
       (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
       { threshold: 0.08 }
     );
     document.querySelectorAll('.fade-up').forEach(el => {
       // Hero elements are always visible - skip observer
       if (el.closest('#hero')) {
         el.classList.add('visible');
         return;
       }
       observer.observe(el);
     });
   }
   
   /* ── Sticky nav ──────────────────────────────── */
   function initNav() {
     const navbar = document.getElementById('navbar');
     window.addEventListener('scroll', () => {
       navbar.classList.toggle('scrolled', window.scrollY > 40);
     });
   
     // Mobile hamburger
     const ham  = document.getElementById('hamburger');
     const menu = document.getElementById('mobile-menu');
     if (ham && menu) {
       ham.addEventListener('click', () => {
         menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
       });
     }
   
     // Active nav link on scroll
     const sections = document.querySelectorAll('section[id]');
     window.addEventListener('scroll', () => {
       let cur = '';
       sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
       document.querySelectorAll('.nav-links a').forEach(a => {
         a.classList.toggle('active', a.getAttribute('href') === `#${cur}`);
       });
     });
   }
   
   /* ── Render: Stats ───────────────────────────── */
   async function loadStats() {
     const container = document.getElementById('stats-grid');
     if (!container) return;
   
     const res = await apiGet('/stats');
     if (!res?.data) return;
   
     container.innerHTML = res.data.map(s => `
       <div class="stat-card fade-up">
         <div class="num">${s.value}${s.suffix}</div>
         <div class="lbl">${s.icon} ${s.label}</div>
       </div>`).join('');
   
     initScrollAnimations();
   }
   
   /* ── Render: Testimonials ────────────────────── */
   async function loadTestimonials() {
     const container = document.getElementById('testimonials-grid');
     if (!container) return;
   
     const res = await apiGet('/testimonials');
     if (!res?.data) return;
   
     const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
   
     container.innerHTML = res.data.map(t => `
       <div class="card testi-card fade-up">
         <div class="stars">${stars(t.rating)}</div>
         <div class="quote-mark">"</div>
         <p class="quote">${t.quote}</p>
         <div class="testi-avatar">
           <div class="avatar-fallback">${t.name.split(' ').map(w => w[0]).join('').slice(0,2)}</div>
           <div>
             <h5>${t.name}</h5>
             <span>${t.role}${t.organization ? ', ' + t.organization : ''}</span>
           </div>
         </div>
       </div>`).join('');
   
     initScrollAnimations();
   }
   
   /* ── Render: Team ────────────────────────────── */
   async function loadTeam() {
     const container = document.getElementById('team-grid');
     if (!container) return;
   
     const res = await apiGet('/team');
     if (!res?.data) return;
   
     container.innerHTML = res.data.map(m => `
       <div class="team-card fade-up">
         <div class="img-wrap">
           <img src="${m.image}" alt="${m.name}" onerror="this.src='/images/team/default.jpg'"/>
         </div>
         <div class="team-info">
           <h4>${m.name}</h4>
           <div class="role">${m.role}</div>
           <p class="bio">${m.bio || ''}</p>
           <div class="team-socials">
             ${m.linkedin ? `<a href="${m.linkedin}" target="_blank" rel="noopener">in</a>` : ''}
             ${m.twitter  ? `<a href="${m.twitter}"  target="_blank" rel="noopener">𝕏</a>` : ''}
           </div>
         </div>
       </div>`).join('');
   
     initScrollAnimations();
   }
   
   /* ── Render: Clusters ────────────────────────── */
   async function loadClusters() {
     const container = document.getElementById('cluster-grid');
     if (!container) return;
   
     const res = await apiGet('/cluster');
     if (!res?.data) return;
   
     container.innerHTML = res.data.map(c => {
       const imgPath = c.image || '';
       return `
       <div class="card cluster-card fade-up">
         <div class="cluster-img-wrap">
           <img
             src="${imgPath}"
             alt="${c.regionName}"
             style="width:100%;height:220px;object-fit:cover;display:block;background:#111;"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
           />
           <div style="display:none;width:100%;height:220px;background:linear-gradient(135deg,#1a1a1a,#0d0d0d);align-items:center;justify-content:center;flex-direction:column;text-align:center;">
             <div style="font-size:40px;margin-bottom:10px;">🗺️</div>
             <div style="font-size:16px;font-weight:700;color:#fff;">${c.regionName}</div>
             <div style="font-size:12px;color:#6B7280;margin-top:4px;">${c.state}</div>
           </div>
         </div>
         <div class="cluster-overlay">
           <h3 style="font-size:18px;margin-bottom:4px;">${c.regionName}, ${c.state}</h3>
           <p style="font-size:13px;color:#9CA3AF;margin-bottom:10px;">${c.description || ''}</p>
           <div class="cluster-badges">
             <span class="cluster-badge"><span class="status-dot"></span>${c.status}</span>
             <span class="cluster-badge">🏫 ${c.institutions} Institutions</span>
             <span class="cluster-badge">🎓 ${c.students.toLocaleString()} Students</span>
             <span class="cluster-badge">💡 ${c.projects} Projects</span>
           </div>
         </div>
       </div>`;
     }).join('');
   
     initScrollAnimations();
   }
   
   /* ── Contact form submission ─────────────────── */
   function initContactForm() {
     const form = document.getElementById('contact-form');
     if (!form) return;
   
     form.addEventListener('submit', async (e) => {
       e.preventDefault();
       const btn  = form.querySelector('button[type="submit"]');
       const orig = btn.innerHTML;
       btn.innerHTML = '<span class="spinner"></span> Sending…';
       btn.disabled  = true;
   
       const data = {
         name:         form.name.value,
         organization: form.organization?.value,
         type:         form.type?.value,
         email:        form.email.value,
         phone:        form.phone?.value,
         message:      form.message.value,
       };
   
       const res = await apiPost('/contact', data);
   
       btn.innerHTML = orig;
       btn.disabled  = false;
   
       if (res?.success) {
         showToast(res.message || 'Message sent!', 'success');
         form.reset();
       } else {
         showToast(res?.message || 'Something went wrong. Please try again.', 'error');
       }
     });
   }
   
   /* ── Newsletter form ─────────────────────────── */
   function initNewsletter() {
     const form = document.getElementById('newsletter-form');
     if (!form) return;
   
     form.addEventListener('submit', async (e) => {
       e.preventDefault();
       const email = form.querySelector('input[type="email"]').value;
       const res   = await apiPost('/newsletter/subscribe', { email });
       if (res?.success) {
         showToast(res.message || 'Subscribed!', 'success');
         form.reset();
       } else {
         showToast(res?.message || 'Error. Try again.', 'error');
       }
     });
   }
   
   /* ── Hero network SVG animation ──────────────── */
   function buildNetworkSVG() {
     const wrap = document.getElementById('hero-network');
     if (!wrap) return;
   
     const nodes = [
       [400,200], [200,100], [600,100], [140,270], [660,270],
       [300,320], [500,320], [90,165],  [710,165],  [360,65], [440,65],
     ];
     const lines = [
       [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],
       [1,7],[2,8],[1,9],[2,10],[3,5],[4,6],
     ];
   
     const svg = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" style="position:absolute;inset:0;width:100%;height:100%;opacity:.25">
       ${lines.map(([a,b]) =>
         `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}"
                stroke="#f97316" stroke-width="1.2" opacity=".5"/>`
       ).join('')}
       ${nodes.map(([x,y], i) =>
         `<circle cx="${x}" cy="${y}" r="${i===0?9:5}" fill="#f97316" opacity="${i===0?1:.6}"
                  style="animation:pulse ${2+i*.3}s ease infinite"/>`
       ).join('')}
     </svg>`;
   
     wrap.innerHTML = svg;
   }
   
   /* ── Animate bar chart ───────────────────────── */
   function initBarChart() {
     const bars = document.querySelectorAll('.bar');
     const heights = [40,60,45,80,55,100,70,90,65,75,50,85];
     bars.forEach((b, i) => {
       b.style.height = (heights[i % heights.length]) + '%';
     });
   }
   
   /* ── Counter animation ───────────────────────── */
   function animateCounter(el, target, suffix = '') {
     const num = parseInt(target.replace(/[^0-9]/g, ''));
     if (!num) { el.textContent = target + suffix; return; }
     let start = 0;
     const dur  = 1800;
     const step = Math.ceil(num / (dur / 16));
     const tick = () => {
       start = Math.min(start + step, num);
       el.textContent = (num >= 1000 ? start.toLocaleString() : start) + suffix;
       if (start < num) requestAnimationFrame(tick);
     };
     tick();
   }
   
   /* ══════════════════════════════════════════════
      Page: Admin Panel (admin.html)
      ══════════════════════════════════════════════ */
   const Admin = {
     token: localStorage.getItem('iu_token'),
   
     init() {
       const loginPage = document.getElementById('admin-login');
       const dashboard = document.getElementById('admin-dashboard');
       if (!loginPage || !dashboard) return;
   
       if (this.token) {
         this.showDashboard();
       } else {
         loginPage.style.display = 'flex';
         dashboard.style.display = 'none';
       }
   
       this.bindLoginForm();
       this.bindLogout();
       this.bindTabs();
     },
   
     bindLoginForm() {
       const form = document.getElementById('login-form');
       if (!form) return;
       form.addEventListener('submit', async (e) => {
         e.preventDefault();
         const res = await apiPost('/auth/login', {
           email:    form.email.value,
           password: form.password.value,
         });
         if (res?.success) {
           this.token = res.token;
           localStorage.setItem('iu_token', res.token);
           localStorage.setItem('iu_user', JSON.stringify(res.user));
           this.showDashboard();
         } else {
           document.getElementById('login-error').textContent = res?.message || 'Invalid credentials';
         }
       });
     },
   
     showDashboard() {
       document.getElementById('admin-login').style.display    = 'none';
       document.getElementById('admin-dashboard').style.display = 'block';
       const user = JSON.parse(localStorage.getItem('iu_user') || '{}');
       const nameEl = document.getElementById('admin-name');
       if (nameEl) nameEl.textContent = user.name || 'Admin';
       this.loadContacts();
     },
   
     bindLogout() {
       const btn = document.getElementById('logout-btn');
       if (!btn) return;
       btn.addEventListener('click', () => {
         localStorage.removeItem('iu_token');
         localStorage.removeItem('iu_user');
         location.reload();
       });
     },
   
     bindTabs() {
       document.querySelectorAll('.admin-tab').forEach(tab => {
         tab.addEventListener('click', () => {
           document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
           document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
           tab.classList.add('active');
           const panel = document.getElementById(`tab-${tab.dataset.tab}`);
           if (panel) panel.style.display = 'block';
           // lazy load
           if (tab.dataset.tab === 'contacts')     this.loadContacts();
           if (tab.dataset.tab === 'clusters')     this.loadAdminClusters();
           if (tab.dataset.tab === 'testimonials') this.loadAdminTestimonials();
           if (tab.dataset.tab === 'team')         this.loadAdminTeam();
           if (tab.dataset.tab === 'newsletter')   this.loadSubscribers();
         });
       });
     },
   
     async authGet(endpoint) {
       const res = await fetch(`${API}${endpoint}`, {
         headers: { 'Authorization': `Bearer ${this.token}` }
       });
       return res.json();
     },
   
     async authDelete(endpoint) {
       const res = await fetch(`${API}${endpoint}`, {
         method: 'DELETE',
         headers: { 'Authorization': `Bearer ${this.token}` }
       });
       return res.json();
     },
   
     async loadContacts() {
       const el = document.getElementById('contacts-list');
       if (!el) return;
       const res = await this.authGet('/contact?limit=50');
       if (!res?.data) { el.innerHTML = '<p style="color:#6B7280;padding:20px;">No messages yet.</p>'; return; }
   
       el.innerHTML = `
         <table style="width:100%;border-collapse:collapse;font-size:13px;">
           <thead>
             <tr style="border-bottom:1px solid rgba(255,255,255,.08);color:#6B7280;text-align:left;">
               <th style="padding:12px 16px;">Name</th>
               <th>Email</th>
               <th>Type</th>
               <th>Status</th>
               <th>Date</th>
               <th>Action</th>
             </tr>
           </thead>
           <tbody>
             ${res.data.map(c => `
               <tr style="border-bottom:1px solid rgba(255,255,255,.04);vertical-align:top;">
                 <td style="padding:14px 16px;color:#fff;font-weight:600;">${c.name}<br><span style="color:#6B7280;font-weight:400;font-size:12px;">${c.organization || ''}</span></td>
                 <td style="padding:14px 8px;color:#9CA3AF;">${c.email}</td>
                 <td style="padding:14px 8px;"><span style="background:rgba(249,115,22,.1);border:1px solid rgba(249,115,22,.3);color:#FB923C;border-radius:999px;padding:2px 10px;font-size:11px;">${c.type}</span></td>
                 <td style="padding:14px 8px;"><span style="color:${c.status==='new'?'#22C55E':c.status==='read'?'#F97316':'#6B7280'};font-size:12px;font-weight:600;">● ${c.status}</span></td>
                 <td style="padding:14px 8px;color:#6B7280;">${new Date(c.createdAt).toLocaleDateString()}</td>
                 <td style="padding:14px 8px;">
                   <button onclick="Admin.deleteContact('${c._id}',this)" style="background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);color:#EF4444;border-radius:8px;padding:4px 12px;cursor:pointer;font-size:12px;">Delete</button>
                 </td>
               </tr>
               <tr><td colspan="6" style="padding:0 16px 14px;color:#9CA3AF;font-size:13px;line-height:1.5;">${c.message}</td></tr>
             `).join('')}
           </tbody>
         </table>
         <p style="color:#6B7280;font-size:13px;padding:16px;">Total: ${res.total} messages</p>`;
     },
   
     async deleteContact(id, btn) {
       if (!confirm('Delete this message?')) return;
       btn.textContent = '…';
       const res = await this.authDelete(`/contact/${id}`);
       if (res?.success) { showToast('Deleted', 'success'); this.loadContacts(); }
       else showToast('Error', 'error');
     },
   
     async loadAdminClusters() {
       const el = document.getElementById('clusters-list');
       if (!el) return;
       const res = await apiGet('/cluster');
       if (!res?.data) return;
       el.innerHTML = res.data.map(c => `
         <div style="background:#111;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:12px;">
           <div>
             <h4 style="font-size:16px;">${c.regionName}, ${c.state}</h4>
             <p style="color:#6B7280;font-size:13px;margin-top:4px;">${c.institutions} institutions · ${c.students.toLocaleString()} students · ${c.projects} projects</p>
           </div>
           <span style="background:rgba(34,197,94,.1);border:1px solid rgba(34,197,94,.3);color:#22C55E;border-radius:999px;padding:4px 14px;font-size:12px;font-weight:600;">● ${c.status}</span>
         </div>`).join('');
     },
   
     async loadAdminTestimonials() {
       const el = document.getElementById('testimonials-list');
       if (!el) return;
       const res = await apiGet('/testimonials');
       if (!res?.data) return;
       el.innerHTML = res.data.map(t => `
         <div style="background:#111;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;">
           <div>
             <h4 style="font-size:15px;">${t.name} <span style="color:#F97316;font-size:13px;font-weight:400;">${t.role}</span></h4>
             <p style="color:#9CA3AF;font-size:13px;margin-top:8px;line-height:1.6;">"${t.quote}"</p>
           </div>
           <button onclick="Admin.deleteTestimonial('${t._id}',this)" style="background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);color:#EF4444;border-radius:8px;padding:6px 14px;cursor:pointer;font-size:12px;white-space:nowrap;">Delete</button>
         </div>`).join('');
     },
   
     async deleteTestimonial(id, btn) {
       if (!confirm('Delete this testimonial?')) return;
       btn.textContent = '…';
       const res = await this.authDelete(`/testimonials/${id}`);
       if (res?.success) { showToast('Deleted', 'success'); this.loadAdminTestimonials(); }
       else showToast('Error', 'error');
     },
   
     async loadAdminTeam() {
       const el = document.getElementById('team-list');
       if (!el) return;
       const res = await apiGet('/team');
       if (!res?.data) return;
       el.innerHTML = res.data.map(m => `
         <div style="background:#111;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;margin-bottom:12px;display:flex;align-items:center;gap:20px;">
           <img src="${m.image}" style="width:50px;height:50px;border-radius:12px;object-fit:cover;" onerror="this.src='/images/team/default.jpg'"/>
           <div style="flex:1;">
             <h4 style="font-size:15px;">${m.name}</h4>
             <p style="color:#F97316;font-size:13px;">${m.role}</p>
           </div>
           <button onclick="Admin.deleteTeam('${m._id}',this)" style="background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);color:#EF4444;border-radius:8px;padding:6px 14px;cursor:pointer;font-size:12px;">Delete</button>
         </div>`).join('');
     },
   
     async deleteTeam(id, btn) {
       if (!confirm('Delete team member?')) return;
       btn.textContent = '…';
       const res = await this.authDelete(`/team/${id}`);
       if (res?.success) { showToast('Deleted', 'success'); this.loadAdminTeam(); }
       else showToast('Error', 'error');
     },
   
     async loadSubscribers() {
       const el = document.getElementById('subscribers-list');
       if (!el) return;
       const res = await this.authGet('/newsletter');
       if (!res?.data) return;
       el.innerHTML = `
         <p style="color:#6B7280;font-size:13px;margin-bottom:16px;">Total subscribers: <strong style="color:#fff;">${res.total}</strong></p>
         ${res.data.map(s => `
           <div style="background:#111;border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:14px 20px;margin-bottom:8px;display:flex;justify-content:space-between;">
             <span style="color:#9CA3AF;font-size:13px;">${s.email}</span>
             <span style="color:#374151;font-size:12px;">${new Date(s.createdAt).toLocaleDateString()}</span>
           </div>`).join('')}`;
     },
   };
   
   /* ══════════════════════════════════════════════
      INIT
      ══════════════════════════════════════════════ */
   document.addEventListener('DOMContentLoaded', () => {
     initNav();
     initScrollAnimations();
     loadStats();
     loadTestimonials();
     loadTeam();
     loadClusters();
     initContactForm();
     initNewsletter();
     buildNetworkSVG();
     initBarChart();
     Admin.init();
   
     // Counter animations for stat cards
     const observer = new IntersectionObserver((entries) => {
       entries.forEach(e => {
         if (e.isIntersecting) {
           const num = e.target.querySelector('.num');
           if (num && !num.dataset.animated) {
             num.dataset.animated = '1';
             const raw = num.textContent;
             const suffix = raw.replace(/[0-9,]/g, '');
             animateCounter(num, raw, '');
           }
         }
       });
     }, { threshold: 0.5 });
     document.querySelectorAll('.stat-card').forEach(el => observer.observe(el));
   });