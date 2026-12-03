const LandingModule = {
    render() {
        const db = Store.getData();
        const user = Store.getCurrentUser();

        const modulesList = [
            { icon: 'fa-bullseye', title: 'AQUA CHALLENGE', desc: 'Desafíos ambientales verificables con seguimiento de progreso y evidencias en campo.', color: '#00CFFF' },
            { icon: 'fa-shield-halved', title: 'AQUA LEAGUE', desc: 'Competencia interuniversitaria y comunitaria por temporadas con clasificación en vivo.', color: '#00E5C0' },
            { icon: 'fa-gift', title: 'AQUA REWARDS', desc: 'Canjea tus puntos XP por termos inteligentes, kits zero-waste y certificados verificados.', color: '#39E58C' },
            { icon: 'fa-users', title: 'AQUA COMMUNITY', desc: 'Red social ecológica para compartir logros, inspirar a otros y conectar con líderes verdes.', color: '#00CFFF' },
            { icon: 'fa-robot', title: 'AQUA AI', desc: 'Asistente ambiental inteligente para consultas de ahorro hídrico, reciclaje y retos.', color: '#00E5C0' },
            { icon: 'fa-map-location-dot', title: 'MAPA 3D CUSCO', desc: 'Gemelo digital tridimensional del Valle del Cusco y la cuenca del Río Huatanay.', color: '#39E58C' }
        ];

        return `
            <div class="landing-page">
                <!-- Navbar Pública -->
                <header class="landing-nav">
                    <div class="container landing-nav-inner">
                        <div class="brand-logo" onclick="Router.navigate('landing')">
                            <div class="brand-icon"><i class="fa-solid fa-droplet"></i></div>
                            <span>AQUA <span style="color:var(--color-cyan)">LIFE</span></span>
                        </div>

                        <nav class="landing-links">
                            <a href="#proyecto">Ecosistema</a>
                            <a href="#estadisticas">Impacto en Vivo</a>
                            <a href="#modulos">Módulos</a>
                            <a href="#galeria">Acción Real</a>
                        </nav>

                        <div style="display:flex; gap:0.75rem; align-items:center;">
                            ${user ? `
                                <button class="btn btn-primary btn-sm" onclick="Router.navigate('dashboard')">
                                    <i class="fa-solid fa-gauge-high"></i> Ir a mi Panel (${user.name.split(' ')[0]})
                                </button>
                            ` : `
                                <button class="btn btn-neon-outline btn-sm" onclick="Router.navigate('login')">Iniciar Sesión</button>
                                <button class="btn btn-primary btn-sm" onclick="Router.navigate('login')">Unirme Ahora</button>
                            `}
                        </div>
                    </div>
                </header>

                <!-- Hero Section -->
                <section class="hero-section">
                    <div class="container hero-grid">
                        <div class="hero-content">
                            <span class="badge badge-cyan" style="margin-bottom:1.25rem;">
                                <i class="fa-solid fa-sparkles"></i> FUTURE ECO SYSTEM • CUSCO, PERÚ
                            </span>
                            <h1 class="hero-title">
                                EL CAMBIO COMIENZA <span class="text-gradient">CON CADA GOTA.</span>
                            </h1>
                            <p class="hero-subtitle">
                                Unimos inteligencia ambiental, gamificación con <strong>AQUA CHALLENGE</strong> y acción comunitaria para medir, acelerar y recompensar el impacto ecológico real de personas, universidades y ciudades.
                            </p>
                            <div class="hero-actions">
                                <button class="btn btn-primary" style="padding:0.9rem 1.75rem; font-size:1rem;" onclick="Router.navigate('login')">
                                    <i class="fa-solid fa-rocket"></i> Ingresar a la Plataforma
                                </button>
                                <button class="btn btn-neon-outline" style="padding:0.9rem 1.5rem; font-size:1rem;" onclick="LandingModule.quickEnter('u2')">
                                    <i class="fa-solid fa-play"></i> Explorar Ecosistema
                                </button>
                            </div>
                            <div style="margin-top:1.75rem; display:flex; align-items:center; gap:1.5rem; flex-wrap:wrap; font-size:0.85rem; color:var(--text-muted);">
                                <span><i class="fa-solid fa-circle-check" style="color:var(--color-eco-green);"></i> ${db.users.length} Eco-Líderes activos</span>
                                <span><i class="fa-solid fa-circle-check" style="color:var(--color-cyan);"></i> ${db.teams.length} Equipos en Liga</span>
                            </div>
                        </div>

                        <div class="hero-visual">
                            <div class="hero-image-card glass-card">
                                <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800" alt="Ecosistema Digital Agua y Naturaleza">
                                <div class="hero-floating-stat stat-top glass-card">
                                    <i class="fa-solid fa-faucet-drip" style="color:var(--color-cyan); font-size:1.3rem;"></i>
                                    <div>
                                        <div style="font-weight:700; font-family:'Space Grotesk',sans-serif;">${db.stats.waterSavedLiters.toLocaleString()} L</div>
                                        <div style="font-size:0.72rem; color:var(--text-muted);">Agua Conservada</div>
                                    </div>
                                </div>
                                <div class="hero-floating-stat stat-bottom glass-card">
                                    <i class="fa-solid fa-seedling" style="color:var(--color-eco-green); font-size:1.3rem;"></i>
                                    <div>
                                        <div style="font-weight:700; font-family:'Space Grotesk',sans-serif;">+${db.stats.treesPlanted.toLocaleString()} Árboles</div>
                                        <div style="font-size:0.72rem; color:var(--text-muted);">Reforestación Activa</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Estadísticas Ambientales -->
                <section id="estadisticas" class="section-spacer">
                    <div class="container">
                        <div style="text-align:center; margin-bottom:2rem;">
                            <span class="badge badge-green">IMPACTO AMBIENTAL EN TIEMPO REAL</span>
                            <h2 style="font-size:2rem; margin-top:0.5rem;">Resultados Colectivos del Ecosistema</h2>
                        </div>
                        <div class="grid-4">
                            <div class="glass-card card-padding" style="text-align:center;">
                                <i class="fa-solid fa-droplet" style="font-size:2rem; color:var(--color-cyan); margin-bottom:0.75rem;"></i>
                                <div class="stat-number">${db.stats.waterSavedLiters.toLocaleString()} L</div>
                                <div style="color:var(--text-muted); font-size:0.9rem;">Litros de Agua Conservados</div>
                            </div>
                            <div class="glass-card card-padding" style="text-align:center;">
                                <i class="fa-solid fa-recycle" style="font-size:2rem; color:var(--color-turquoise); margin-bottom:0.75rem;"></i>
                                <div class="stat-number">${db.stats.wasteRecycledKg.toLocaleString()} kg</div>
                                <div style="color:var(--text-muted); font-size:0.9rem;">Residuos Recuperados</div>
                            </div>
                            <div class="glass-card card-padding" style="text-align:center;">
                                <i class="fa-solid fa-tree" style="font-size:2rem; color:var(--color-eco-green); margin-bottom:0.75rem;"></i>
                                <div class="stat-number">${db.stats.treesPlanted.toLocaleString()}</div>
                                <div style="color:var(--text-muted); font-size:0.9rem;">Árboles Nativos Plantados</div>
                            </div>
                            <div class="glass-card card-padding" style="text-align:center;">
                                <i class="fa-solid fa-trophy" style="font-size:2rem; color:#FFD166; margin-bottom:0.75rem;"></i>
                                <div class="stat-number">${db.stats.challengesCompleted.toLocaleString()}</div>
                                <div style="color:var(--text-muted); font-size:0.9rem;">Retos Completados</div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Sobre el Proyecto -->
                <section id="proyecto" class="section-spacer">
                    <div class="container grid-2" style="align-items:center;">
                        <div class="glass-card" style="overflow:hidden; border-radius:var(--radius-lg);">
                            <img src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800" alt="Ecosistema Acuático" style="width:100%; height:360px; object-fit:cover; display:block;">
                        </div>
                        <div>
                            <span class="badge badge-cyan">ARQUITECTURA INTEGRADA</span>
                            <h2 style="font-size:2rem; margin:0.75rem 0 1rem;">Dos Motores, Una Sola Misión Ambiental</h2>
                            <p style="color:var(--text-muted); margin-bottom:1.25rem;">
                                <strong>AQUA LIFE</strong> funciona como el centro operativo de sostenibilidad ciudadana, conectando telemetría hídrica, visualización 3D de cuencas y acción comunitaria.
                            </p>
                            <p style="color:var(--text-muted); margin-bottom:1.5rem;">
                                A través de su motor integrado <strong>AQUA CHALLENGE</strong>, cada acción cotidiana —desde reducir el tiempo en la ducha hasta proteger las riberas del Río Huatanay— se convierte en puntos XP, medallas verificadas, ligas universitarias y recompensas sostenibles.
                            </p>
                            <div style="display:flex; gap:1rem; flex-wrap:wrap;">
                                <button class="btn btn-eco" onclick="LandingModule.quickEnter('u2')">Acceso Ciudadano</button>
                                <button class="btn btn-neon-outline" onclick="LandingModule.quickEnter('u1')">Acceso Administrador</button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Presentación de Módulos -->
                <section id="modulos" class="section-spacer">
                    <div class="container">
                        <div style="text-align:center; max-width:680px; margin:0 auto 2.5rem;">
                            <span class="badge badge-cyan">PLATAFORMA INTEGRAL</span>
                            <h2 style="font-size:2rem; margin-top:0.5rem;">Módulos del Ecosistema AQUA LIFE</h2>
                            <p style="color:var(--text-muted);">Herramientas tecnológicas diseñadas para transformar la conciencia ecológica en impacto medible.</p>
                        </div>

                        <div class="grid-3">
                            ${modulesList.map(m => `
                                <div class="glass-card card-padding">
                                    <div style="width:48px; height:48px; border-radius:12px; background:rgba(0,207,255,0.1); display:grid; place-items:center; color:${m.color}; font-size:1.35rem; margin-bottom:1rem;">
                                        <i class="fa-solid ${m.icon}"></i>
                                    </div>
                                    <h3 style="font-size:1.15rem; margin-bottom:0.5rem;">${m.title}</h3>
                                    <p style="color:var(--text-muted); font-size:0.9rem;">${m.desc}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </section>

                <!-- Galería Ambiental -->
                <section id="galeria" class="section-spacer">
                    <div class="container">
                        <div style="text-align:center; margin-bottom:2rem;">
                            <span class="badge badge-green">IMPACTO EN TERRENO</span>
                            <h2 style="font-size:2rem; margin-top:0.5rem;">Comunidades Protegiendo el Agua</h2>
                        </div>
                        <div class="grid-3">
                            <div class="glass-card" style="overflow:hidden;">
                                <img src="https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=600" alt="Protección de Ríos" style="width:100%; height:210px; object-fit:cover;">
                                <div style="padding:1.1rem;">
                                    <h4>Monitoreo de Cuencas</h4>
                                    <p style="font-size:0.85rem; color:var(--text-muted);">Vigilancia ciudadana de ríos, manantiales y humedales urbanos.</p>
                                </div>
                            </div>
                            <div class="glass-card" style="overflow:hidden;">
                                <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600" alt="Reforestación" style="width:100%; height:210px; object-fit:cover;">
                                <div style="padding:1.1rem;">
                                    <h4>Reforestación Hídrica</h4>
                                    <p style="font-size:0.85rem; color:var(--text-muted);">Siembra de especies nativas que recargan los acuíferos altoandinos.</p>
                                </div>
                            </div>
                            <div class="glass-card" style="overflow:hidden;">
                                <img src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600" alt="Economía Circular" style="width:100%; height:210px; object-fit:cover;">
                                <div style="padding:1.1rem;">
                                    <h4>Economía Circular</h4>
                                    <p style="font-size:0.85rem; color:var(--text-muted);">Clasificación y transformación de plásticos en ecoladrillos.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Footer -->
                <footer class="landing-footer">
                    <div class="container" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1.5rem;">
                        <div>
                            <div class="brand-logo" style="margin-bottom:0.4rem;">
                                <div class="brand-icon"><i class="fa-solid fa-droplet"></i></div>
                                <span>AQUA <span style="color:var(--color-cyan)">LIFE</span></span>
                            </div>
                            <p style="font-size:0.85rem; color:var(--text-muted);">Future Eco System • Plataforma Inteligente de Sostenibilidad Hídrica.</p>
                        </div>
                        <div style="display:flex; gap:1rem; flex-wrap:wrap;">
                            <button class="btn btn-neon-outline btn-sm" onclick="Router.navigate('login')">Acceso / Registro</button>
                            <button class="btn btn-danger btn-sm" onclick="App.lockSystem()"><i class="fa-solid fa-lock"></i> Bloquear Acceso</button>
                        </div>
                    </div>
                </footer>
            </div>
        `;
    },

    quickEnter(userId) {
        Store.setSession(userId);
        const user = Store.getCurrentUser();
        UI.toast(`Sesión iniciada como ${user.name}`, 'success');
        Router.navigate(user.role === 'admin' ? 'admin' : 'dashboard');
    }
};