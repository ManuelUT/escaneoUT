const TOTAL_MESAS = 8;
const STORAGE_KEY = 'control_mesas_invitados_v7_real';
const STORAGE_BACKUP_KEY = 'control_mesas_invitados_v7_real_backup';
const STORAGE_META_KEY = 'control_mesas_invitados_v7_meta';
const LEGACY_STORAGE_KEY = 'control_mesas_invitados_v6_real';
const QR_MAP_KEY = 'mapa_codigos_qr_mesas_v7_real';
const IDB_NAME = 'MesasQRFailSafeDB';
const IDB_STORE = 'estado_mesas_store';
const IDB_KEY = 'estado_actual_8mesas_v7';
const RESET_PASSWORD = '1234';

// Códigos QR oficiales predefinidos (carpeta qr/1.png a qr/8.png)
const QR_PREDEFINIDOS = {
  'QR01-ALPHA-9F8E7D6C': 1,
  'ID_02_BRAVO_7749201_X89_SISTEMA': 2,
  'CODIGO#03#CHARLIE#551928374650918273': 3,
  'DELTA::04::Z9Y8X7W6V5U4T3S2R1Q0::OK': 4,
  'ECHO-05-1029384756-ABCDEF9876543210-VERIFICADO-5': 5,
  'FOXTROT_06_MNBVCXZLKJHGFDSAPOIUYTREWQ_660011': 6,
  'GOLF/07/99887766554433221100/HASH-7F3E9A1B8C2D4E6F0A': 7,
  'HOTEL*08*CLAVE*445566*SEGURIDAD*MAXIMA*CONTROL*88888888': 8
};

// Datos iniciales de las 8 mesas (96 invitados)
const MESAS_INICIALES = {
  1: {
    numero: 1,
    qr: 'qr/1.png',
    invitados: [
      { id: 'm1-1', nombre: 'Noemí Ruiz', presente: false, hora: null },
      { id: 'm1-2', nombre: 'Rosaura Ruiz', presente: false, hora: null },
      { id: 'm1-3', nombre: 'Candelaria Ruiz', presente: false, hora: null },
      { id: 'm1-4', nombre: 'Berenice Sosa', presente: false, hora: null },
      { id: 'm1-5', nombre: 'Judit Sosa', presente: false, hora: null },
      { id: 'm1-6', nombre: 'Geovany Esquivel', presente: false, hora: null },
      { id: 'm1-7', nombre: 'Marcos Esquivel', presente: false, hora: null },
      { id: 'm1-8', nombre: 'Aleida Esquivel', presente: false, hora: null },
      { id: 'm1-9', nombre: 'Mariana Midense', presente: false, hora: null },
      { id: 'm1-10', nombre: 'Ariel Uicab', presente: false, hora: null },
      { id: 'm1-11', nombre: 'Alondra Chan', presente: false, hora: null },
      { id: 'm1-12', nombre: 'Aidé Segovia', presente: false, hora: null }
    ]
  },
  2: {
    numero: 2,
    qr: 'qr/2.png',
    invitados: [
      { id: 'm2-1', nombre: 'Jose Gutiérrez', presente: false, hora: null },
      { id: 'm2-2', nombre: 'Araceli Góngora', presente: false, hora: null },
      { id: 'm2-3', nombre: 'Carlos Gutiérrez', presente: false, hora: null },
      { id: 'm2-4', nombre: 'Melany Gutiérrez', presente: false, hora: null },
      { id: 'm2-5', nombre: 'Alberto Torres', presente: false, hora: null },
      { id: 'm2-6', nombre: 'Florentina Moo', presente: false, hora: null },
      { id: 'm2-7', nombre: 'Marcela Moo', presente: false, hora: null },
      { id: 'm2-8', nombre: 'Julio Canul', presente: false, hora: null },
      { id: 'm2-9', nombre: 'Naydi Interian', presente: false, hora: null },
      { id: 'm2-10', nombre: 'María Yah', presente: false, hora: null },
      { id: 'm2-11', nombre: 'Alberto Interian', presente: false, hora: null },
      { id: 'm2-12', nombre: 'Yahaira Escamilla', presente: false, hora: null }
    ]
  },
  3: {
    numero: 3,
    qr: 'qr/3.png',
    invitados: [
      { id: 'm3-1', nombre: 'Santos Chan', presente: false, hora: null },
      { id: 'm3-2', nombre: 'Flor Romero', presente: false, hora: null },
      { id: 'm3-3', nombre: 'Wendy Chan', presente: false, hora: null },
      { id: 'm3-4', nombre: 'Cristofer Romero', presente: false, hora: null },
      { id: 'm3-5', nombre: 'Jazmin Roa', presente: false, hora: null },
      { id: 'm3-6', nombre: 'Juan Pablo Ku', presente: false, hora: null },
      { id: 'm3-7', nombre: 'Mili Hernández', presente: false, hora: null },
      { id: 'm3-8', nombre: 'José Romero', presente: false, hora: null },
      { id: 'm3-9', nombre: 'Lucia Del Carmen', presente: false, hora: null },
      { id: 'm3-10', nombre: 'Pedro Caamal', presente: false, hora: null },
      { id: 'm3-11', nombre: 'Jazmin Caamal', presente: false, hora: null },
      { id: 'm3-12', nombre: 'Benjamin Escobedo', presente: false, hora: null }
    ]
  },
  4: {
    numero: 4,
    qr: 'qr/4.png',
    invitados: [
      { id: 'm4-1', nombre: 'Luis Santos', presente: false, hora: null },
      { id: 'm4-2', nombre: 'Gaby Domínguez', presente: false, hora: null },
      { id: 'm4-3', nombre: 'Russel Antonio Sierra', presente: false, hora: null },
      { id: 'm4-4', nombre: 'Natalia Ale', presente: false, hora: null },
      { id: 'm4-5', nombre: 'Anastacia González', presente: false, hora: null },
      { id: 'm4-6', nombre: 'Prf. Edgardo Gilberto Medina Rodríguez', presente: false, hora: null },
      { id: 'm4-7', nombre: 'Acompañante', presente: false, hora: null },
      { id: 'm4-8', nombre: 'Mtr. Ernesto Jesús Mena Acevedo', presente: false, hora: null },
      { id: 'm4-9', nombre: 'Acompañante', presente: false, hora: null },
      { id: 'm4-10', nombre: 'Gobernador', presente: false, hora: null },
      { id: 'm4-11', nombre: 'Acompañante', presente: false, hora: null },
      { id: 'm4-12', nombre: 'Ana Alonzo', presente: false, hora: null }
    ]
  },
  5: {
    numero: 5,
    qr: 'qr/5.png',
    invitados: [
      { id: 'm5-1', nombre: 'Rafael Maen', presente: false, hora: null },
      { id: 'm5-2', nombre: 'Jorge Caamal', presente: false, hora: null },
      { id: 'm5-3', nombre: 'Yamile Moen', presente: false, hora: null },
      { id: 'm5-4', nombre: 'Yoselin Trinidad', presente: false, hora: null },
      { id: 'm5-5', nombre: 'Bernardo Hau', presente: false, hora: null },
      { id: 'm5-6', nombre: 'Liliana Interian', presente: false, hora: null },
      { id: 'm5-7', nombre: 'Carlos Paredes', presente: false, hora: null },
      { id: 'm5-8', nombre: 'Kevin May', presente: false, hora: null },
      { id: 'm5-9', nombre: 'Yazmin Kituc', presente: false, hora: null },
      { id: 'm5-10', nombre: 'Suemi Días', presente: false, hora: null },
      { id: 'm5-11', nombre: 'Jorge Domínguez', presente: false, hora: null },
      { id: 'm5-12', nombre: 'Lisset Yam', presente: false, hora: null }
    ]
  },
  6: {
    numero: 6,
    qr: 'qr/6.png',
    invitados: [
      { id: 'm6-1', nombre: 'Carlos Valentin', presente: false, hora: null },
      { id: 'm6-2', nombre: 'Laura Vázquez', presente: false, hora: null },
      { id: 'm6-3', nombre: 'Carlos Gonzales', presente: false, hora: null },
      { id: 'm6-4', nombre: 'Victoria Yam', presente: false, hora: null },
      { id: 'm6-5', nombre: 'Francisco Monforte', presente: false, hora: null },
      { id: 'm6-6', nombre: 'Ángela Vázquez', presente: false, hora: null },
      { id: 'm6-7', nombre: 'María Ek', presente: false, hora: null },
      { id: 'm6-8', nombre: 'Antonio Puc', presente: false, hora: null },
      { id: 'm6-9', nombre: 'Lizeth Ku', presente: false, hora: null },
      { id: 'm6-10', nombre: 'Zulli Chimal', presente: false, hora: null },
      { id: 'm6-11', nombre: 'Clari Ku', presente: false, hora: null },
      { id: 'm6-12', nombre: 'Mailen Chimal', presente: false, hora: null }
    ]
  },
  7: {
    numero: 7,
    qr: 'qr/7.png',
    invitados: [
      { id: 'm7-1', nombre: 'María Ojeda', presente: false, hora: null },
      { id: 'm7-2', nombre: 'David Salazar', presente: false, hora: null },
      { id: 'm7-3', nombre: 'Rodé Miss', presente: false, hora: null },
      { id: 'm7-4', nombre: 'Luis Sandoval', presente: false, hora: null },
      { id: 'm7-5', nombre: 'Bilma Ramírez', presente: false, hora: null },
      { id: 'm7-6', nombre: 'Alexander Briceño', presente: false, hora: null },
      { id: 'm7-7', nombre: 'Luis Ramírez', presente: false, hora: null },
      { id: 'm7-8', nombre: 'Yolanda Ucan', presente: false, hora: null },
      { id: 'm7-9', nombre: 'Ricardo Tuz', presente: false, hora: null },
      { id: 'm7-10', nombre: 'Cielo Xool', presente: false, hora: null },
      { id: 'm7-11', nombre: 'Aracelly Solís', presente: false, hora: null },
      { id: 'm7-12', nombre: 'Mayra Castillo', presente: false, hora: null }
    ]
  },
  8: {
    numero: 8,
    qr: 'qr/8.png',
    invitados: [
      { id: 'm8-1', nombre: 'Miguel Varguez', presente: false, hora: null },
      { id: 'm8-2', nombre: 'Goretty Nahuat', presente: false, hora: null },
      { id: 'm8-3', nombre: 'María Cocom', presente: false, hora: null },
      { id: 'm8-4', nombre: 'Roberto Flores', presente: false, hora: null },
      { id: 'm8-5', nombre: 'Yarely Martínez', presente: false, hora: null },
      { id: 'm8-6', nombre: 'Pascual Ucan', presente: false, hora: null },
      { id: 'm8-7', nombre: 'Angelica Dzib', presente: false, hora: null },
      { id: 'm8-8', nombre: 'Miguel Peña', presente: false, hora: null },
      { id: 'm8-9', nombre: 'Josefa Peña', presente: false, hora: null },
      { id: 'm8-10', nombre: 'Carol Corzo', presente: false, hora: null },
      { id: 'm8-11', nombre: 'Abraham Sánchez', presente: false, hora: null },
      { id: 'm8-12', nombre: 'Leydi May', presente: false, hora: null }
    ]
  }
};

