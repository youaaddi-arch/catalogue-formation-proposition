// Shared sidebar renderer — included in every CRM page
function renderSidebar(activePage) {
  const nav = [
    { section: 'Vue d\'ensemble' },
    { id:'index',         icon:'📊', label:'Dashboard',            badge:null,   href:'index.html'         },
    { id:'reporting',     icon:'📈', label:'Reporting & KPIs',     badge:null,   href:'reporting.html'      },

    { section: 'Candidats' },
    { id:'candidats',     icon:'👤', label:'Pipeline Candidats',   badge:'247',  href:'candidats.html'      },
    { id:'matching',      icon:'🤖', label:'Matching IA',          badge:'12',   href:'matching.html'       },
    { id:'documents',     icon:'📋', label:'Gestion Documents',    badge:'23',   badgeCls:'red', href:'documents.html' },

    { section: 'Entreprises' },
    { id:'entreprises',   icon:'🏢', label:'Pipeline Entreprises', badge:'142',  href:'entreprises.html'    },

    { section: 'Formation' },
    { id:'formations',    icon:'🎓', label:'Catalogue Formations', badge:null,   href:'formations.html'     },
    { id:'planning',      icon:'📅', label:'Planning & RH',        badge:null,   href:'planning.html'       },

    { section: 'Communication' },
    { id:'communication', icon:'📨', label:'Communication',        badge:null,   href:'communication.html'  },
    { id:'evenements',    icon:'🎪', label:'Événements & Job Dating',badge:'3',  href:'evenements.html'     },

    { section: 'Gestion' },
    { id:'facturation',   icon:'💶', label:'Facturation',          badge:'3',    badgeCls:'red', href:'facturation.html' },
    { id:'veille',        icon:'🔔', label:'Veille Réglementaire', badge:'2',    badgeCls:'red', href:'veille.html'      },
  ];

  let html = `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <h2>CRM Groupe<br>CFA & Formations</h2>
      <p>Plateforme multi-entités V2.0</p>
    </div>
    <div class="sidebar-entity">
      <select onchange="void(0)" title="Filtrer par entité">
        <option value="all">🏛 Toutes les entités</option>
        ${ENTITIES.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}
      </select>
    </div>
    <nav class="sidebar-nav">`;

  for (const item of nav) {
    if (item.section) {
      html += `<div class="nav-section"><div class="nav-section-title">${item.section}</div>`;
    } else {
      const isActive = item.id === activePage ? ' active' : '';
      const badge = item.badge
        ? `<span class="nav-badge${item.badgeCls ? ' ' + item.badgeCls : ''}">${item.badge}</span>`
        : '';
      html += `
      <a href="${item.href}" class="nav-item${isActive}">
        <span class="ni">${item.icon}</span>
        <span>${item.label}</span>
        ${badge}
      </a></div>`;
    }
  }

  html += `
    </nav>
    <div style="padding:14px 16px;border-top:1px solid rgba(255,255,255,0.08);">
      <div style="display:flex;align-items:center;gap:10px;">
        <div class="avatar" style="width:30px;height:30px;font-size:11px;">DG</div>
        <div>
          <div style="font-size:12px;font-weight:600;color:white;">Direction Générale</div>
          <div style="font-size:10.5px;color:rgba(255,255,255,0.4);">Administrateur</div>
        </div>
      </div>
    </div>
  </aside>`;

  document.getElementById('sidebar-mount').innerHTML = html;
}
