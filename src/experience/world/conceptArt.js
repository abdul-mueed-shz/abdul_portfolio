import { palette } from '../palette.js'

const FONT_DISPLAY = '"Archivo", "Helvetica Neue", Arial, sans-serif'
const FONT_MONO = '"Geist Mono", ui-monospace, monospace'
const FONT_SERIF = '"Instrument Serif", Georgia, serif'

function canvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  return [c, c.getContext('2d')]
}

/** Conceptual illustration retained as an artwork example for a future project exhibit. */
function workspaceConcept() {
  const [c, g] = canvas(1440, 960)
  const bg = g.createLinearGradient(0, 0, 1440, 960)
  bg.addColorStop(0, '#1b2920'); bg.addColorStop(1, '#121314')
  g.fillStyle = bg; g.fillRect(0, 0, 1440, 960)
  g.strokeStyle = 'rgba(47, 180, 99, 0.18)'; g.lineWidth = 1
  for (let x = 0; x < 1440; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 960); g.stroke() }
  // three-pane workspace
  const panes = [[90, 150, 300, 690], [420, 150, 600, 690], [1050, 150, 300, 690]]
  for (const [x, y, w, h] of panes) {
    g.fillStyle = 'rgba(47, 180, 99, 0.035)'; g.fillRect(x, y, w, h)
    g.strokeStyle = 'rgba(47, 180, 99, 0.28)'; g.strokeRect(x + 0.5, y + 0.5, w, h)
  }
  g.font = `400 20px ${FONT_MONO}`; g.fillStyle = 'rgba(213, 232, 220, 0.7)'
  g.fillText('CHANNELS', 112, 190); g.fillText('CONVERSATION', 442, 190); g.fillText('CONTEXT', 1072, 190)
  const ch = ['Social', 'Messaging', 'Voice', 'Social', 'Messaging']
  ch.forEach((name, i) => {
    const y = 240 + i * 108
    g.fillStyle = i === 2 ? palette.amber : palette.gold
    g.beginPath(); g.arc(134, y + 22, 14, 0, Math.PI * 2); g.fill()
    g.fillStyle = 'rgba(247, 238, 223, 0.85)'; g.font = `400 26px ${FONT_DISPLAY}`; g.fillText(name, 166, y + 31)
    g.fillStyle = 'rgba(47, 180, 99, 0.28)'; g.fillRect(166, y + 48, 150 - i * 12, 6)
  })
  // conversation bubbles
  const bubbles = [[0, 260, 0.56], [1, 350, 0.42], [0, 440, 0.66], [1, 540, 0.36], [0, 630, 0.5], [1, 720, 0.6]]
  for (const [right, y, f] of bubbles) {
    const w = 560 * f
    const x = right ? 420 + 600 - 24 - w : 444
    g.fillStyle = right ? 'rgba(47, 180, 99, 0.22)' : 'rgba(224, 24, 27, 0.12)'
    g.beginPath(); g.roundRect(x, y, w, 58, 14); g.fill()
    g.fillStyle = 'rgba(247, 238, 223, 0.35)'; g.fillRect(x + 22, y + 24, w * 0.6, 8)
  }
  // real-time event stream
  g.strokeStyle = palette.amber; g.lineWidth = 2
  g.beginPath(); g.moveTo(420, 800); for (let x = 0; x <= 600; x += 6) g.lineTo(420 + x, 800 - Math.abs(Math.sin(x * 0.045)) * 26 * (0.4 + 0.6 * Math.sin(x * 0.011) ** 2)); g.stroke()
  // context lines
  for (let i = 0; i < 9; i++) {
    g.fillStyle = 'rgba(247, 238, 223, 0.14)'; g.fillRect(1074, 240 + i * 62, 230 - (i % 3) * 50, 8)
    g.fillStyle = 'rgba(47, 180, 99, 0.4)'; g.fillRect(1074, 256 + i * 62, 90, 5)
  }
  g.fillStyle = palette.ivory; g.font = `400 64px ${FONT_SERIF}`; g.fillText('Agent Workspace', 90, 100)
  g.font = `400 20px ${FONT_MONO}`; g.fillStyle = palette.amber; g.fillText('● LIVE', 1270, 100)
  g.fillStyle = 'rgba(213, 232, 220, 0.75)'; g.fillText('CONCEPTUAL ILLUSTRATION — NOT THE PRODUCTION INTERFACE', 90, 900)
  return c
}