// Estado global de la app
let ultimaActualizacion = leerTimestampLocal();
let estadoMesas = cargarDatosConVerificacion();
let mapaQrMesas = cargarMapaQr();
let mesaActual = 1;
let modoEdicion = false;
let filtroInvitados = 'all'; // 'all' | 'pending' | 'confirmed'
let accionConfirmacionPendiente = null;
let toastTimer = null;
let audioCtxGlobal = null;
let qrDesconocidoPendiente = null;
let reanudarCamaraAlCerrarModalQr = false;

// Variables de control de cámara
let videoStream = null;
let escaneando = false;
let iniciandoCamara = false;
let cancelarInicioCamara = false;
let camaraPausadaManualmente = false;
let animFrameId = null;
let ultimoEscaneoMs = 0;

// Referencias del DOM
const customLogoImg = document.getElementById('customLogoImg');
const defaultBlocksLogo = document.getElementById('defaultBlocksLogo');
const scannerView = document.getElementById('scannerView');
const resultView = document.getElementById('resultView');
const qrVideo = document.getElementById('qrVideo');
const qrCanvas = document.getElementById('qrCanvas');
const cameraPlaceholder = document.getElementById('cameraPlaceholder');
const cameraStatusText = document.getElementById('cameraStatusText');
const cameraLivePill = document.getElementById('cameraLivePill');
const btnToggleCamera = document.getElementById('btnToggleCamera');
const qrFileInput = document.getElementById('qrFileInput');
const btnBackToScan = document.getElementById('btnBackToScan');
const scanPill = document.getElementById('scanPill');
const storageStatusBadge = document.getElementById('storageStatusBadge');

const tableTabs = document.getElementById('tableTabs');
const tableTitle = document.getElementById('tableTitle');
const tableCounter = document.getElementById('tableCounter');
const tableProgressBar = document.getElementById('tableProgressBar');
const tableQrImg = document.getElementById('tableQrImg');
const qrContainer = document.getElementById('qrContainer');
const guestList = document.getElementById('guestList');
const globalStats = document.getElementById('globalStats');
const globalPendingStats = document.getElementById('globalPendingStats');
const globalProgressBar = document.getElementById('globalProgressBar');
const btnConfirmAllTable = document.getElementById('btnConfirmAllTable');
const btnToggleEdit = document.getElementById('btnToggleEdit');
const editModeBanner = document.getElementById('editModeBanner');

const filterAll = document.getElementById('filterAll');
const filterPending = document.getElementById('filterPending');
const filterConfirmed = document.getElementById('filterConfirmed');
const filterChips = [filterAll, filterPending, filterConfirmed];

const searchBarWrapper = document.getElementById('searchBarWrapper');
const searchInput = document.getElementById('searchInput');
const btnClearSearch = document.getElementById('btnClearSearch');
const searchResults = document.getElementById('searchResults');

const confirmModal = document.getElementById('confirmModal');
const confirmModalIcon = document.getElementById('confirmModalIcon');
const confirmModalTitle = document.getElementById('confirmModalTitle');
const confirmModalMessage = document.getElementById('confirmModalMessage');
const btnConfirmCancel = document.getElementById('btnConfirmCancel');
const btnConfirmAccept = document.getElementById('btnConfirmAccept');

