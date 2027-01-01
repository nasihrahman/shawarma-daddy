'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import franchiseStorefront from '../assets/edp.webp'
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
        {kind === 'complaint' && (
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7 12.5l3.3 3.3L17 9" /></svg>
        )}
        <h2>Demo complete</h2>
        {kind === 'complaint' ? (
          <p>This form is a demo. For help with your order, call the outlet directly.</p>
        ) : (
          <p>This form is a preview. Enquiry delivery is currently disabled.</p>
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
        {kind === 'complaint' && (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
        )}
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

function FranchiseLayout({ children }) {
  return (
    <main className="franchise-page">
      <div className="franchise-grid">
        <header className="franchise-intro">
          <h1>Own a Shawarma Daddy</h1>
          <p>Open a franchise with our signature menu, team training and support from launch onward.</p>
        </header>
        <div className="franchise-form">{children}</div>
        <figure className="franchise-storefront">
          <Image
            src={franchiseStorefront}
            alt="The Shawarma Daddy storefront in Edappally"
            sizes="(max-width: 599px) 90vw, (max-width: 959px) 660px, 38vw"
            loading="lazy"
          />
          <figcaption>Shawarma Daddy, Edappally</figcaption>
        </figure>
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
        <h2>Franchise enquiry</h2>
        <p>Share your contact details and preferred location.</p>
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
