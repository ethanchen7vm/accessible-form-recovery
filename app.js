const $ = (selector) => document.querySelector(selector)
// Only the explicit comparison URL replays the original failure.
const baseline = new URLSearchParams(location.search).get('baseline') === '1'
if (baseline) {
  document.body.dataset.baseline = 'true'
  $('#before').hidden = false
  $('#compare').hidden = true
}

const form = $('form'),
  summary = $('#summary'),
  result = $('#result')
const fields = ['name', 'email', 'places']
let attempted = false
function describe(id) {
  const input = $('#' + id),
    value = input.value.trim()
  if (id === 'name' && !value) return 'Enter your name.'
  if (id === 'email' && (!value || !input.validity.valid))
    return 'Enter an email such as sam@example.org.'
  if (id === 'places' && !/^[1-4]$/.test(value)) return 'Enter a whole number from 1 to 4.'
  return ''
}
function render() {
  const errors = fields.filter((id) => attempted && describe(id))
  const list = $('#summary ul')
  list.replaceChildren()
  for (const id of fields) {
    const el = $('#' + id)
    const message = !baseline && errors.includes(id) ? describe(id) : ''
    const msg = $('#' + id + '-error')
    msg.textContent = message
    const help = id === 'places' ? ['hint'] : []
    if (message) {
      el.setAttribute('aria-invalid', 'true')
      help.push(msg.id)
      const link = document.createElement('a')
      link.href = '#' + id
      link.textContent = el.labels[0].textContent + ' — ' + message
      link.onclick = (e) => {
        e.preventDefault()
        el.focus()
      }
      const li = document.createElement('li')
      li.append(link)
      list.append(li)
    } else el.removeAttribute('aria-invalid')
    if (help.length) el.setAttribute('aria-describedby', help.join(' '))
    else el.removeAttribute('aria-describedby')
  }
  summary.hidden = !errors.length
  list.hidden = baseline
  $('#summary-title').textContent = baseline
    ? 'Invalid request. Please try again.'
    : errors.length + ' ' + (errors.length === 1 ? 'field needs' : 'fields need') + ' attention'
  return errors.length
}
form.oninput = () => {
  result.textContent = ''
  if (attempted) render()
}
form.onreset = () => {
  attempted = false
  result.textContent = ''
  render()
}
form.onsubmit = (e) => {
  e.preventDefault()
  attempted = true
  if (render()) {
    if (!baseline) summary.focus()
    return
  }
  result.textContent =
    'Reservation preview ready for ' +
    $('#name').value.trim() +
    ' · ' +
    $('#places').value +
    ' place(s). Nothing sent.'
  attempted = false
}