const qrModal = document.getElementById('qrModal');
const modalTableTitle = document.getElementById('modalTableTitle');
const modalQrImg = document.getElementById('modalQrImg');
const btnCloseModal = document.getElementById('btnCloseModal');

const unknownQrModal = document.getElementById('unknownQrModal');
const unknownQrText = document.getElementById('unknownQrText');
const unknownQrTablesGrid = document.getElementById('unknownQrTablesGrid');
const btnUnknownQrCancel = document.getElementById('btnUnknownQrCancel');

const btnOpenSettings = document.getElementById('btnOpenSettings');
const settingsModal = document.getElementById('settingsModal');
const btnCloseSettings = document.getElementById('btnCloseSettings');
const btnExportBackup = document.getElementById('btnExportBackup');
const importBackupInput = document.getElementById('importBackupInput');

const btnResetAll = document.getElementById('btnResetAll');
const resetModal = document.getElementById('resetModal');
const resetPasswordInput = document.getElementById('resetPasswordInput');
const resetError = document.getElementById('resetError');
const btnResetCancel = document.getElementById('btnResetCancel');
const btnResetConfirm = document.getElementById('btnResetConfirm');

const saveToast = document.getElementById('saveToast');

/* ==========================================================================
   UTILIDADES DE TEXTO Y SEGURIDAD
   ========================================================================== */

function normalizarTexto(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function escaparHtml(texto) {
  return String(texto || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function obtenerReferenciaAcompanante(listaInvitados, indice) {
  const actual = listaInvitados[indice];
  if (!actual || normalizarTexto(actual.nombre) !== 'acompanante') return '';
  if (indice > 0) {
    const anterior = listaInvitados[indice - 1];
    if (anterior && normalizarTexto(anterior.nombre) !== 'acompanante') {
      return `De: ${anterior.nombre}`;
    }
  }
  return '';
}

function obtenerHoraActual() {
  const ahora = new Date();
  return ahora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/* ==========================================================================
   CARGADOR DE LOGO PERSONALIZADO
   ========================================================================== */

function inicializarLogoPersonalizado() {
  const rutasLogo = [
    'icons/logo.png',
    'icons/logo.jpg',
    'logo/logo.png',
    'logo/logo.jpg',
    'logo.png',
    'logo.jpg'
  ];
  let indice = 0;

  customLogoImg.onload = () => {
    customLogoImg.classList.remove('hidden');
    defaultBlocksLogo.classList.add('hidden');
  };

  customLogoImg.onerror = () => {
    indice++;
    if (indice < rutasLogo.length) {
      customLogoImg.src = rutasLogo[indice];
    } else {
      customLogoImg.classList.add('hidden');
      defaultBlocksLogo.classList.remove('hidden');
    }
  };

  customLogoImg.src = rutasLogo[0];
}

/* ==========================================================================
   MOTOR DE PERSISTENCIA A PRUEBA DE FALLOS (8 MESAS + NOMBRES SIEMPRE AL DÍA)
   ========================================================================== */

function leerTimestampLocal() {
  try {
    const meta = JSON.parse(localStorage.getItem(STORAGE_META_KEY));
    if (meta && typeof meta.updatedAt === 'number') return meta.updatedAt;
  } catch (_) { }
  return 0;
}

function guardarTimestampLocal(ts) {
  try {
    localStorage.setItem(STORAGE_META_KEY, JSON.stringify({ updatedAt: ts }));
  } catch (_) { }
}

// Sincroniza los nombres oficiales de MESAS_INICIALES preservando asistencia y horas guardadas
function normalizarAOchoMesas(datos) {
  if (!datos || typeof datos !== 'object') return null;
  const normalizado = {};

  for (let i = 1; i <= TOTAL_MESAS; i++) {
    const mesaGuardada = datos[i];
    const mesaOficial = MESAS_INICIALES[i];
    if (!mesaGuardada || !Array.isArray(mesaGuardada.invitados) || mesaGuardada.invitados.length === 0) {
      return null;
    }
    if (mesaGuardada.invitados.some((inv) => !inv || typeof inv !== 'object')) {
      return null;
    }

    const porId = new Map();
    mesaGuardada.invitados.forEach((inv) => {
      if (typeof inv.id === 'string' && inv.id.trim()) {
        porId.set(inv.id.trim(), inv);
      }
    });

    const invitadosLimpios = mesaOficial.invitados.map((oficial, idx) => {
      const guardado = porId.get(oficial.id) || mesaGuardada.invitados[idx];
      const presente = guardado ? Boolean(guardado.presente) : false;
      const hora =
        presente && guardado && typeof guardado.hora === 'string' && guardado.hora.trim()
          ? guardado.hora.trim()
          : null;

      return {
        id: oficial.id,
        nombre: oficial.nombre,
        presente,
        hora
      };
    });

    normalizado[i] = {
      numero: i,
      qr: `qr/${i}.png`,
      invitados: invitadosLimpios
    };
  }
  return normalizado;
}

function contarTotalInvitados(mapaMesas) {
  return Object.values(mapaMesas).reduce((sum, m) => sum + m.invitados.length, 0);
}

function cargarDatosConVerificacion() {
  const totalEsperado = contarTotalInvitados(MESAS_INICIALES);

  // 1. Almacenamiento principal
  try {
    const primario = normalizarAOchoMesas(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    if (primario && contarTotalInvitados(primario) === totalEsperado) {
      const serializado = JSON.stringify(primario);
      localStorage.setItem(STORAGE_KEY, serializado);
      localStorage.setItem(STORAGE_BACKUP_KEY, serializado);
      return primario;
    }
  } catch (e) {
    console.warn('Fallo en almacenamiento primario:', e);
  }

  // 2. Espejo secundario
  try {
    const espejo = normalizarAOchoMesas(JSON.parse(localStorage.getItem(STORAGE_BACKUP_KEY)));
    if (espejo && contarTotalInvitados(espejo) === totalEsperado) {
      const serializado = JSON.stringify(espejo);
      localStorage.setItem(STORAGE_KEY, serializado);
      localStorage.setItem(STORAGE_BACKUP_KEY, serializado);
      return espejo;
    }
  } catch (e) {
    console.warn('Fallo en espejo secundario:', e);
  }

  // 3. Limpiar datos obsoletos y crear estado limpio
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_BACKUP_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch (_) { }

  const datosNuevos = JSON.parse(JSON.stringify(MESAS_INICIALES));
  try {
    const serializado = JSON.stringify(datosNuevos);
    localStorage.setItem(STORAGE_KEY, serializado);
    localStorage.setItem(STORAGE_BACKUP_KEY, serializado);
  } catch (_) { }
  return datosNuevos;
}

function abrirBaseIndexedDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      return reject(new Error('IndexedDB no soportado'));
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function guardarEnIndexedDB(datos, ts) {
  try {
    const db = await abrirBaseIndexedDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put({ mesas: datos, updatedAt: ts }, IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch (err) {
    console.warn('No se pudo sincronizar en IndexedDB:', err);
  }
}

async function sincronizarDesdeIndexedDBAlIniciar() {
  try {
    const totalEsperado = contarTotalInvitados(MESAS_INICIALES);
    const db = await abrirBaseIndexedDB();
    const registro = await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    db.close();

    if (registro) {
      // Soportar tanto formato nuevo { mesas, updatedAt } como el formato anterior directo
      const rawMesas = registro.mesas ? registro.mesas : registro;
      const idbUpdatedAt = typeof registro.updatedAt === 'number' ? registro.updatedAt : 0;
      const datosIdb = normalizarAOchoMesas(rawMesas);

      if (datosIdb && contarTotalInvitados(datosIdb) === totalEsperado) {
        const usarIdbPorFecha = idbUpdatedAt > ultimaActualizacion;
        const usarIdbPorRescate =
          ultimaActualizacion === 0 &&
          idbUpdatedAt === 0 &&
          contarConfirmadosTotales(datosIdb) > contarConfirmadosTotales(estadoMesas);

        if (usarIdbPorFecha || usarIdbPorRescate) {
          estadoMesas = datosIdb;
          ultimaActualizacion = idbUpdatedAt || Date.now();
          guardarDatosAPruebaDeFallos(false, ultimaActualizacion);
          renderizarTodo();
          return;
        }
      }
    }

    guardarEnIndexedDB(estadoMesas, ultimaActualizacion);
  } catch (_) { }
}

function contarConfirmadosTotales(mapaMesas) {
  let total = 0;
  Object.values(mapaMesas).forEach((m) => {
    total += m.invitados.filter((i) => i.presente).length;
  });
  return total;
}

function guardarDatosAPruebaDeFallos(mostrarNotificacion = true, tsForzado = null) {
  const normalizado = normalizarAOchoMesas(estadoMesas);
  if (!normalizado) return;
  estadoMesas = normalizado;
  ultimaActualizacion = tsForzado !== null ? tsForzado : Date.now();

  const serializado = JSON.stringify(estadoMesas);
  try {
    localStorage.setItem(STORAGE_KEY, serializado);
    localStorage.setItem(STORAGE_BACKUP_KEY, serializado);
    guardarTimestampLocal(ultimaActualizacion);
    storageStatusBadge.textContent = '🛡️ Guardado automático activo';
  } catch (err) {
    console.error('Error en localStorage:', err);
    storageStatusBadge.textContent = '⚠️ Guardado en memoria alterna';
  }

  guardarEnIndexedDB(estadoMesas, ultimaActualizacion);

  if (mostrarNotificacion) {
    mostrarToast('✅ Guardado correctamente');
  }
}

function mostrarToast(texto, duracionMs = 2600) {
  saveToast.textContent = texto;
  saveToast.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    saveToast.classList.add('hidden');
  }, duracionMs);
}

if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().then((concedido) => {
    if (concedido) {
      storageStatusBadge.textContent = '🛡️ Memoria protegida activa';
    }
  });
}

function hayModalAbierto() {
  return (
    !confirmModal.classList.contains('hidden') ||
    !qrModal.classList.contains('hidden') ||
    !unknownQrModal.classList.contains('hidden') ||
    !settingsModal.classList.contains('hidden') ||
    !resetModal.classList.contains('hidden')
  );
}

window.addEventListener('pagehide', () => {
  detenerCamara();
  guardarDatosAPruebaDeFallos(false, ultimaActualizacion);
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    detenerCamara();
    guardarDatosAPruebaDeFallos(false, ultimaActualizacion);
  } else if (
    document.visibilityState === 'visible' &&
    !scannerView.classList.contains('hidden') &&
    !camaraPausadaManualmente &&
    !hayModalAbierto()
  ) {
    iniciarCamara();
  }
});

/* ==========================================================================
   SONIDO Y VIBRACIÓN (CON AUDIO CONTEXT REUTILIZABLE)
   ========================================================================== */

function emitirConfirmacionSonora() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxGlobal || audioCtxGlobal.state === 'closed') {
      audioCtxGlobal = new AudioCtx();
    }
    if (audioCtxGlobal.state === 'suspended') {
      audioCtxGlobal.resume();
    }

    const osc = audioCtxGlobal.createOscillator();
    const gain = audioCtxGlobal.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, audioCtxGlobal.currentTime);
    gain.gain.setValueAtTime(0.14, audioCtxGlobal.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtxGlobal.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(audioCtxGlobal.destination);
    osc.start();
    osc.stop(audioCtxGlobal.currentTime + 0.14);
  } catch (_) { }

  if (navigator.vibrate) {
    navigator.vibrate(100);
  }
}