/** Original conceptual illustration of the attendance portal: a card, a face, a gate. No product screens. */
function attendanceConcept() {
  const [c, g] = canvas(1440, 960)
  g.fillStyle = palette.espresso; g.fillRect(0, 0, 1440, 960)
  g.fillStyle = palette.ivory; g.font = `400 124px ${FONT_SERIF}`
  g.fillText('A card, a face, a gate.', 100, 206)
  g.lineCap = 'round'; g.lineJoin = 'round'
  // RFID card and its field
  g.fillStyle = palette.cocoa; g.beginPath(); g.roundRect(110, 470, 270, 176, 20); g.fill()
  g.fillStyle = palette.gold; g.beginPath(); g.roundRect(140, 510, 52, 40, 8); g.fill()
  g.fillStyle = 'rgba(47, 180, 99, 0.5)'; g.fillRect(140, 594, 130, 8); g.fillRect(140, 614, 84, 8)
  g.strokeStyle = palette.amber; g.lineWidth = 9
  for (let k = 0; k < 3; k++) { g.globalAlpha = 1 - k * 0.27; g.beginPath(); g.arc(384, 558, 42 + k * 34, -0.62, 0.62); g.stroke() }
  g.globalAlpha = 1
  // face as a field of measured points inside a scan frame
  const fx = 720, fy = 560
  for (let r = -9; r <= 9; r++) for (let k = -7; k <= 7; k++) {
    const x = k * 17, y = r * 17
    const w = y > 0 ? 104 - y * 0.32 : 104
    if ((x / w) ** 2 + (y / 154) ** 2 > 1) continue
    const eye = Math.hypot(Math.abs(x) - 42, y + 24) < 17, mouth = Math.abs(y - 72) < 9 && Math.abs(x) < 40, nose = Math.abs(x) < 9 && y > -18 && y < 36
    g.fillStyle = eye || mouth || nose ? palette.amber : 'rgba(47, 180, 99, 0.34)'
    g.beginPath(); g.arc(fx + x, fy + y, eye || mouth || nose ? 6.4 : 3.6, 0, Math.PI * 2); g.fill()
  }
  g.strokeStyle = palette.cocoa; g.lineWidth = 7
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const x = fx + sx * 158, y = fy + sy * 196
    g.beginPath(); g.moveTo(x, y - sy * 54); g.lineTo(x, y); g.lineTo(x - sx * 54, y); g.stroke()
  }
  g.strokeStyle = palette.amber; g.lineWidth = 5; g.beginPath(); g.moveTo(fx - 158, fy + 24); g.lineTo(fx + 158, fy + 24); g.stroke()
  // turnstile
  g.fillStyle = palette.cocoa; g.beginPath(); g.roundRect(1196, 440, 96, 316, 18); g.fill()
  g.strokeStyle = palette.espresso; g.lineWidth = 17
  for (const a of [Math.PI, Math.PI * 0.72, Math.PI * 1.28]) { g.beginPath(); g.moveTo(1212, 520); g.lineTo(1212 + Math.cos(a) * 172, 520 - Math.sin(a) * 172); g.stroke() }
  g.fillStyle = palette.gold; g.beginPath(); g.arc(1212, 520, 24, 0, Math.PI * 2); g.fill()
  g.fillStyle = palette.amber; g.beginPath(); g.arc(1244, 474, 9, 0, Math.PI * 2); g.fill()
  g.fillStyle = 'rgba(47, 180, 99, 0.3)'; g.fillRect(104, 794, 1232, 2)
  g.font = `400 20px ${FONT_MONO}`; g.fillStyle = palette.gold
  g.fillText('RFID', 110, 840); g.fillText('FACE SCAN', 562, 840); g.fillText('TURNSTILE', 1040, 840)
  g.fillText('CONCEPTUAL ILLUSTRATION — NO PRODUCT SCREENS SHOWN', 104, 904)
  return c
}

