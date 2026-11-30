import { profile } from '../data/site'

export type ContactPayload = {
  name: string
  email: string
  message: string
}

export type ContactResult = {
  /** "api" when a form endpoint accepted the POST, "mailto" otherwise. */
  mode: 'api' | 'mailto'
}

const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim()

/**
 * POSTs JSON to VITE_CONTACT_ENDPOINT (Formspree, a custom API, a Worker...).
 * Without an endpoint configured the form falls back to a prefilled mail draft,
 * so the page still works on a fresh clone.
 */
export async function sendMessage(payload: ContactPayload): Promise<ContactResult> {
  if (!endpoint) {
    const subject = encodeURIComponent(`Portfolio enquiry — ${payload.name}`)
    const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name}\n${payload.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    return { mode: 'mailto' }
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Contact request failed with ${response.status}`)
  }

  return { mode: 'api' }
}

export function isFormEndpointConfigured(): boolean {
  return endpoint.length > 0
}