/* ==========================================================================
   SISTEMA DE DOBLE CONFIRMACIÓN
   ========================================================================== */

function abrirModalConfirmacion({ icono, titulo, mensajeHtml, textoAceptar, esDestructivo = false, onAceptar }) {
  confirmModalIcon.textContent = icono;
  confirmModalTitle.textContent = titulo;
  confirmModalMessage.innerHTML = mensajeHtml;
  btnConfirmAccept.textContent = textoAceptar;
  btnConfirmAccept.classList.toggle('uncheck-mode', esDestructivo);
  accionConfirmacionPendiente = onAceptar;
  confirmModal.classList.remove('hidden');
}

function cerrarModalConfirmacion() {
  accionConfirmacionPendiente = null;
  confirmModal.classList.add('hidden');
}

function solicitarConfirmacionInvitado(numMesa, invitado, referencia = '') {
  const mesa = estadoMesas[numMesa];
  if (!mesa) return;

  // Si ya llegó y NO está activo el modo corrección, guiar amablemente al usuario
  if (invitado.presente && !modoEdicion) {
    const horaTxt = invitado.hora ? ` (${invitado.hora})` : '';
    mostrarToast(`✅ ${invitado.nombre} ya llegó${horaTxt}. Para desmarcar, toca "Corregir error" arriba.`, 3500);
    btnToggleEdit.classList.remove('hint-pulse');
    void btnToggleEdit.offsetWidth;
    btnToggleEdit.classList.add('hint-pulse');
    return;
  }

  const nombreSeguro = escaparHtml(invitado.nombre);
  const refHtml = referencia ? `<br><small>(${escaparHtml(referencia)})</small>` : '';

  if (!invitado.presente) {
    abrirModalConfirmacion({
      icono: '✅',
      titulo: 'Confirmar llegada',
      mensajeHtml: `¿Ya llegó <strong>${nombreSeguro}</strong>${refHtml}<br>en la <strong>Mesa ${numMesa}</strong>?`,
      textoAceptar: 'Sí, ya llegó',
      esDestructivo: false,
      onAceptar: () => {
        invitado.presente = true;
        invitado.hora = `Llegó ${obtenerHoraActual()}`;
        emitirConfirmacionSonora();
        guardarDatosAPruebaDeFallos(true);
        renderizarTodo();
      }
    });
  } else {
    const horaSeguro = invitado.hora ? ` (${escaparHtml(invitado.hora)})` : '';
    abrirModalConfirmacion({
      icono: '↩️',
      titulo: 'Quitar marca de llegada',
      mensajeHtml: `<strong>${nombreSeguro}</strong>${refHtml} ya estaba marcado${horaSeguro}.<br><br>¿Quieres regresarlo a "Falta por llegar"?`,
      textoAceptar: 'Sí, quitar marca',
      esDestructivo: true,
      onAceptar: () => {
        invitado.presente = false;
        invitado.hora = null;
        guardarDatosAPruebaDeFallos(true);
        renderizarTodo();
      }
    });
  }
}

