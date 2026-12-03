const AQUA_CONFIG = {
    APP_NAME: 'AQUA LIFE',
    ADMIN_INVITE_CODE: 'CUSCO-ADMIN-2026', // Código de autorización de alta seguridad
    STORAGE_KEY: 'AQUALIFE_DB_SECURE_V4',
    SESSION_KEY: 'AQUALIFE_SESSION_SECURE_V4',
    MAX_LOGIN_ATTEMPTS: 3, // Bloqueo automático tras 3 intentos fallidos
    LOCKOUT_SECONDS: 60,   // Tiempo de bloqueo en segundos
    VERSION: '4.0.0-SECURE',
    LEVELS: [
        { level: 1, name: 'Gota Inicial', minXP: 0 },
        { level: 2, name: 'Guardián del Arroyo', minXP: 500 },
        { level: 3, name: 'Protector Hídrico', minXP: 1200 },
        { level: 4, name: 'Embajador Azul', minXP: 2500 },
        { level: 5, name: 'Titán del Ecosistema', minXP: 5000 }
    ],
    CATEGORIES: [
        'Ahorro de agua',
        'Reciclaje',
        'Limpieza ambiental',
        'Protección de ríos',
        'Reforestación',
        'Educación ambiental'
    ]
};