const productConcepts = {
  orderlab: { brand: 'ORDERLAB', title: 'Procurement overview', label: 'SUPPLY NETWORK', metrics: [['OPEN ORDERS', '1,284'], ['SUPPLIERS', '86'], ['FULFILMENT', '98.4%']], rows: ['Purchase orders', 'Supplier activity', 'Warehouse sync'] },
  oscgrid: { brand: 'GRIDML', title: 'Oscillogram analysis', label: 'POWER GRID · EVENT CLASSIFICATION', metrics: [['RECORDINGS', '50,000+'], ['LABELLED', '480'], ['MODELS', '04']], wave: true },
  rcbt: { brand: 'rCBT', title: 'Examination operations', label: 'LIVE ASSESSMENT', metrics: [['CANDIDATES', '1,248'], ['IN PROGRESS', '86'], ['SUBMITTED', '1,162']], rows: ['Candidate monitoring', 'Assessment sessions', 'Marking queue'] },
  rtestgen: { brand: 'rTestGen', title: 'Assessment authoring', label: 'QUESTION BANK', metrics: [['ITEMS', '2,408'], ['LANGUAGES', '05'], ['PAPERS', '32']], rows: ['Learning outcomes', 'Question review', 'Paper assembly'] },
  radmin: { brand: 'rAdmin', title: 'Access administration', label: 'CONTROL CENTRE', metrics: [['ACTIVE USERS', '1,284'], ['PENDING', '08'], ['ROLES', '16']], rows: ['Access requests', 'Role assignments', 'Audit activity'] },
  'councily-stackworld': { brand: 'COUNCILY', title: 'Case management', label: 'WORKSPACE OVERVIEW', metrics: [['OPEN CASES', '248'], ['IN REVIEW', '36'], ['TENANTS', '12']], rows: ['Resident services', 'Case activity', 'Team workload'] },
  'incident-mind': { brand: 'INCIDENT MIND', title: 'Incident intelligence', label: 'POSTMORTEM INDEX', metrics: [['INCIDENTS', '184'], ['TAGS', '42'], ['SEARCH', 'READY']], rows: ['Recent postmortems', 'Service signals', 'Follow-up actions'] },
  ezbridge: { brand: 'EZBRIDGE', title: 'Campaign workspace', label: 'BRAND COLLABORATION', metrics: [['CAMPAIGNS', '42'], ['CREATORS', '186'], ['IN REVIEW', '09']], rows: ['Campaign activity', 'Creator profiles', 'Payment status'] },
  'music-metadata-service': { brand: 'MUSIC METADATA', title: 'Catalogue explorer', label: 'MEDIA LIBRARY', metrics: [['RECORDINGS', '8,420'], ['ARTISTS', '1,206'], ['ALBUMS', '938']], rows: ['Recently updated', 'Artist catalogue', 'Metadata quality'] }
}