btnConfirmAllTable.addEventListener('click', () => {
  const datosMesa = estadoMesas[mesaActual];
  const faltantes = datosMesa.invitados.filter((i) => !i.presente);

  if (faltantes.length === 0) {
    mostrarToast(`✅ Todos en la Mesa ${mesaActual} ya llegaron`);
    return;
  }

  abrirModalConfirmacion({
    icono: '👥',
    titulo: `Confirmar toda la Mesa ${mesaActual}`,
    mensajeHtml: `¿Ya llegaron los <strong>${faltantes.length} invitados que faltan</strong> de la <strong>Mesa ${mesaActual}</strong>?`,
    textoAceptar: 'Sí, todos llegaron',
    esDestructivo: false,
    onAceptar: () => {
      const hora = obtenerHoraActual();
      datosMesa.invitados.forEach((inv) => {
        if (!inv.presente) {
          inv.presente = true;
          inv.hora = `Llegó ${hora}`;
        }
      });
      emitirConfirmacionSonora();
      guardarDatosAPruebaDeFallos(true);
      renderizarTodo();
    }
  });
});

btnConfirmCancel.addEventListener('click', cerrarModalConfirmacion);

btnConfirmAccept.addEventListener('click', () => {
  const accion = accionConfirmacionPendiente;
  cerrarModalConfirmacion();
  if (typeof accion === 'function') {
    accion();
  }
});

confirmModal.addEventListener('click', (e) => {
  if (e.target === confirmModal) {
    cerrarModalConfirmacion();
  }
});

/* ==========================================================================
   LECTURA Y MAPEO DE CÓDIGOS QR (CARPETA qr/ DEL 1 AL 8)
   ========================================================================== */

function cargarMapaQr() {
  try {
    const guardado = localStorage.getItem(QR_MAP_KEY);
    if (guardado) return JSON.parse(guardado);
  } catch (_) { }
  return {};
}

function guardarMapaQr() {
  try {
    localStorage.setItem(QR_MAP_KEY, JSON.stringify(mapaQrMesas));
  } catch (_) { }
}

function configurarImagenQr(imgElement, numMesa) {
  const rutasAlternativas = [
    `qr/${numMesa}.png`,
    `qr/${numMesa}.jpg`,
    `qr/${numMesa}.jpeg`,
    `resultado/${numMesa}.png`,
    `${numMesa}.png`
  ];
  let intento = 0;

  imgElement.onerror = function () {
    intento++;
    if (intento < rutasAlternativas.length) {
      imgElement.src = rutasAlternativas[intento];
    }
  };
  imgElement.src = rutasAlternativas[0];
}

async function indexarImagenesQrLocales() {
  if (typeof jsQR === 'undefined') return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  for (let num = 1; num <= TOTAL_MESAS; num++) {
    try {
      const textoDecodificado = await decodificarImagenUrl(`qr/${num}.png`, canvas, ctx);
      if (textoDecodificado && !QR_PREDEFINIDOS[textoDecodificado.trim()]) {
        mapaQrMesas[textoDecodificado.trim()] = num;
      }
    } catch (_) { }
  }
  guardarMapaQr();
}

function decodificarImagenUrl(url, canvas, ctx) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);
      resolve(code ? code.data : null);
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function resolverMesaDesdeTextoQr(textoRaw) {
  if (!textoRaw) return null;
  const limpio = textoRaw.trim();

  if (QR_PREDEFINIDOS[limpio]) {
    return QR_PREDEFINIDOS[limpio];
  }

  if (mapaQrMesas[limpio]) {
    const mapeada = Number(mapaQrMesas[limpio]);
    if (mapeada >= 1 && mapeada <= TOTAL_MESAS) return mapeada;
  }

  if (/^[1-8]$/.test(limpio)) {
    return Number(limpio);
  }

  const matchEspecifico = limpio.match(/(?:mesa|resultado|qr|table|id|m)[\s\/=:_#-]*0*([1-8])(?:\.(?:png|jpg|jpeg)|\b|$)/i);
  if (matchEspecifico) {
    return Number(matchEspecifico[1]);
  }

  const matchNumero = limpio.match(/(?:^|\D)0*([1-8])(?:\D|$)/);
  if (matchNumero) {
    return Number(matchNumero[1]);
  }

  return null;
}

function mostrarModalQrDesconocido(textoQr, veniaDeCamaraEnVivo) {
  qrDesconocidoPendiente = textoQr.trim();
  reanudarCamaraAlCerrarModalQr = veniaDeCamaraEnVivo;
  unknownQrText.textContent = qrDesconocidoPendiente;

  unknownQrTablesGrid.innerHTML = '';
  for (let num = 1; num <= TOTAL_MESAS; num++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-assign-table';
    btn.textContent = `Mesa ${num}`;
    btn.addEventListener('click', () => {
      mapaQrMesas[qrDesconocidoPendiente] = num;
      guardarMapaQr();
      qrDesconocidoPendiente = null;
      reanudarCamaraAlCerrarModalQr = false;
      unknownQrModal.classList.add('hidden');
      emitirConfirmacionSonora();
      detenerCamara();
      abrirMesa(num, true);
    });
    unknownQrTablesGrid.appendChild(btn);
  }

  unknownQrModal.classList.remove('hidden');
}

function cerrarModalQrDesconocido() {
  unknownQrModal.classList.add('hidden');
  qrDesconocidoPendiente = null;
  if (reanudarCamaraAlCerrarModalQr && escaneando) {
    ultimoEscaneoMs = performance.now() + 600;
    animFrameId = requestAnimationFrame(escanearCuadroVideo);
  }
  reanudarCamaraAlCerrarModalQr = false;
}

btnUnknownQrCancel.addEventListener('click', cerrarModalQrDesconocido);
unknownQrModal.addEventListener('click', (e) => {
  if (e.target === unknownQrModal) cerrarModalQrDesconocido();
});

function procesarQrDetectado(textoQr, veniaDeCamaraEnVivo = false) {
  const numMesa = resolverMesaDesdeTextoQr(textoQr);

  if (!numMesa) {
    mostrarModalQrDesconocido(textoQr, veniaDeCamaraEnVivo);
    return;
  }

  emitirConfirmacionSonora();
  detenerCamara();
  abrirMesa(numMesa, true);
}

/* ==========================================================================
   NAVEGACIÓN Y CÁMARA QR (SIEMPRE VISIBLE EN INICIO)
   ========================================================================== */

function abrirMesa(numMesa, desdeQr = false) {
  if (!estadoMesas[numMesa]) return;
  mesaActual = Number(numMesa);

  detenerCamara();

  // Resetear modo corrección y filtro al abrir una mesa
  establecerModoEdicion(false);
  establecerFiltro('all');

  scannerView.classList.add('hidden');
  resultView.classList.remove('hidden');

  scanPill.textContent = desdeQr ? `✅ QR Mesa ${mesaActual}` : `📍 Mesa ${mesaActual}`;
  renderizarTodo();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function volverAlEscaner() {
  establecerModoEdicion(false);
  resultView.classList.add('hidden');
  scannerView.classList.remove('hidden');
  renderizarTodo();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Encender la cámara automáticamente al regresar al inicio
  camaraPausadaManualmente = false;
  iniciarCamara();
}

async function iniciarCamara() {
  if (escaneando || iniciandoCamara) return;
  if (scannerView.classList.contains('hidden')) return;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    cameraStatusText.textContent = 'Tu navegador no permite cámara en vivo. Toca "Tomar foto al código" abajo.';
    cameraLivePill.textContent = 'Solo foto';
    cameraLivePill.classList.remove('live');
    return;
  }

  iniciandoCamara = true;
  cancelarInicioCamara = false;

  try {
    cameraStatusText.textContent = 'Encendiendo cámara...';
    cameraLivePill.textContent = 'Activando...';
    cameraLivePill.classList.remove('live');

    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' } },
      audio: false
    });

    // Si mientras pedíamos permiso se cerró o cambió de vista, detener de inmediato
    if (cancelarInicioCamara || scannerView.classList.contains('hidden')) {
      stream.getTracks().forEach((track) => track.stop());
      iniciandoCamara = false;
      return;
    }

    videoStream = stream;
    qrVideo.srcObject = videoStream;
    qrVideo.setAttribute('playsinline', 'true');
    await qrVideo.play();

    escaneando = true;
    iniciandoCamara = false;
    camaraPausadaManualmente = false;

    cameraPlaceholder.classList.add('hidden');
    cameraLivePill.textContent = '● Activa';
    cameraLivePill.classList.add('live');
    btnToggleCamera.textContent = '⏹️ Pausar cámara';
    btnToggleCamera.classList.add('stop-mode');

    escanearCuadroVideo();
  } catch (err) {
    console.warn('Cámara directa no disponible:', err);
    iniciandoCamara = false;
    detenerCamara('Toca aquí o en "Encender cámara" para activar el escáner');
  }
}

