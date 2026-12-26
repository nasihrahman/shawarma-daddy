import { useState } from 'react'
import { Link } from 'react-router-dom'
import { locations } from '../locations'
import { submitForm } from '../api'

const Field = ({ label, name, required, children, ...rest }) => (
  <div className="field">
    <label htmlFor={name}>{label}{required && <span aria-hidden="true"> *</span>}</label>
    {children ?? <input id={name} name={name} required={required} {...rest} />}
  </div>
)

const Select = ({ label, name, options, required }) => (
  <Field label={label} name={name} required={required}>
    <select id={name} name={name} required={required} defaultValue="">
      <option value="" disabled>Select</option>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  </Field>
)

function Shell({ tone, kind, kicker, title, lead, aside, formTitle, submitLabel, children }) {
  const [state, setState] = useState({ status: 'idle' })
  const onSubmit = async e => {
    e.preventDefault()
    setState({ status: 'busy' })
    try {
      const res = await submitForm(kind, Object.fromEntries(new FormData(e.target)))
      setState({ status: 'done', ref: res.ref })
    } catch {
      setState({ status: 'error' })
    }
  }
  return (
    <main className={`form-page ${tone}`}>
      <div className="form-grid">
        <div className="form-intro">
          <p className="kicker">{kicker}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          {aside}
        </div>
        <div className="form-card">
          {state.status === 'done' ? (
            <div className="thanks" role="status">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7 12.5l3.3 3.3L17 9" /></svg>
              <h2>Thank you</h2>
              <p>We have received your {kind === 'complaint' ? 'complaint' : 'enquiry'} and our team will be in touch soon.</p>
              {kind === 'complaint' && <p className="ref">Reference: <strong>{state.ref}</strong></p>}
              <Link className="btn" to="/">Back to home</Link>
            </div>
          ) : (
            <form onSubmit={onSubmit}>
              <h2>{formTitle}</h2>
              {children}
              {state.status === 'error' && <p className="err" role="alert">Something went wrong. Please try again.</p>}
              <button className="submit" disabled={state.status === 'busy'}>{state.status === 'busy' ? 'Sending…' : submitLabel}</button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}

const Steps = ({ items }) => (
  <ol className="steps">{items.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ol>
)

export function Complaints() {
  return (
    <Shell tone="blue" kind="complaint" kicker="We’re listening" title="Complaint register"
      lead="Something not right? Tell us what happened and we’ll make it right."
      aside={<Steps items={[['Share the details', 'Fill in the form with as much as you can.'], ['We look into it', 'Our team reviews it with the outlet.'], ['We get back to you', 'You hear from us on the phone or by email.']]} />}
      formTitle="Tell us what happened" submitLabel="Register complaint">
      <div className="two">
        <Field label="Your name" name="name" required autoComplete="name" />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" />
      </div>
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <div className="two">
        <Select label="Outlet" name="outlet" required options={[...locations.map(l => l.name), 'Delivery order']} />
        <Field label="Date of visit" name="date" type="date" required />
      </div>
      <div className="two">
        <Select label="Complaint type" name="type" required options={['Food quality', 'Service', 'Hygiene', 'Delivery', 'Billing', 'Other']} />
        <Field label="Order number (optional)" name="order" />
      </div>
      <Field label="What went wrong?" name="details" required>
        <textarea id="details" name="details" rows="5" required />
      </Field>
    </Shell>
  )
}

const perks = [
  ['Proven recipes', 'The same Maria, Shami and classic shawarmas, made the Daddy way.', 'M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z'],
  ['Training and support', 'We train your team and stay with you after opening.', 'M4 20v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
  ['Brand and marketing', 'A loved brand, ready-made launch material and ongoing campaigns.', 'M3 11v3h3l7 4V7L6 11zM17 9a4 4 0 0 1 0 6'],
]

export function Franchise() {
  return (
    <Shell tone="charcoal" kind="franchise" kicker="Grow with us" title="Own a Shawarma Daddy"
      lead="Tell us about yourself and our franchise team will get in touch."
      aside={<ul className="perks">{perks.map(([t, d, p]) => (
        <li key={t}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={p} /></svg><span><strong>{t}</strong>{d}</span></li>
      ))}</ul>}
      formTitle="Franchise enquiry" submitLabel="Send enquiry">
      <div className="two">
        <Field label="Your name" name="name" required autoComplete="name" />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" />
      </div>
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <div className="two">
        <Field label="City or area you’re interested in" name="city" required />
        <Select label="Investment budget" name="budget" required options={['Under ₹10 lakh', '₹10 to 25 lakh', '₹25 to 50 lakh', 'Above ₹50 lakh']} />
      </div>
      <div className="two">
        <Select label="Background" name="background" required options={['Restaurant owner', 'Other business owner', 'Working professional', 'First-time entrepreneur']} />
        <Select label="Do you have a property?" name="property" required options={['Yes', 'No, still searching']} />
      </div>
      <Field label="Anything else you’d like us to know?" name="message">
        <textarea id="message" name="message" rows="4" />
      </Field>
    </Shell>
  )
}
