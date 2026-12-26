// Demo only: nothing is sent anywhere yet.
// Before launch, POST `data` to a real endpoint (your own API, Formspree, Netlify Forms, etc.)
// and return the reference number from the server.
export async function submitForm(kind, data) {
  console.info('Form submitted (demo):', kind, data)
  return { ok: true, ref: 'SD-' + Math.random().toString(36).slice(2, 8).toUpperCase() }
}