function detenerCamara(mensaje = 'Cámara pausada. Toca aquí para encenderla') {
  cancelarInicioCamara = true;
  escaneando = false;
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }
  if (videoStream) {
    videoStream.getTracks().forEach((track) => track.stop());
    videoStream = null;
  }
  qrVideo.srcObject = null;
  cameraPlaceholder.classList.remove('hidden');
  cameraStatusText.textContent = mensaje;
  cameraLivePill.textContent = 'Pausada';
  cameraLivePill.classList.remove('live');
  btnToggleCamera.textContent = '📷 Encender cámara';
  btnToggleCamera.classList.remove('stop-mode');
}

function escanearCuadroVideo(ahora = 0) {
  if (!escaneando) return;

  // Limitar a ~12 fps y escalar a máx 640px para cuidar CPU y batería
  if (qrVideo.readyState === qrVideo.HAVE_ENOUGH_DATA && ahora - ultimoEscaneoMs >= 80) {
    ultimoEscaneoMs = ahora;
    const vw = qrVideo.videoWidth;
    const vh = qrVideo.videoHeight;

    if (vw > 0 && vh > 0) {
      const escala = Math.min(1, 640 / Math.max(vw, vh));
      const w = Math.max(1, Math.round(vw * escala));
      const h = Math.max(1, Math.round(vh * escala));

      const ctx = qrCanvas.getContext('2d', { willReadFrequently: true });
      qrCanvas.width = w;
      qrCanvas.height = h;
      ctx.drawImage(qrVideo, 0, 0, w, h);

      if (typeof jsQR !== 'undefined') {
        const imageData = ctx.getImageData(0, 0, w, h);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'dontInvert'
        });

        if (code && code.data) {
          procesarQrDetectado(code.data, true);
          return;
        }
      }
    }
  }

  animFrameId = requestAnimationFrame(escanearCuadroVideo);
}

qrFileInput.addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const escala = Math.min(1, 1024 / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * escala));
      const h = Math.max(1, Math.round(img.height * escala));

      const ctx = qrCanvas.getContext('2d', { willReadFrequently: true });
      qrCanvas.width = w;
      qrCanvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);

      if (typeof jsQR !== 'undefined') {
        const imageData = ctx.getImageData(0, 0, w, h);
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        if (code && code.data) {
          procesarQrDetectado(code.data, false);
        } else {
          mostrarToast('⚠️ No se detectó ningún código QR. Acerca más la foto e intenta de nuevo.', 3500);
        }
      }
    };
    img.onerror = () => {
      mostrarToast('⚠️ No se pudo leer la foto seleccionada.', 3000);
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
  qrFileInput.value = '';
});

btnToggleCamera.addEventListener('click', () => {
  if (escaneando) {
    camaraPausadaManualmente = true;
    detenerCamara();
  } else {
    camaraPausadaManualmente = false;
    iniciarCamara();
  }
});

// Tocar directamente el cuadro de la cámara la enciende si está pausada
cameraPlaceholder.addEventListener('click', () => {
  if (!escaneando) {
    camaraPausadaManualmente = false;
    iniciarCamara();
  }
});

cameraPlaceholder.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && !escaneando) {
    e.preventDefault();
    camaraPausadaManualmente = false;
    iniciarCamara();
  }
});

btnBackToScan.addEventListener('click', () => {
  volverAlEscaner();
});

/* ==========================================================================
   RENDERIZADO DE LAS 8 MESAS E INVITADOS
   ========================================================================== */

