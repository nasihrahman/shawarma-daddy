'use client'

import { useState } from 'react'
import Link from 'next/link'
import { locations } from '../locations'
import { submitForm } from '../api'

const Field = ({ label, name, required, children, ...rest }) => (
  <div className="field">
    <label htmlFor={name}>
      {label}
      {required ? <span aria-hidden="true"> *</span> : <small> (optional)</small>}
    </label>
    {children ?? <input id={name} name={name} required={required} {...rest} />}
  </div>
)

const Select = ({ label, name, options, required, prompt }) => (
  <Field label={label} name={name} required={required}>
    <select id={name} name={name} required={required} defaultValue="">
      <option value="" disabled>{prompt}</option>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  </Field>
)

function SubmissionForm({ kind, heading, submitLabel, children }) {
  const [state, setState] = useState({ status: 'idle' })
  const onSubmit = async e => {
    e.preventDefault()
    setState({ status: 'busy' })
    try {
      await submitForm(kind, Object.fromEntries(new FormData(e.target)))
      setState({ status: 'done' })
    } catch {
      setState({ status: 'error' })
    }
  }
  if (state.status === 'done') {
    return (
      <div className="thanks" role="status">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7 12.5l3.3 3.3L17 9" /></svg>
        <h2>{kind === 'complaint' ? 'Demo complete' : 'Thank you'}</h2>
        {kind === 'complaint' ? (
          <p>This form is a demo. For help with your order, call the outlet directly.</p>
        ) : (
          <p>We have received your enquiry and our team will be in touch soon.</p>
        )}
        <Link className="btn" href="/">Back to home</Link>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit}>
      {heading}
      {children}
      {state.status === 'error' && <p className="err" role="alert">Something went wrong. Please try again.</p>}
      <button className="submit" type="submit" disabled={state.status === 'busy'}>
        {state.status === 'busy' ? 'Sending…' : submitLabel}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
      </button>
    </form>
  )
}

export function ComplaintForm() {
  return (
    <SubmissionForm kind="complaint" submitLabel="Send feedback">
      <Field label="Full name" name="name" required autoComplete="name" placeholder="Your name" />
      <div className="two">
        <Field label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" placeholder="Your phone number" />
      </div>
      <div className="two">
        <Select label="Outlet" name="outlet" prompt="Select outlet" required options={[...locations.map(l => l.name), 'Delivery order']} />
        <Field label="Date of visit" name="date" type="date" required />
      </div>
      <div className="two">
        <Select label="Complaint type" name="type" prompt="Select type" required options={['Food quality', 'Service', 'Hygiene', 'Delivery', 'Billing', 'Other']} />
        <Field label="Order number" name="order" />
      </div>
      <Field label="Comments" name="details" required>
        <textarea id="details" name="details" rows="5" placeholder="Tell us about your experience." required />
      </Field>
    </SubmissionForm>
  )
}

const perks = [
  ['Proven recipes', 'The same Maria, Shami and classic shawarmas, made the Daddy way.', 'M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z'],
  ['Training and support', 'We train your team and stay with you after opening.', 'M4 20v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
  ['Brand and marketing', 'A loved brand, ready-made launch material and ongoing campaigns.', 'M3 11v3h3l7 4V7L6 11zM17 9a4 4 0 0 1 0 6'],
]

function FranchiseLayout({ children }) {
  return (
    <main className="form-page charcoal">
      <div className="form-grid">
        <div className="form-intro">
          <p className="kicker">Grow with us</p>
          <h1>Own a Shawarma Daddy</h1>
          <p className="lead">Tell us about yourself and our franchise team will get in touch.</p>
        </div>
        <div className="form-card">{children}</div>
        <ul className="perks">
          {perks.map(([title, description, path]) => (
            <li key={title}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
              <span><strong>{title}</strong>{description}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

export function Franchise() {
  return (
    <FranchiseLayout>
      <FranchiseForm />
    </FranchiseLayout>
  )
}

function FranchiseForm() {
  return (
    <SubmissionForm kind="franchise" submitLabel="Send enquiry" heading={
      <header className="form-heading">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 11v10h16V11M4 3h16l2 5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0ZM7 8l1-5m4 5V3m5 5-1-5M9 21v-7h6v7" />
        </svg>
        <h2>Franchise enquiry</h2>
      </header>
    }>
      <div className="two">
        <Field label="Your name" name="name" required autoComplete="name" />
        <Field label="Phone" name="phone" type="tel" required autoComplete="tel" />
      </div>
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <div className="two">
        <Field label="Preferred city or area" name="city" required />
        <Select label="Investment budget" name="budget" prompt="Select budget" required options={['Under ₹10 lakh', '₹10 to 25 lakh', '₹25 to 50 lakh', 'Above ₹50 lakh']} />
      </div>
      <div className="two">
        <Select label="Background" name="background" prompt="Select background" required options={['Restaurant owner', 'Other business owner', 'Working professional', 'First-time entrepreneur']} />
        <Select label="Do you have a property?" name="property" prompt="Select an option" required options={['Yes', 'No, still searching']} />
      </div>
      <Field label="Additional details" name="message">
        <textarea id="message" name="message" rows="3" />
      </Field>
    </SubmissionForm>
  )
}
