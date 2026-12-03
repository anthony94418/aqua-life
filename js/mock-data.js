const MOCK_DB = {
    stats: {
        waterSavedLiters: 482500,
        wasteRecycledKg: 14820,
        treesPlanted: 3410,
        challengesCompleted: 12940,
        activeCommunities: 28
    },

    users: [
        { id: 'u1', name: 'Carlos Mendoza', email: 'admin@aqualife.eco', password: '123', role: 'admin', status: 'active', xp: 5200, streak: 34, teamId: 't1', avatar: AquaAvatars.getSvgUrl('an03'), university: 'Dirección Ambiental Cusco', joined: '2025-01-10', badges: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'] },
        { id: 'u2', name: 'Valeria Ríos', email: 'valeria@aqualife.eco', password: '123', role: 'user', status: 'active', xp: 2850, streak: 18, teamId: 't1', avatar: AquaAvatars.getSvgUrl('an01'), university: 'UNSAAC - Ing. Ambiental', joined: '2025-01-14', badges: ['b1', 'b2', 'b3', 'b4'] },
        { id: 'u3', name: 'Mateo Quispe', email: 'mateo@aqualife.eco', password: '123', role: 'user', status: 'active', xp: 3420, streak: 22, teamId: 't2', avatar: AquaAvatars.getSvgUrl('an04'), university: 'Universidad Andina del Cusco', joined: '2025-01-15', badges: ['b1', 'b2', 'b3', 'b5'] },
        { id: 'u4', name: 'Sofía Huamán', email: 'sofia@aqualife.eco', password: '123', role: 'user', status: 'active', xp: 1940, streak: 11, teamId: 't3', avatar: AquaAvatars.getSvgUrl('an09'), university: 'Instituto Tecnológico Cusco', joined: '2025-01-18', badges: ['b1', 'b2', 'b4'] },
        { id: 'u5', name: 'Diego Ccahuana', email: 'diego@aqualife.eco', password: '123', role: 'user', status: 'active', xp: 4120, streak: 29, teamId: 't1', avatar: AquaAvatars.getSvgUrl('an05'), university: 'UNSAAC - Ing. Ambiental', joined: '2025-01-20', badges: ['b1', 'b2', 'b3', 'b4', 'b5'] },
        { id: 'u6', name: 'Camila Condori', email: 'camila@aqualife.eco', password: '123', role: 'user', status: 'active', xp: 1150, streak: 7, teamId: 't4', avatar: AquaAvatars.getSvgUrl('an02'), university: 'Colectivo Valle Sagrado', joined: '2025-01-25', badges: ['b1', 'b2'] },
        { id: 'u7', name: 'Andrés Ttito', email: 'andres@aqualife.eco', password: '123', role: 'user', status: 'active', xp: 890, streak: 5, teamId: 't5', avatar: AquaAvatars.getSvgUrl('an35'), university: 'Brigada Huatanay Vivo', joined: '2025-02-01', badges: ['b1', 'b2'] },
        { id: 'u8', name: 'Lucía Mamani', email: 'lucia@aqualife.eco', password: '123', role: 'user', status: 'pending', xp: 300, streak: 2, teamId: 't6', avatar: AquaAvatars.getSvgUrl('an11'), university: 'EcoJóvenes Wanchaq', joined: '2025-02-10', badges: ['b1'] },
        { id: 'u9', name: 'Sebastián Paucar', email: 'sebastian@aqualife.eco', password: '123', role: 'user', status: 'active', xp: 2210, streak: 14, teamId: 't2', avatar: AquaAvatars.getSvgUrl('an06'), university: 'Universidad Andina del Cusco', joined: '2025-02-12', badges: ['b1', 'b2', 'b3'] },
        { id: 'u10', name: 'Elena Sutta', email: 'elena@aqualife.eco', password: '123', role: 'user', status: 'pending', xp: 150, streak: 1, teamId: 't7', avatar: AquaAvatars.getSvgUrl('an23'), university: 'Red Ambiental San Sebastián', joined: '2025-02-18', badges: ['b1'] }
    ],

    teams: [
        { id: 't1', name: 'Guardianes del Huatanay', points: 14850, members: 42, region: 'Cusco Centro / Wanchaq', badge: '💧' },
        { id: 't2', name: 'Andes Glaciar Ausangate', points: 13420, members: 38, region: 'Canchis / Quispicanchi', badge: '🏔️' },
        { id: 't3', name: 'BlueWave Valle Sagrado', points: 11900, members: 35, region: 'Urubamba / Calca', badge: '🌊' },
        { id: 't4', name: 'Laguna Piuray Viva', points: 10540, members: 29, region: 'Chinchero / Anta', badge: '🌱' },
        { id: 't5', name: 'Río Vilcanota Limpio', points: 9210, members: 26, region: 'San Jerónimo / Saylla', badge: '♻️' },
        { id: 't6', name: 'Bosques de Queñua', points: 8640, members: 24, region: 'Poroy / Ccorca', badge: '🌿' },
        { id: 't7', name: 'Humedal Lucre Ramsar', points: 7890, members: 21, region: 'Oropesa / Lucre', badge: '🦩' },
        { id: 't8', name: 'BioNexo Cusco Sur', points: 6430, members: 18, region: 'Santiago / Cusco', badge: '⚡' }
    ],

    challenges: [
        { id: 'c1', title: 'Ducha Inteligente 5 Minutos', category: 'Ahorro de agua', difficulty: 'Fácil', duration: '7 días', points: 350, participants: 412, image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500', desc: 'Reduce el tiempo de ducha a un máximo de 5 minutos diarios durante una semana completa y ahorra hasta 350 litros.' },
        { id: 'c2', title: 'Detector de Fugas en Casa', category: 'Ahorro de agua', difficulty: 'Fácil', duration: '3 días', points: 250, participants: 289, image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500', desc: 'Inspecciona grifos, sanitarios y medidores nocturnos para eliminar goteos invisibles.' },
        { id: 'c3', title: 'Patrulla Ribereña Río Huatanay', category: 'Protección de ríos', difficulty: 'Difícil', duration: '1 día', points: 800, participants: 164, image: 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=500', desc: 'Únete a una jornada de recolección de residuos plásticos en las riberas de ríos y quebradas del Cusco.' },
        { id: 'c4', title: 'Zero Plástico Semanal', category: 'Reciclaje', difficulty: 'Media', duration: '7 días', points: 450, participants: 330, image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500', desc: 'Sustituye bolsas, botellas y cubiertos desechables por alternativas reutilizables.' },
        { id: 'c5', title: 'Adopta y Planta un Queñual', category: 'Reforestación', difficulty: 'Media', duration: '15 días', points: 650, participants: 198, image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500', desc: 'Planta un árbol nativo en zonas de recarga hídrica y registra su ubicación y riego inicial.' },
        { id: 'c6', title: 'Embajador de Educación Hídrica', category: 'Educación ambiental', difficulty: 'Media', duration: '5 días', points: 400, participants: 215, image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500', desc: 'Comparte una charla o guía práctica de ahorro de agua en tu colegio, universidad o barrio.' },
        { id: 'c7', title: 'Cosecha de Agua de Lluvia', category: 'Ahorro de agua', difficulty: 'Difícil', duration: '10 días', points: 750, participants: 142, image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=500', desc: 'Instala un sistema casero de recolección pluvial para riego de jardines o limpieza.' },
        { id: 'c8', title: 'Eco-Ladrillos Comunitarios', category: 'Limpieza ambiental', difficulty: 'Media', duration: '14 días', points: 500, participants: 276, image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=500', desc: 'Compacta residuos plásticos limpios en botellas PET hasta lograr densidad estructural.' },
        { id: 'c9', title: 'Aceite de Cocina Cero Desagüe', category: 'Protección de ríos', difficulty: 'Fácil', duration: '14 días', points: 300, participants: 354, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500', desc: 'Almacena el aceite usado en botellas y entrégalo en puntos de reciclaje autorizados.' },
        { id: 'c10', title: 'Brigada Parque Limpio', category: 'Limpieza ambiental', difficulty: 'Fácil', duration: '2 días', points: 320, participants: 310, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500', desc: 'Organiza o participa en la limpieza integral de un parque o plaza de tu distrito.' }
    ],

    activities: [
        { id: 'a1', userId: 'u2', userName: 'Valeria Ríos', challengeId: 'c1', challengeTitle: 'Ducha Inteligente 5 Minutos', status: 'approved', points: 350, date: '2025-02-15', evidence: 'Registro diario con cronómetro de 4m30s promedio.' },
        { id: 'a2', userId: 'u2', userName: 'Valeria Ríos', challengeId: 'c3', challengeTitle: 'Patrulla Ribereña Río Huatanay', status: 'pending', points: 800, date: '2025-02-19', evidence: 'Recolectamos 14 kg de botellas PET en el sector Wanchaq.' },
        { id: 'a3', userId: 'u3', userName: 'Mateo Quispe', challengeId: 'c5', challengeTitle: 'Adopta y Planta un Queñual', status: 'pending', points: 650, date: '2025-02-20', evidence: 'Siembra de 3 plantones nativos en cabecera de cuenca.' },
        { id: 'a4', userId: 'u4', userName: 'Sofía Huamán', challengeId: 'c4', challengeTitle: 'Zero Plástico Semanal', status: 'approved', points: 450, date: '2025-02-14', evidence: 'Uso continuo de tomatodo y bolsa de tela en la universidad.' },
        { id: 'a5', userId: 'u2', userName: 'Valeria Ríos', challengeId: 'c4', challengeTitle: 'Zero Plástico Semanal', status: 'in_progress', points: 450, date: '2025-02-21', evidence: '' },
        { id: 'a6', userId: 'u6', userName: 'Camila Condori', challengeId: 'c8', challengeTitle: 'Eco-Ladrillos Comunitarios', status: 'pending', points: 500, date: '2025-02-21', evidence: '4 ecoladrillos compactados entregados al centro de acopio.' }
    ],

    badges: [
        { id: 'b1', name: 'Gota Inicial', icon: '💧', desc: 'Completaste tu registro en AQUA LIFE.' },
        { id: 'b2', name: 'Guardián del Agua', icon: '🚰', desc: 'Ahorraste más de 500 litros en retos hídricos.' },
        { id: 'b3', name: 'Defensor de Ríos', icon: '🌊', desc: 'Participaste en limpieza de cuencas y ríos.' },
        { id: 'b4', name: 'Eco-Influencer', icon: '📣', desc: 'Inspiraste a la comunidad con acciones verificadas.' },
        { id: 'b5', name: 'Sembrador Futuro', icon: '🌳', desc: 'Contribuiste activamente a la reforestación.' },
        { id: 'b6', name: 'Leyenda Azul', icon: '👑', desc: 'Alcanzaste el nivel máximo del ecosistema.' }
    ],

    rewards: [
        { id: 'r1', title: 'Botella Térmica Inteligente AQUA', category: 'Productos sostenibles', cost: 800, stock: 24, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', desc: 'Acero inoxidable con indicador LED de hidratación.' },
        { id: 'r2', title: 'Certificado Oficial Eco-Líder', category: 'Certificados', cost: 500, stock: 100, image: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=400', desc: 'Diploma digital verificable con horas de voluntariado ambiental.' },
        { id: 'r3', title: 'Kit Zero-Waste Universitario', category: 'Eco-kits', cost: 1100, stock: 15, image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400', desc: 'Cubiertos de bambú, bolsa orgánica y sorbetes metálicos.' },
        { id: 'r4', title: '20% Dscto. en Cafeterías Verdes', category: 'Descuentos aliados', cost: 400, stock: 50, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400', desc: 'Cupón válido en cafeterías sostenibles aliadas en Cusco.' },
        { id: 'r5', title: 'Mochila Solar Impermeable', category: 'Productos sostenibles', cost: 2200, stock: 8, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', desc: 'Fabricada con PET reciclado y panel cargador USB.' },
        { id: 'r6', title: 'Taller Certificado de Huella Hídrica', category: 'Experiencias ambientales', cost: 950, stock: 30, image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400', desc: 'Acceso VIP al bootcamp de gestión sostenible del agua.' },
        { id: 'r7', title: 'Expedición Humedal Lucre-Huacarpay', category: 'Experiencias ambientales', cost: 1600, stock: 12, image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400', desc: 'Jornada guiada de observación de biodiversidad y monitoreo.' },
        { id: 'r8', title: 'Maceta Autorregable + Semillas Nativas', category: 'Eco-kits', cost: 650, stock: 35, image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400', desc: 'Sistema de riego por capilaridad que ahorra 60% de agua.' }
    ],

    redemptions: [
        { id: 'rd1', userId: 'u2', rewardId: 'r2', rewardTitle: 'Certificado Oficial Eco-Líder', code: 'AQUA-8492', date: '2025-02-10' }
    ],

    posts: [
        { id: 'p1', userId: 'u2', userName: 'Valeria Ríos', userAvatar: AquaAvatars.getSvgUrl('an01'), content: '¡Completamos la limpieza del tramo Wanchaq del Río Huatanay! Retiramos 14 kg de plásticos junto al equipo Guardianes del Huatanay 🌊♻️', image: 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=600', likes: 24, date: 'Hace 2 horas', comments: [{ user: 'Mateo Quispe', text: '¡Tremendo trabajo equipo!' }] },
        { id: 'p2', userId: 'u3', userName: 'Mateo Quispe', userAvatar: AquaAvatars.getSvgUrl('an04'), content: 'Tip rápido: colocar una botella llena dentro del tanque del inodoro ahorra hasta 1.5 litros por descarga. ¡Súmate al reto de ahorro!', image: '', likes: 19, date: 'Hace 5 horas', comments: [] },
        { id: 'p3', userId: 'u5', userName: 'Diego Ccahuana', userAvatar: AquaAvatars.getSvgUrl('an05'), content: 'Acabo de alcanzar los 4,120 XP y subí al top 1 del ranking semanal. ¡Vamos por esa mochila solar en Aqua Rewards! ⚡💧', image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600', likes: 31, date: 'Ayer', comments: [{ user: 'Valeria Ríos', text: '¡Felicidades Diego!' }] },
        { id: 'p4', userId: 'u4', userName: 'Sofía Huamán', userAvatar: AquaAvatars.getSvgUrl('an09'), content: 'Nuestra facultad instaló 4 puntos de hidratación gratuita para evitar botellas desechables. ¡El cambio empieza hoy!', image: '', likes: 15, date: 'Hace 2 días', comments: [] },
        { id: 'p5', userId: 'u9', userName: 'Sebastián Paucar', userAvatar: AquaAvatars.getSvgUrl('an06'), content: 'Plantamos 15 árboles de queñua cerca de la cabecera de cuenca en Cusco. Cada árbol ayuda a filtrar agua pura para el futuro 🌱', image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600', likes: 28, date: 'Hace 3 días', comments: [] }
    ],

    notifications: [
        { id: 'n1', userId: 'u2', text: '¡Ganaste +350 XP por completar "Ducha Inteligente 5 Minutos"!', read: false, date: 'Hoy' },
        { id: 'n2', userId: 'u2', text: 'Tu equipo Guardianes del Huatanay lidera la tabla de Aqua League.', read: false, date: 'Ayer' },
        { id: 'n3', userId: 'u2', text: 'Desbloqueaste la insignia "Eco-Influencer".', read: true, date: 'Hace 2 días' }
    ]
};