function renderizarPestanas() {
  tableTabs.innerHTML = '';

  for (let num = 1; num <= TOTAL_MESAS; num++) {
    const mesa = estadoMesas[num];
    const presentes = mesa.invitados.filter((i) => i.presente).length;
    const total = mesa.invitados.length;
    const faltan = total - presentes;
    const completa = total > 0 && faltan === 0;
    const porcentaje = total > 0 ? Math.round((presentes / total) * 100) : 0;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tab-btn ${completa ? 'table-complete' : presentes > 0 ? 'table-partial' : ''}`;

    const estadoTexto = completa
      ? '✓ ¡Mesa completa!'
      : faltan === 1
        ? 'Falta 1 invitado'
        : `Faltan ${faltan} invitados`;

    btn.innerHTML = `
      <div class="tab-btn-top">
        <span class="tab-btn-title">Mesa ${num}</span>
        <span class="tab-btn-count">${presentes}/${total}</span>
      </div>
      <span class="tab-btn-status">${estadoTexto}</span>
      <div class="tab-btn-bar">
        <div class="tab-btn-bar-fill" style="width: ${porcentaje}%"></div>
      </div>
    `;

    btn.addEventListener('click', () => {
      abrirMesa(num, false);
    });
    tableTabs.appendChild(btn);
  }
}

function establecerFiltro(nuevoFiltro) {
  filtroInvitados = nuevoFiltro;
  filterChips.forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.filter === filtroInvitados);
  });
}

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    establecerFiltro(chip.dataset.filter);
    renderizarMesaActual();
  });
});

function establecerModoEdicion(activo) {
  modoEdicion = activo;
  btnToggleEdit.textContent = modoEdicion ? '✅ Listo' : '↩️ Corregir error';
  btnToggleEdit.classList.toggle('edit-active', modoEdicion);
  editModeBanner.classList.toggle('hidden', !modoEdicion);
}

btnToggleEdit.addEventListener('click', () => {
  const presentes = estadoMesas[mesaActual].invitados.filter((i) => i.presente).length;
  if (!modoEdicion && presentes === 0) {
    mostrarToast('Todavía no hay invitados marcados en esta mesa.');
    return;
  }
  establecerModoEdicion(!modoEdicion);
  renderizarMesaActual();
});

function renderizarMesaActual() {
  const datosMesa = estadoMesas[mesaActual];
  tableTitle.textContent = `Mesa ${datosMesa.numero}`;

  const presentes = datosMesa.invitados.filter((i) => i.presente).length;
  const total = datosMesa.invitados.length;
  const faltantes = total - presentes;

  tableCounter.textContent =
    faltantes === 0
      ? `¡Los ${total} invitados ya llegaron!`
      : `${presentes} de ${total} llegaron · Faltan ${faltantes}`;

  const porcentajeMesa = total > 0 ? Math.round((presentes / total) * 100) : 0;
  tableProgressBar.style.width = `${porcentajeMesa}%`;

  // Actualizar contadores de filtros
  filterAll.textContent = `Todos (${total})`;
  filterPending.textContent = `Faltan (${faltantes})`;
  filterConfirmed.textContent = `Llegaron (${presentes})`;

  configurarImagenQr(tableQrImg, mesaActual);

  guestList.innerHTML = '';

  const invitadosConIndice = datosMesa.invitados.map((inv, idx) => ({
    invitado: inv,
    referencia: obtenerReferenciaAcompanante(datosMesa.invitados, idx)
  }));

  const filtrados = invitadosConIndice.filter(({ invitado }) => {
    if (filtroInvitados === 'pending') return !invitado.presente;
    if (filtroInvitados === 'confirmed') return invitado.presente;
    return true;
  });

  if (filtrados.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'guest-empty-state';
    empty.textContent =
      filtroInvitados === 'pending'
        ? '🎉 ¡Ya llegaron todos los invitados de esta mesa!'
        : 'Todavía no ha llegado ningún invitado en esta mesa.';
    guestList.appendChild(empty);
  } else {
    filtrados.forEach(({ invitado, referencia }) => {
      const li = document.createElement('li');
      const estaConfirmado = invitado.presente;
      const esDesmarcable = estaConfirmado && modoEdicion;

      li.dataset.guestId = invitado.id;
      li.className = `guest-item ${estaConfirmado ? 'checked' : ''} ${esDesmarcable ? 'edit-removable' : ''}`;

      const leftDiv = document.createElement('div');
      leftDiv.className = 'guest-left';

      const checkIcon = document.createElement('div');
      checkIcon.className = 'check-icon';
      checkIcon.innerHTML = `
        <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      `;

      const infoDiv = document.createElement('div');
      infoDiv.className = 'guest-info';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'guest-name';
      nameSpan.textContent = invitado.nombre;
      infoDiv.appendChild(nameSpan);

      if (referencia) {
        const subSpan = document.createElement('span');
        subSpan.className = 'guest-sub';
        subSpan.textContent = referencia;
        infoDiv.appendChild(subSpan);
      }

      if (estaConfirmado && invitado.hora) {
        const timeSpan = document.createElement('span');
        timeSpan.className = 'guest-time';
        timeSpan.textContent = invitado.hora;
        infoDiv.appendChild(timeSpan);
      }

      leftDiv.appendChild(checkIcon);
      leftDiv.appendChild(infoDiv);
      li.appendChild(leftDiv);

      const actionPill = document.createElement('span');
      if (!estaConfirmado) {
        actionPill.className = 'guest-action-pill pending';
        actionPill.textContent = 'Confirmar';
      } else if (esDesmarcable) {
        actionPill.className = 'guest-action-pill remove';
        actionPill.textContent = 'Quitar';
      } else {
        actionPill.className = 'guest-action-pill confirmed';
        actionPill.textContent = '✓ Llegó';
      }
      li.appendChild(actionPill);

      li.addEventListener('click', () => {
        solicitarConfirmacionInvitado(mesaActual, invitado, referencia);
      });

      guestList.appendChild(li);
    });
  }

  btnConfirmAllTable.classList.toggle('hidden', faltantes === 0);
  if (faltantes > 0) {
    btnConfirmAllTable.textContent =
      faltantes === 1
        ? '✓ Confirmar al último invitado que falta'
        : `✓ Confirmar a los ${faltantes} que faltan`;
  }
}

function renderizarEstadisticasGlobales() {
  let totalInvitados = 0;
  let totalPresentes = 0;

  Object.values(estadoMesas).forEach((mesa) => {
    totalInvitados += mesa.invitados.length;
    totalPresentes += mesa.invitados.filter((i) => i.presente).length;
  });

  const faltantes = totalInvitados - totalPresentes;
  globalStats.textContent = `${totalPresentes} de ${totalInvitados} llegaron`;
  globalPendingStats.textContent = faltantes === 0 ? '🎉 ¡Todos llegaron!' : `Faltan ${faltantes}`;
  globalPendingStats.classList.toggle('all-done', faltantes === 0);

  const porcentajeGlobal = totalInvitados > 0 ? Math.round((totalPresentes / totalInvitados) * 100) : 0;
  globalProgressBar.style.width = `${porcentajeGlobal}%`;
}

function renderizarTodo() {
  renderizarPestanas();
  renderizarMesaActual();
  renderizarEstadisticasGlobales();
}

/* ==========================================================================
   BUSCADOR TOLERANTE A ACENTOS CON RESALTADO AUTOMÁTICO
   ========================================================================== */

function cerrarResultadosBusqueda() {
  searchResults.classList.add('hidden');
}

function limpiarBusqueda() {
  searchInput.value = '';
  btnClearSearch.classList.add('hidden');
  cerrarResultadosBusqueda();
}

btnClearSearch.addEventListener('click', () => {
  limpiarBusqueda();
  searchInput.focus();
});

document.addEventListener('click', (e) => {
  if (!searchBarWrapper.contains(e.target)) {
    cerrarResultadosBusqueda();
  }
});

function resaltarInvitadoEnLista(guestId) {
  requestAnimationFrame(() => {
    const fila = guestList.querySelector(`[data-guest-id="${CSS.escape(guestId)}"]`);
    if (fila) {
      fila.scrollIntoView({ behavior: 'smooth', block: 'center' });
      fila.classList.remove('highlight-pulse');
      void fila.offsetWidth;
      fila.classList.add('highlight-pulse');
    }
  });
}

searchInput.addEventListener('input', () => {
  const queryRaw = searchInput.value;
  const query = normalizarTexto(queryRaw);

  btnClearSearch.classList.toggle('hidden', queryRaw.length === 0);

  if (!query) {
    cerrarResultadosBusqueda();
    return;
  }

  const coincidencias = [];
  Object.values(estadoMesas).forEach((mesa) => {
    if (`mesa ${mesa.numero}`.includes(query) || String(mesa.numero) === query) {
      const presentes = mesa.invitados.filter((i) => i.presente).length;
      coincidencias.push({
        mesa: mesa.numero,
        invitado: null,
        referencia: '',
        titulo: `📍 Abrir Mesa ${mesa.numero}`,
        subtitulo: `${presentes} de ${mesa.invitados.length} llegaron`,
        badge: `Mesa ${mesa.numero}`,
        completado: presentes === mesa.invitados.length
      });
    }

    mesa.invitados.forEach((inv, idx) => {
      const ref = obtenerReferenciaAcompanante(mesa.invitados, idx);
      const textoBuscable = normalizarTexto(`${inv.nombre} ${ref}`);
      if (textoBuscable.includes(query)) {
        coincidencias.push({
          mesa: mesa.numero,
          invitado: inv,
          referencia: ref,
          titulo: `${inv.presente ? '✅' : '⭕'} ${inv.nombre}`,
          subtitulo: ref
            ? `${ref} · ${inv.presente ? (inv.hora || 'Ya llegó') : 'Falta por llegar'}`
            : inv.presente
              ? (inv.hora || 'Ya llegó')
              : 'Falta por llegar',
          badge: `Mesa ${mesa.numero}`,
          completado: inv.presente
        });
      }
    });
  });

  searchResults.innerHTML = '';
  if (coincidencias.length === 0) {
    const vacio = document.createElement('div');
    vacio.className = 'search-result-empty';
    vacio.textContent = 'No se encontró ningún invitado o mesa con ese nombre.';
    searchResults.appendChild(vacio);
  } else {
    coincidencias.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-item';

      const mainDiv = document.createElement('div');
      mainDiv.className = 'search-result-main';

      const titleSpan = document.createElement('span');
      titleSpan.textContent = item.titulo;
      mainDiv.appendChild(titleSpan);

      const subSpan = document.createElement('span');
      subSpan.className = 'search-result-sub';
      subSpan.textContent = item.subtitulo;
      mainDiv.appendChild(subSpan);

      const badgeSpan = document.createElement('span');
      badgeSpan.className = `search-result-badge ${item.completado ? 'done' : ''}`;
      badgeSpan.textContent = item.badge;

      btn.appendChild(mainDiv);
      btn.appendChild(badgeSpan);

      btn.addEventListener('click', () => {
        limpiarBusqueda();
        abrirMesa(item.mesa, false);
        if (item.invitado) {
          resaltarInvitadoEnLista(item.invitado.id);
          solicitarConfirmacionInvitado(item.mesa, item.invitado, item.referencia);
        }
      });

      searchResults.appendChild(btn);
    });
  }

  searchResults.classList.remove('hidden');
});

/* ==========================================================================
   OPCIONES AVANZADAS: EXPORTAR, IMPORTAR Y REINICIAR
   ========================================================================== */

btnOpenSettings.addEventListener('click', () => {
  settingsModal.classList.remove('hidden');
});

btnCloseSettings.addEventListener('click', () => {
  settingsModal.classList.add('hidden');
});

settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) {
    settingsModal.classList.add('hidden');
  }
});

btnExportBackup.addEventListener('click', async () => {
  const fecha = new Date().toISOString().slice(0, 10);
  const nombreArchivo = `respaldo-ximbal-8mesas-${fecha}.json`;
  const dataStr = JSON.stringify(estadoMesas, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });

  // Si el celular soporta compartir archivos (ej. WhatsApp), ofrecerlo primero
  try {
    if (navigator.share && navigator.canShare) {
      const archivo = new File([blob], nombreArchivo, { type: 'application/json' });
      if (navigator.canShare({ files: [archivo] })) {
        await navigator.share({
          title: 'Respaldo Ximbal - Control de Mesas',
          text: 'Copia de seguridad de asistencia del evento Ximbal.',
          files: [archivo]
        });
        mostrarToast('💾 Respaldo compartido correctamente');
        return;
      }
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
  }

  // Fallback clásico: descarga directa
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombreArchivo;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  mostrarToast('💾 Archivo de respaldo descargado');
});

importBackupInput.addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const importado = normalizarAOchoMesas(JSON.parse(reader.result));
      if (!importado) {
        mostrarToast('⚠️ Ese archivo no es un respaldo válido de Ximbal.', 3500);
        return;
      }

      const confirmadosRespaldo = contarConfirmadosTotales(importado);
      settingsModal.classList.add('hidden');

      abrirModalConfirmacion({
        icono: '📂',
        titulo: '¿Cargar respaldo?',
        mensajeHtml: `Este respaldo tiene <strong>${confirmadosRespaldo} invitados confirmados</strong>.<br><br>Reemplazará los datos actuales de este teléfono.`,
        textoAceptar: 'Sí, cargar respaldo',
        esDestructivo: false,
        onAceptar: () => {
          estadoMesas = importado;
          guardarDatosAPruebaDeFallos(false);
          renderizarTodo();
          mostrarToast('✅ Respaldo cargado con éxito');
        }
      });
    } catch (_) {
      mostrarToast('⚠️ No se pudo leer el archivo seleccionado.', 3200);
    }
  };
  reader.readAsText(file);
  importBackupInput.value = '';
});

qrContainer.addEventListener('click', () => {
  modalTableTitle.textContent = `Mesa ${mesaActual}`;
  configurarImagenQr(modalQrImg, mesaActual);
  qrModal.classList.remove('hidden');
});

btnCloseModal.addEventListener('click', () => {
  qrModal.classList.add('hidden');
});

qrModal.addEventListener('click', (e) => {
  if (e.target === qrModal) {
    qrModal.classList.add('hidden');
  }
});

/* ==========================================================================
   REINICIO TOTAL CON CONTRASEÑA DE SEGURIDAD
   ========================================================================== */

btnResetAll.addEventListener('click', () => {
  settingsModal.classList.add('hidden');
  resetPasswordInput.value = '';
  resetError.classList.add('hidden');
  resetModal.classList.remove('hidden');
  setTimeout(() => resetPasswordInput.focus(), 150);
});

function cerrarModalReset() {
  resetModal.classList.add('hidden');
  resetPasswordInput.value = '';
  resetError.classList.add('hidden');
}

btnResetCancel.addEventListener('click', cerrarModalReset);

resetModal.addEventListener('click', (e) => {
  if (e.target === resetModal) {
    cerrarModalReset();
  }
});

btnResetConfirm.addEventListener('click', () => {
  if (resetPasswordInput.value === RESET_PASSWORD) {
    estadoMesas = JSON.parse(JSON.stringify(MESAS_INICIALES));
    mapaQrMesas = {};

    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_BACKUP_KEY);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      localStorage.removeItem(QR_MAP_KEY);
    } catch (_) { }

    guardarDatosAPruebaDeFallos(false);

    volverAlEscaner();
    cerrarModalReset();
    mostrarToast('🔄 Todo reiniciado correctamente');
  } else {
    resetError.classList.remove('hidden');
    resetPasswordInput.value = '';
    resetPasswordInput.focus();
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
  }
});

resetPasswordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    btnResetConfirm.click();
  }
});

// Cerrar modales con tecla Escape (útil en PC/tablets con teclado)
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!confirmModal.classList.contains('hidden')) cerrarModalConfirmacion();
  else if (!qrModal.classList.contains('hidden')) qrModal.classList.add('hidden');
  else if (!unknownQrModal.classList.contains('hidden')) cerrarModalQrDesconocido();
  else if (!settingsModal.classList.contains('hidden')) settingsModal.classList.add('hidden');
  else if (!resetModal.classList.contains('hidden')) cerrarModalReset();
});

/* ==========================================================================
   REGISTRO DE SERVICE WORKER Y URL PARAMS
   ========================================================================== */

function verificarParametroUrl() {
  const params = new URLSearchParams(window.location.search);
  const mesaParam = params.get('mesa') || window.location.hash.replace(/\D/g, '');
  const num = Number(mesaParam);
  if (num >= 1 && num <= TOTAL_MESAS) {
    abrirMesa(num, true);
    return true;
  }
  return false;
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.log('Service Worker:', err);
    });
  });
}

// Inicialización completa
inicializarLogoPersonalizado();
renderizarTodo();
sincronizarDesdeIndexedDBAlIniciar();
indexarImagenesQrLocales();
const abrioMesaPorUrl = verificarParametroUrl();
if (!abrioMesaPorUrl) {
  iniciarCamara();
}