/** Polished, explicitly conceptual product artwork for projects without supplied screenshots. */
function productDashboardConcept(id) {
  const data = productConcepts[id] || productConcepts.orderlab
  const [c, g] = canvas(1440, 960)
  const bg = g.createLinearGradient(0, 0, 1440, 960)
  bg.addColorStop(0, '#1a211d'); bg.addColorStop(1, palette.espresso)
  g.fillStyle = bg; g.fillRect(0, 0, 1440, 960)
  g.fillStyle = 'rgba(255,255,255,0.025)'; g.fillRect(0, 0, 1440, 82)
  g.font = `500 27px ${FONT_DISPLAY}`; g.fillStyle = palette.ivory; g.fillText(data.brand, 54, 53)
  g.font = `400 15px ${FONT_MONO}`; g.fillStyle = 'rgba(213,232,220,.62)'; g.fillText('PRODUCT WORKSPACE  /  OVERVIEW', 335, 51)
  g.fillStyle = palette.gold; g.beginPath(); g.arc(1372, 42, 7, 0, Math.PI * 2); g.fill()
  g.fillStyle = '#171a18'; g.fillRect(0, 82, 220, 878)
  const nav = ['Overview', 'Workspace', 'Activity', 'Reports', 'Settings']
  nav.forEach((s, i) => {
    const y = 154 + i * 62
    if (i === 0) { g.fillStyle = 'rgba(47,180,99,.13)'; g.fillRect(20, y - 28, 180, 44); g.fillStyle = palette.gold }
    else g.fillStyle = 'rgba(213,232,220,.56)'
    g.font = `400 16px ${FONT_DISPLAY}`; g.fillText(s, 48, y)
    g.fillStyle = i === 0 ? palette.gold : 'rgba(213,232,220,.22)'; g.beginPath(); g.arc(31, y - 5, 3.5, 0, Math.PI * 2); g.fill()
  })
  g.fillStyle = 'rgba(213,232,220,.38)'; g.font = `400 13px ${FONT_MONO}`; g.fillText('CONCEPT UI · NOT A PRODUCT SCREENSHOT', 54, 912)
  g.fillStyle = palette.ivory; g.font = `400 48px ${FONT_SERIF}`; g.fillText(data.title, 270, 160)
  g.fillStyle = palette.gold; g.font = `400 14px ${FONT_MONO}`; g.fillText(data.label, 272, 198)
  const cardY = 236, cardW = 350
  data.metrics.forEach(([label, value], i) => {
    const x = 270 + i * 372
    g.fillStyle = 'rgba(255,255,255,.035)'; g.strokeStyle = 'rgba(47,180,99,.2)'; g.lineWidth = 1
    g.beginPath(); g.roundRect(x, cardY, cardW, 116, 10); g.fill(); g.stroke()
    g.fillStyle = 'rgba(213,232,220,.6)'; g.font = `400 13px ${FONT_MONO}`; g.fillText(label, x + 20, cardY + 34)
    g.fillStyle = palette.ivory; g.font = `400 34px ${FONT_DISPLAY}`; g.fillText(value, x + 20, cardY + 82)
  })
  // Main visualization panel and a side activity panel.
  g.fillStyle = 'rgba(255,255,255,.035)'; g.strokeStyle = 'rgba(47,180,99,.18)'
  g.beginPath(); g.roundRect(270, 386, 740, 410, 10); g.fill(); g.stroke()
  g.beginPath(); g.roundRect(1034, 386, 356, 410, 10); g.fill(); g.stroke()
  g.fillStyle = palette.ivory; g.font = `400 24px ${FONT_DISPLAY}`; g.fillText(data.wave ? 'Signal patterns' : 'Recent activity', 300, 432)
  g.fillStyle = 'rgba(213,232,220,.55)'; g.font = `400 13px ${FONT_MONO}`; g.fillText(data.wave ? 'VOLTAGE · CURRENT · TIME' : 'UPDATED JUST NOW', 300, 460)
  if (data.wave) {
    for (let k = 0; k < 5; k++) {
      const y0 = 524 + k * 48
      g.strokeStyle = 'rgba(213,232,220,.1)'; g.beginPath(); g.moveTo(300, y0); g.lineTo(980, y0); g.stroke()
      g.strokeStyle = k % 2 ? palette.amber : palette.gold; g.lineWidth = 2; g.beginPath()
      for (let x = 0; x <= 670; x += 3) { const y = y0 - Math.sin(x * (0.035 + k * .002) + k) * (8 + k) - (x > 310 && x < 355 ? Math.sin((x - 310) / 45 * Math.PI) * 28 : 0); if (!x) g.moveTo(310 + x, y); else g.lineTo(310 + x, y) }
      g.stroke()
    }
  } else {
    const rows = data.rows || []
    rows.forEach((s, i) => {
      const y = 526 + i * 76
      g.fillStyle = i % 2 ? 'rgba(255,255,255,.025)' : 'rgba(47,180,99,.055)'; g.beginPath(); g.roundRect(300, y - 25, 680, 54, 6); g.fill()
      g.fillStyle = palette.ivory; g.font = `400 17px ${FONT_DISPLAY}`; g.fillText(s, 320, y + 6)
      g.fillStyle = i === 1 ? palette.amber : palette.gold; g.beginPath(); g.arc(944, y + 1, 5, 0, Math.PI * 2); g.fill()
      g.fillStyle = 'rgba(213,232,220,.35)'; g.fillRect(320, y + 18, 210 + (i * 73) % 260, 3)
    })
    g.strokeStyle = 'rgba(47,180,99,.45)'; g.lineWidth = 3; g.beginPath()
    for (let x = 0; x <= 620; x += 8) { const y = 752 - Math.sin(x * .018) * 22 - Math.sin(x * .047) * 7; if (!x) g.moveTo(320 + x, y); else g.lineTo(320 + x, y) }
    g.stroke()
  }
  g.fillStyle = palette.ivory; g.font = `400 20px ${FONT_DISPLAY}`; g.fillText('Workspace signals', 1060, 432)
  for (let i = 0; i < 7; i++) {
    const y = 490 + i * 39
    g.fillStyle = i % 3 === 0 ? palette.amber : palette.gold; g.beginPath(); g.arc(1068, y - 4, 4, 0, Math.PI * 2); g.fill()
    g.fillStyle = 'rgba(213,232,220,.62)'; g.fillRect(1084, y - 10, 248 - (i % 3) * 35, 7)
    g.fillStyle = 'rgba(213,232,220,.22)'; g.fillRect(1084, y + 4, 164, 4)
  }
  return c
}

/** Canvas for a project's conceptual illustration (used by WebGL exhibits and case-study pages). */
export function drawConcept(id) {
  return productConcepts[id] ? productDashboardConcept(id) : id === 'agent-workspace' ? workspaceConcept() : attendanceConcept()
}

const cache = {}
export function conceptDataURL(id) {
  return (cache[id] ||= drawConcept(id).toDataURL('image/webp', 0.9))
}
