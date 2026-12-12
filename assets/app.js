const iconLibrary = window.lucide
if (iconLibrary) iconLibrary.createIcons()

const menuToggle = document.querySelector('.menu-toggle')
const mainNav = document.querySelector('.main-nav')
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open')
    menuToggle.setAttribute('aria-expanded', String(isOpen))
    menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>'
    if (iconLibrary) iconLibrary.createIcons()
  })
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open')
    menuToggle.setAttribute('aria-expanded', 'false')
    menuToggle.innerHTML = '<i data-lucide="menu"></i>'
    if (iconLibrary) iconLibrary.createIcons()
  }))
}

const stringInput = document.querySelector('#string-input')
const checkButton = document.querySelector('#check-string')
const simResult = document.querySelector('#sim-result')
const derivation = document.querySelector('#derivation code')

function checkLanguage(value) {
  const normalized = value.trim()
  const isValidAlphabet = /^[ab]*$/.test(normalized)
  const match = normalized.match(/^(a*)(b*)$/)
  const accepted = isValidAlphabet && Boolean(match) && match[1].length === match[2].length
  let steps = 'S'
  if (accepted) {
    const count = match[1].length
    const sequence = ['S']
    for (let i = 1; i <= count; i++) sequence.push('a'.repeat(i) + 'S' + 'b'.repeat(i))
    sequence.push(normalized || 'ε')
    steps = sequence.join(' ⇒ ')
  } else {
    steps = 'Tidak ada derivasi yang sesuai dengan grammar S → aSb | ε.'
  }
  simResult.classList.toggle('invalid', !accepted)
  simResult.querySelector('.result-icon').innerHTML = accepted ? '<i data-lucide="check"></i>' : '<i data-lucide="x"></i>'
  simResult.querySelector('strong').textContent = accepted ? 'String diterima' : 'String ditolak'
  simResult.querySelector('p').textContent = accepted ? (normalized ? `Terdapat ${match[1].length} huruf a dan ${match[2].length} huruf b. Semua a berada sebelum b.` : 'String kosong diterima oleh aturan S → ε.') : !isValidAlphabet ? 'Gunakan hanya karakter a dan b.' : !match ? 'Urutan tidak sesuai. Semua a harus muncul sebelum b.' : 'Jumlah huruf a dan b harus sama.'
  derivation.textContent = steps
  if (iconLibrary) iconLibrary.createIcons()
}

if (stringInput && checkButton) {
  checkButton.addEventListener('click', () => checkLanguage(stringInput.value))
  stringInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') checkLanguage(stringInput.value)
  })
  document.querySelectorAll('[data-sample]').forEach(button => button.addEventListener('click', () => {
    stringInput.value = button.dataset.sample
    checkLanguage(button.dataset.sample)
  }))
  checkLanguage(stringInput.value)
}

const trafficNext = document.querySelector('#traffic-next')
const trafficReset = document.querySelector('#traffic-reset')
if (trafficNext && trafficReset) {
  const states = [
    { name: 'RED', description: 'Kendaraan berhenti.', label: 'q₀ (RED)' },
    { name: 'GREEN', description: 'Kendaraan dapat berjalan.', label: 'q₁ (GREEN)' },
    { name: 'YELLOW', description: 'Bersiap untuk berhenti.', label: 'q₂ (YELLOW)' }
  ]
  let currentState = 0
  const stateLabel = document.querySelector('#traffic-state')
  const stateDescription = document.querySelector('#traffic-description')
  const transitionLog = document.querySelector('#transition-log')
  const bulbs = [...document.querySelectorAll('[data-light]')]
  const history = [states[0].label + ' — INITIAL STATE']
  function renderTraffic() {
    const state = states[currentState]
    stateLabel.textContent = state.name
    stateDescription.textContent = state.description
    bulbs.forEach(bulb => bulb.classList.toggle('active', bulb.dataset.light === state.name.toLowerCase()))
    transitionLog.textContent = history.slice(-4).join('  →  ')
  }
  trafficNext.addEventListener('click', () => {
    currentState = (currentState + 1) % states.length
    history.push(states[currentState].label)
    renderTraffic()
  })
  trafficReset.addEventListener('click', () => {
    currentState = 0
    history.splice(0, history.length, states[0].label + ' — INITIAL STATE')
    renderTraffic()
  })
  renderTraffic()
}
