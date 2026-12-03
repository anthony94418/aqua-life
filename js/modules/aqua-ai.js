const AquaAIModule = {
    messages: [
        {
            sender: 'ai',
            text: '¡Hola! Soy <strong>AQUA AI</strong>, tu asistente ambiental inteligente en AQUA LIFE. Puedo darte recomendaciones prácticas de ahorro de agua, reciclaje, protección del Río Huatanay o sugerirte desafíos según tu nivel.',
            time: 'Ahora',
            recommendedChallengeId: null
        }
    ],

    suggestedQuestions: [
        '¿Cómo puedo ahorrar más agua en casa?',
        'Recomiéndame un desafío para ganar puntos XP',
        '¿Cómo hago ecoladrillos correctamente?',
        '¿Cuál es mi progreso y nivel actual?',
        'Consejos para proteger ríos y humedales',
        '¿Cómo funciona Aqua League?'
    ],

    render() {
        const user = Store.getCurrentUser();
        const db = Store.getData();

        return `
            <div style="margin-bottom:1.25rem; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem;">
                <div>
                    <span class="badge badge-cyan"><i class="fa-solid fa-robot"></i> INTELIGENCIA AMBIENTAL AQUA AI</span>
                    <h1 style="font-size:1.7rem; margin-top:0.35rem;">AQUA AI</h1>
                    <p style="color:var(--text-muted); font-size:0.9rem;">
                        Consultor ecológico interactivo con guía de sostenibilidad y recomendación personalizada de retos.
                    </p>
                </div>
                <button class="btn btn-neon-outline btn-sm" onclick="AquaAIModule.clearChat()">
                    <i class="fa-solid fa-trash-can"></i> Limpiar Historial
                </button>
            </div>

            <div class="grid-2" style="grid-template-columns: 1.55fr 0.85fr; align-items:start;">
                <div class="glass-card" style="display:flex; flex-direction:column; height:560px; overflow:hidden; border:var(--border-glass-bright);">
                    <div style="padding:1rem 1.25rem; background:rgba(6,17,31,0.8); border-bottom:var(--border-glass); display:flex; align-items:center; justify-content:space-between;">
                        <div style="display:flex; align-items:center; gap:0.75rem;">
                            <div style="width:40px; height:40px; border-radius:50%; background:var(--grad-primary); color:var(--bg-deep); display:grid; place-items:center; font-size:1.2rem; box-shadow:var(--glow-cyan);">
                                <i class="fa-solid fa-droplet"></i>
                            </div>
                            <div>
                                <div style="font-weight:700; font-size:0.95rem;">AQUA AI <span class="badge badge-green" style="font-size:0.65rem;">EN LÍNEA</span></div>
                                <div style="font-size:0.75rem; color:var(--color-turquoise);">● Asistente Ambiental Activo</div>
                            </div>
                        </div>
                    </div>

                    <div id="ai-chat-feed" style="flex:1; padding:1.25rem; overflow-y:auto; display:flex; flex-direction:column; gap:1rem;">
                        ${this.messages.map(m => {
                            const isAI = m.sender === 'ai';
                            const recChallenge = m.recommendedChallengeId
                                ? db.challenges.find(c => c.id === m.recommendedChallengeId)
                                : null;

                            return `
                                <div style="display:flex; flex-direction:column; align-items:${isAI ? 'flex-start' : 'flex-end'};">
                                    <div style="max-width:84%; padding:0.95rem 1.15rem; border-radius:var(--radius-md); background:${isAI ? 'rgba(15, 39, 68, 0.9)' : 'var(--grad-primary)'}; color:${isAI ? 'var(--text-main)' : 'var(--bg-deep)'}; border:${isAI ? 'var(--border-glass)' : 'none'}; font-size:0.92rem; line-height:1.55;">
                                        <div>${m.text}</div>

                                        ${recChallenge ? `
                                            <div style="margin-top:0.85rem; padding:0.75rem; border-radius:var(--radius-sm); background:rgba(6,17,31,0.75); border:1px solid rgba(0,229,192,0.4);">
                                                <div style="font-size:0.72rem; color:var(--color-turquoise); font-weight:700; text-transform:uppercase;">Desafío Recomendado</div>
                                                <div style="font-weight:700; color:var(--text-main); margin:0.2rem 0;">${recChallenge.title}</div>
                                                <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:0.55rem;">${recChallenge.category} • +${recChallenge.points} XP</div>
                                                <button class="btn btn-eco btn-sm" onclick="Router.navigate('challenges')">
                                                    Ver en Aqua Challenge <i class="fa-solid fa-arrow-right"></i>
                                                </button>
                                            </div>
                                        ` : ''}
                                    </div>
                                    <span style="font-size:0.7rem; color:var(--text-muted); margin-top:0.25rem;">
                                        ${isAI ? 'AQUA AI' : user.name.split(' ')[0]} • ${m.time}
                                    </span>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <form onsubmit="AquaAIModule.sendMessage(event)" style="padding:0.95rem; background:rgba(6,17,31,0.85); border-top:var(--border-glass); display:flex; gap:0.65rem;">
                        <input type="text" id="ai-user-input" class="form-control" required placeholder="Pregunta sobre agua, reciclaje, retos o consejos...">
                        <button type="submit" class="btn btn-primary">
                            <i class="fa-solid fa-paper-plane"></i>
                        </button>
                    </form>
                </div>

                <div style="display:flex; flex-direction:column; gap:1.25rem;">
                    <div class="glass-card card-padding">
                        <h3 style="font-size:1.05rem; margin-bottom:0.85rem;"><i class="fa-solid fa-sparkles" style="color:var(--color-cyan);"></i> Preguntas Sugeridas</h3>
                        <div style="display:flex; flex-direction:column; gap:0.55rem;">
                            ${this.suggestedQuestions.map(q => `
                                <button class="btn btn-neon-outline btn-sm" style="justify-content:flex-start; text-align:left; line-height:1.35; padding:0.6rem 0.85rem;" onclick="AquaAIModule.askSuggested('${q}')">
                                    <i class="fa-solid fa-chevron-right" style="font-size:0.7rem;"></i> ${q}
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="glass-card card-padding" style="border-color:rgba(57,229,140,0.4);">
                        <h3 style="font-size:1.05rem; margin-bottom:0.5rem;"><i class="fa-solid fa-lightbulb" style="color:var(--color-eco-green);"></i> Dato Hídrico del Día</h3>
                        <p style="font-size:0.85rem; color:var(--text-muted); line-height:1.55;">
                            Cerrar el grifo mientras te cepillas los dientes ahorra hasta <strong>12 litros de agua por minuto</strong>. Si una comunidad de 100 personas lo aplica durante un mes, conserva más de <strong>72,000 litros</strong>.
                        </p>
                    </div>
                </div>
            </div>
        `;
    },

    askSuggested(question) {
        this.processConversation(question);
    },

    sendMessage(e) {
        e.preventDefault();
        const input = document.getElementById('ai-user-input');
        const text = input ? input.value.trim() : '';
        if (!text) return;
        this.processConversation(text);
    },

    processConversation(userText) {
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        this.messages.push({ sender: 'user', text: userText, time: now, recommendedChallengeId: null });
        const reply = this.generateProgrammedReply(userText);
        this.messages.push({ sender: 'ai', text: reply.text, time: now, recommendedChallengeId: reply.challengeId });
        App.render();
        const feed = document.getElementById('ai-chat-feed');
        if (feed) feed.scrollTop = feed.scrollHeight;
    },

    generateProgrammedReply(query) {
        const q = query.toLowerCase();
        const user = Store.getCurrentUser();
        const db = Store.getData();

        if (q.includes('agua') || q.includes('ducha') || q.includes('fuga') || q.includes('lluvia')) {
            return {
                text: '💧 <strong>Consejos clave de ahorro hídrico:</strong><br>1. Reduce tus duchas a 5 minutos (ahorras ~45 L diarios).<br>2. Revisa el medidor de agua por la noche con todas las llaves cerradas para detectar fugas silenciosas.<br>3. Reutiliza el agua del lavado de frutas y verduras para regar plantas.',
                challengeId: 'c1'
            };
        }

        if (q.includes('recicl') || q.includes('plast') || q.includes('ecoladrillo') || q.includes('residuo')) {
            return {
                text: '♻️ <strong>Guía rápida de reciclaje y ecoladrillos:</strong><br>Lava y seca los empaques plásticos flexibles antes de compactarlos dentro de una botella PET limpia. Al quedar completamente rígida, sirve como bloque ecológico para construcciones comunitarias.',
                challengeId: 'c8'
            };
        }

        if (q.includes('rio') || q.includes('río') || q.includes('humedal') || q.includes('limpieza')) {
            return {
                text: '🌊 <strong>Protección de ríos y humedales:</strong><br>Nunca viertas aceites de cocina ni químicos por el desagüe (1 litro de aceite contamina hasta 1,000 litros de agua). Participa en jornadas de limpieza de riberas y reporta puntos críticos de residuos.',
                challengeId: 'c3'
            };
        }

        if (q.includes('arbol') || q.includes('árbol') || q.includes('reforest') || q.includes('planta')) {
            return {
                text: '🌱 <strong>Reforestación inteligente:</strong><br>Prioriza siempre especies nativas como la queñua, ya que requieren menos riego y fortalecen la infiltración de agua hacia los acuíferos subterráneos.',
                challengeId: 'c5'
            };
        }

        if (q.includes('progreso') || q.includes('nivel') || q.includes('puntos') || q.includes('xp')) {
            const lvl = UI.getLevelInfo(user.xp);
            return {
                text: `⚡ <strong>Tu resumen actual en AQUA LIFE:</strong><br>Tienes <strong>${user.xp.toLocaleString()} XP</strong>, te encuentras en el <strong>Nivel ${lvl.current.level} (${lvl.current.name})</strong> y llevas una racha de <strong>${user.streak} días</strong>. ¡Completa un desafío más para seguir subiendo en el ranking!`,
                challengeId: 'c2'
            };
        }

        if (q.includes('liga') || q.includes('league') || q.includes('equipo')) {
            const team = db.teams.find(t => t.id === user.teamId);
            return {
                text: `🛡️ <strong>AQUA LEAGUE</strong> enfrenta a ${db.teams.length} equipos universitarios y comunitarios por temporadas. ${team ? `Actualmente representas a <strong>${team.name}</strong> (${team.points.toLocaleString()} pts).` : ''} Cada desafío que completas suma puntos a tu equipo.`,
                challengeId: null
            };
        }

        const randomChallenge = db.challenges[Math.floor(Math.random() * db.challenges.length)];
        return {
            text: '🌿 Excelente consulta ambiental. Recuerda que pequeñas acciones constantes —como reducir plásticos de un solo uso, cuidar el agua y educar a tu comunidad— multiplican el impacto positivo. Aquí tienes un reto activo recomendado para ti:',
            challengeId: randomChallenge.id
        };
    },

    clearChat() {
        this.messages = [this.messages[0]];
        UI.toast('Historial de conversación reiniciado.', 'info');
        App.render();
    }
};