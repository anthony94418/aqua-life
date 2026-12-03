const Planet3DModule = {
    animationId: null,
    isRotating: false,
    cityGroup: null,
    waterFlowParticles: [],
    selectedSectorId: 'sec-centro',

    cuscoCitySectors: [
        {
            id: 'sec-centro',
            name: 'Cusco Centro Histórico & Saphy',
            river: 'Naciente Río Saphy y Canalización Tullumayo',
            coords: { x: -1.4, z: -0.9 },
            waterSaved: '42,300 L',
            volunteers: 38,
            status: 'Embovedado y Captación Alta',
            detail: 'Punto de unión subterránea de los ríos Saphy y Tullumayo bajo la Av. El Sol.'
        },
        {
            id: 'sec-santiago',
            name: 'Distrito de Santiago',
            river: 'Subcuenca Río Chunchulmayo',
            coords: { x: -1.6, z: 0.4 },
            waterSaved: '31,900 L',
            volunteers: 29,
            status: 'Brigada de Limpieza Activa',
            detail: 'Afluente occidental que desciende hacia el encuentro con el Río Huatanay.'
        },
        {
            id: 'sec-wanchaq',
            name: 'Distrito de Wanchaq',
            river: 'Eje Central Río Huatanay (Tramo Urbano)',
            coords: { x: -0.3, z: -0.1 },
            waterSaved: '48,600 L',
            volunteers: 44,
            status: 'Monitoreo de Calidad Hídrica',
            detail: 'Corredor urbano principal donde convergen las redes pluviales de la ciudad.'
        },
        {
            id: 'sec-sansebastian',
            name: 'Distrito de San Sebastián',
            river: 'Río Cachimayo & Valle Sur-Medio',
            coords: { x: 0.9, z: 0.3 },
            waterSaved: '36,400 L',
            volunteers: 33,
            status: 'Reforestación de Riberas',
            detail: 'Zona de descarga del río Cachimayo desde las alturas de Sacsayhuamán-Pumamarca.'
        },
        {
            id: 'sec-sanjeronimo',
            name: 'Distrito de San Jerónimo',
            river: 'Cauce Medio-Bajo Río Huatanay',
            coords: { x: 2.1, z: 0.8 },
            waterSaved: '29,500 L',
            volunteers: 27,
            status: 'Planta de Tratamiento y Biofiltros',
            detail: 'Sector clave de recuperación ecológica del valle antes de salir hacia Saylla.'
        },
        {
            id: 'sec-saylla',
            name: 'Distrito de Saylla',
            river: 'Salida del Valle del Huatanay',
            coords: { x: 3.1, z: 1.3 },
            waterSaved: '18,200 L',
            volunteers: 19,
            status: 'Control de Vertidos Activo',
            detail: 'Corredor sur de la ciudad rumbo al encuentro con el río Vilcanota.'
        },
        {
            id: 'sec-poroy',
            name: 'Distrito de Poroy (Cabecera Noroeste)',
            river: 'Microcuenca Alta Chinchero - Poroy',
            coords: { x: -2.8, z: -1.4 },
            waterSaved: '22,100 L',
            volunteers: 21,
            status: 'Cosecha de Agua de Lluvia',
            detail: 'Zona alta de recarga hídrica al noroeste de la ciudad del Cusco.'
        },
        {
            id: 'sec-ccorca',
            name: 'Distrito de Ccorca (Suroeste)',
            river: 'Quebrada Ccorca & Manantes',
            coords: { x: -2.6, z: 1.5 },
            waterSaved: '15,400 L',
            volunteers: 16,
            status: 'Protección de Manantiales',
            detail: 'Reserva natural de ojos de agua y bosques nativos de queñua.'
        }
    ],

    render() {
        const db = Store.getData();
        const activeSector = this.cuscoCitySectors.find(s => s.id === this.selectedSectorId) || this.cuscoCitySectors[0];

        return `
            <div style="margin-bottom:1.25rem; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem;">
                <div>
                    <span class="badge badge-cyan"><i class="fa-solid fa-map"></i> GEMELO DIGITAL HÍDRICO • CIUDAD DEL CUSCO</span>
                    <h1 style="font-size:1.7rem; margin-top:0.35rem;">MAPA 3D: CIUDAD DEL CUSCO & RÍO HUATANAY</h1>
                    <p style="color:var(--text-muted); font-size:0.9rem;">
                        Modelo topográfico interactivo del Valle del Cusco mostrando sus <strong>8 distritos</strong> y el recorrido por donde pasan los ríos <strong>Huatanay, Saphy, Tullumayo, Chunchulmayo y Cachimayo</strong>.
                    </p>
                </div>

                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                    <button class="btn btn-neon-outline btn-sm" onclick="Planet3DModule.resetCameraView()">
                        <i class="fa-solid fa-compass"></i> Vista Panorámica Valle
                    </button>
                    <button class="btn btn-neon-outline btn-sm" id="btn-toggle-spin" onclick="Planet3DModule.toggleSpin()">
                        <i class="fa-solid fa-play"></i> Rotar Maqueta
                    </button>
                    <button class="btn btn-eco btn-sm" onclick="Planet3DModule.boostPulse()">
                        <i class="fa-solid fa-water"></i> Monitoreo de Caudal
                    </button>
                </div>
            </div>

            <div class="grid-2" style="grid-template-columns: 1.45fr 0.85fr; align-items:stretch;">
                <div class="glass-card" style="position:relative; min-height:500px; overflow:hidden; border:var(--border-glass-bright); display:flex; flex-direction:column;">
                    <div id="threejs-planet-container" style="width:100%; height:500px; cursor:grab;"></div>
                    
                    <div style="position:absolute; top:1rem; left:1rem; right:1rem; display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; pointer-events:none;">
                        <div style="background:rgba(6,17,31,0.88); padding:0.45rem 0.8rem; border-radius:var(--radius-sm); border:var(--border-glass); font-size:0.75rem; display:flex; gap:0.85rem; flex-wrap:wrap;">
                            <span><strong style="color:#00CFFF;">━━</strong> Río Huatanay (Eje Principal)</span>
                            <span><strong style="color:#00E5C0;">━━</strong> Afluentes (Saphy, Tullumayo, Cachimayo)</span>
                        </div>
                        <span class="badge badge-cyan" style="background:rgba(6,17,31,0.88);">
                            ARRASTRA PARA GIRAR • RUEDA PARA ZOOM
                        </span>
                    </div>

                    <div style="position:absolute; bottom:1rem; left:1rem; right:1rem; background:rgba(6,17,31,0.92); backdrop-filter:blur(12px); padding:1rem 1.2rem; border-radius:var(--radius-md); border:var(--border-glass-bright);">
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.3rem;">
                            <strong style="color:var(--color-cyan); font-size:1rem;">
                                <i class="fa-solid fa-location-dot" style="color:#FFD166;"></i> ${activeSector.name}
                            </strong>
                            <span class="badge badge-green">${activeSector.status}</span>
                        </div>
                        <div style="font-size:0.83rem; color:var(--color-turquoise); font-weight:600; margin-bottom:0.25rem;">
                            <i class="fa-solid fa-water"></i> Cauce: ${activeSector.river}
                        </div>
                        <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.5rem;">${activeSector.detail}</p>
                        <div style="display:flex; gap:1.5rem; font-size:0.82rem;">
                            <span>💧 Agua conservada: <strong style="color:var(--color-cyan);">${activeSector.waterSaved}</strong></span>
                            <span>👥 Brigadistas: <strong style="color:var(--color-eco-green);">${activeSector.volunteers} activos</strong></span>
                        </div>
                    </div>
                </div>

                <div style="display:flex; flex-direction:column; gap:1rem;">
                    <div class="glass-card card-padding">
                        <h3 style="font-size:1.05rem; margin-bottom:0.65rem;">
                            <i class="fa-solid fa-city" style="color:var(--color-cyan);"></i> Distritos de la Ciudad del Cusco
                        </h3>
                        <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.75rem;">
                            Haz clic en cada distrito para ubicarlo en el mapa 3D y ver qué río lo atraviesa:
                        </p>
                        <div style="max-height:275px; overflow-y:auto; display:flex; flex-direction:column; gap:0.45rem;">
                            ${this.cuscoCitySectors.map(sec => {
                                const isSelected = sec.id === this.selectedSectorId;
                                return `
                                    <button onclick="Planet3DModule.selectSector('${sec.id}')" 
                                            style="text-align:left; padding:0.65rem 0.85rem; border-radius:var(--radius-sm); cursor:pointer; transition:var(--transition); border:1px solid ${isSelected ? 'var(--color-cyan)' : 'rgba(255,255,255,0.08)'}; background:${isSelected ? 'rgba(0,207,255,0.16)' : 'rgba(6,17,31,0.6)'}; color:var(--text-main);">
                                        <div style="display:flex; justify-content:space-between; align-items:center;">
                                            <strong style="font-size:0.85rem;">${sec.name}</strong>
                                            <span style="font-size:0.75rem; color:var(--color-eco-green); font-weight:700;">${sec.waterSaved}</span>
                                        </div>
                                        <div style="font-size:0.73rem; color:var(--text-muted);">${sec.river}</div>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>

                    <div class="glass-card card-padding" style="flex:1;">
                        <h3 style="font-size:1.02rem; margin-bottom:0.65rem;">
                            <i class="fa-solid fa-route" style="color:var(--color-turquoise);"></i> Red Hídrica Urbana del Cusco
                        </h3>
                        <div style="font-size:0.82rem; color:var(--text-muted); line-height:1.5; margin-bottom:0.75rem;">
                            El <strong>Río Huatanay</strong> atraviesa toda la ciudad de Cusco de noroeste a sureste (38 km), recibiendo las aguas de Saphy, Tullumayo, Chunchulmayo y Cachimayo.
                        </div>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.65rem;">
                            <div style="padding:0.65rem; background:rgba(6,17,31,0.65); border-radius:var(--radius-sm); border-left:3px solid var(--color-cyan);">
                                <div style="font-size:0.7rem; color:var(--text-muted);">Ahorro Ciudad</div>
                                <div style="font-size:1.1rem; font-weight:700; color:var(--color-cyan);">${db.stats.waterSavedLiters.toLocaleString()} L</div>
                            </div>
                            <div style="padding:0.65rem; background:rgba(6,17,31,0.65); border-radius:var(--radius-sm); border-left:3px solid var(--color-eco-green);">
                                <div style="font-size:0.7rem; color:var(--text-muted);">Riberas Arborizadas</div>
                                <div style="font-size:1.1rem; font-weight:700; color:var(--color-eco-green);">${db.stats.treesPlanted.toLocaleString()} Árb.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    initScene() {
        const container = document.getElementById('threejs-planet-container');
        if (!container || typeof THREE === 'undefined') return;

        if (this.animationId) cancelAnimationFrame(this.animationId);
        container.innerHTML = '';
        this.waterFlowParticles = [];

        const width = container.clientWidth || 620;
        const height = container.clientHeight || 500;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 5.2, 6.2);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        scene.add(new THREE.AmbientLight(0x00cfff, 0.85));
        const dirLight = new THREE.DirectionalLight(0x00e5c0, 1.4);
        dirLight.position.set(5, 8, 5);
        scene.add(dirLight);

        this.cityGroup = new THREE.Group();
        scene.add(this.cityGroup);

        const terrainGeo = new THREE.PlaneGeometry(8.5, 5.6, 48, 32);
        terrainGeo.rotateX(-Math.PI / 2);

        const posAttr = terrainGeo.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
            const x = posAttr.getX(i);
            const z = posAttr.getZ(i);
            const valleyCenterZ = 0.42 * x;
            const distFromRiver = Math.abs(z - valleyCenterZ);
            let elevation = Math.max(0, (distFromRiver - 0.55) * 0.65);
            elevation += Math.sin(x * 1.6) * Math.cos(z * 1.8) * 0.14 * Math.min(1, distFromRiver);
            posAttr.setY(i, Math.max(-0.05, elevation));
        }
        terrainGeo.computeVertexNormals();

        const terrainMat = new THREE.MeshPhongMaterial({
            color: 0x081c34,
            emissive: 0x041020,
            wireframe: false,
            flatShading: true
        });
        this.cityGroup.add(new THREE.Mesh(terrainGeo, terrainMat));

        const wireMat = new THREE.MeshBasicMaterial({
            color: 0x00cfff,
            wireframe: true,
            transparent: true,
            opacity: 0.18
        });
        this.cityGroup.add(new THREE.Mesh(terrainGeo, wireMat));

        const huatanayCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-1.4, 0.04, -0.9),
            new THREE.Vector3(-0.3, 0.03, -0.1),
            new THREE.Vector3(0.9, 0.03, 0.3),
            new THREE.Vector3(2.1, 0.02, 0.8),
            new THREE.Vector3(3.6, 0.02, 1.55)
        ]);
        const huatanayGeo = new THREE.TubeGeometry(huatanayCurve, 50, 0.065, 8, false);
        const huatanayMat = new THREE.MeshBasicMaterial({ color: 0x00cfff });
        this.cityGroup.add(new THREE.Mesh(huatanayGeo, huatanayMat));

        const tributaries = [
            [new THREE.Vector3(-2.8, 0.45, -1.7), new THREE.Vector3(-2.0, 0.18, -1.25), new THREE.Vector3(-1.4, 0.04, -0.9)],
            [new THREE.Vector3(-1.1, 0.55, -2.1), new THREE.Vector3(-1.25, 0.22, -1.4), new THREE.Vector3(-1.4, 0.04, -0.9)],
            [new THREE.Vector3(-2.6, 0.48, 1.3), new THREE.Vector3(-1.6, 0.15, 0.4), new THREE.Vector3(-0.8, 0.03, -0.35)],
            [new THREE.Vector3(0.7, 0.65, -1.8), new THREE.Vector3(0.85, 0.22, -0.6), new THREE.Vector3(0.9, 0.03, 0.3)]
        ];

        tributaries.forEach(points => {
            const curve = new THREE.CatmullRomCurve3(points);
            const tube = new THREE.Mesh(
                new THREE.TubeGeometry(curve, 30, 0.035, 8, false),
                new THREE.MeshBasicMaterial({ color: 0x00e5c0 })
            );
            this.cityGroup.add(tube);
        });

        const dropGeo = new THREE.SphereGeometry(0.055, 10, 10);
        const dropMat = new THREE.MeshBasicMaterial({ color: 0x39e58c });
        for (let i = 0; i < 14; i++) {
            const drop = new THREE.Mesh(dropGeo, dropMat);
            this.cityGroup.add(drop);
            this.waterFlowParticles.push({ mesh: drop, t: i / 14, curve: huatanayCurve });
        }

        this.cuscoCitySectors.forEach(sec => {
            const isSelected = sec.id === this.selectedSectorId;

            const blockGeo = new THREE.BoxGeometry(0.45, isSelected ? 0.28 : 0.14, 0.45);
            const blockMat = new THREE.MeshPhongMaterial({
                color: isSelected ? 0x00e5c0 : 0x10345c,
                emissive: isSelected ? 0x005544 : 0x051528,
                transparent: true,
                opacity: 0.88
            });
            const block = new THREE.Mesh(blockGeo, blockMat);
            block.position.set(sec.coords.x, isSelected ? 0.16 : 0.09, sec.coords.z);
            this.cityGroup.add(block);

            const beaconGeo = new THREE.SphereGeometry(isSelected ? 0.11 : 0.07, 16, 16);
            const beaconMat = new THREE.MeshBasicMaterial({
                color: isSelected ? 0xffd166 : 0x39e58c
            });
            const beacon = new THREE.Mesh(beaconGeo, beaconMat);
            beacon.position.set(sec.coords.x, isSelected ? 0.42 : 0.26, sec.coords.z);
            this.cityGroup.add(beacon);
        });

        let isDragging = false;
        let prevX = 0;
        let prevY = 0;

        const onDown = (x, y) => { isDragging = true; prevX = x; prevY = y; container.style.cursor = 'grabbing'; };
        const onMove = (x, y) => {
            if (!isDragging) return;
            this.cityGroup.rotation.y += (x - prevX) * 0.008;
            this.cityGroup.rotation.x = Math.max(-0.45, Math.min(0.45, this.cityGroup.rotation.x + (y - prevY) * 0.006));
            prevX = x;
            prevY = y;
        };
        const onUp = () => { isDragging = false; container.style.cursor = 'grab'; };

        container.addEventListener('mousedown', e => onDown(e.clientX, e.clientY));
        window.addEventListener('mousemove', e => onMove(e.clientX, e.clientY));
        window.addEventListener('mouseup', onUp);
        container.addEventListener('touchstart', e => onDown(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
        container.addEventListener('touchmove', e => onMove(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
        container.addEventListener('touchend', onUp);

        container.addEventListener('wheel', e => {
            e.preventDefault();
            camera.position.z = Math.max(3.5, Math.min(9.5, camera.position.z + e.deltaY * 0.004));
        }, { passive: false });

        const animate = () => {
            this.animationId = requestAnimationFrame(animate);
            if (this.isRotating && !isDragging) {
                this.cityGroup.rotation.y += 0.003;
            }
            this.waterFlowParticles.forEach(p => {
                p.t = (p.t + 0.0025) % 1;
                const pos = p.curve.getPointAt(p.t);
                p.mesh.position.copy(pos);
                p.mesh.position.y += 0.04;
            });
            renderer.render(scene, camera);
        };
        animate();
    },

    resetCameraView() {
        this.isRotating = false;
        if (this.cityGroup) {
            this.cityGroup.rotation.set(0, 0, 0);
        }
        const btn = document.getElementById('btn-toggle-spin');
        if (btn) btn.innerHTML = '<i class="fa-solid fa-play"></i> Rotar Maqueta';
        UI.toast('Vista panorámica del Valle del Cusco restaurada.', 'info');
    },

    selectSector(sectorId) {
        this.selectedSectorId = sectorId;
        this.isRotating = false;
        App.render();
    },

    toggleSpin() {
        this.isRotating = !this.isRotating;
        const btn = document.getElementById('btn-toggle-spin');
        if (btn) {
            btn.innerHTML = this.isRotating
                ? '<i class="fa-solid fa-pause"></i> Pausar Maqueta'
                : '<i class="fa-solid fa-play"></i> Rotar Maqueta';
        }
    },

    boostPulse() {
        UI.toast('Monitoreo de caudal activo en Río Huatanay, Saphy, Tullumayo y Cachimayo.', 'success');
    }
};