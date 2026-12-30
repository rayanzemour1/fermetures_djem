import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  Phone, Mail, MapPin, Clock, Send, CheckCircle, Loader2,
} from 'lucide-react'
import useJouer from './useJouer'

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const infos = [
  { icon: Phone,  label: 'Téléphone',            value: '01 41 55 70 46',                href: 'tel:+33141557046' },
  { icon: Mail,   label: 'Email',                 value: 'contact@fermeturesdjem.com',     href: 'mailto:contact@fermeturesdjem.com' },
  { icon: MapPin, label: "Zone d'intervention",   value: 'Île-de-France & grande couronne', href: null },
  { icon: Clock,  label: 'Horaires',              value: 'Lun–Sam : 8h–19h · Urgences 7j/7', href: null },
]

const services = [
  'Volet Roulant', 'Rideau Métallique', 'Fenêtre / Baie vitrée',
  'Portail / Porte de garage', 'Garde-Corps', 'Fermeture Industrielle',
  'Motorisation', 'Dépannage / SAV', 'Autre',
]

const emptyForm = { name: '', phone: '', email: '', message: '' }

export default function Contact({ service, setService }) {
  const formRef = useRef()
  const fond = useJouer('.store', 0.05)

  const [form, setForm]           = useState(emptyForm)
  const [sent, setSent]           = useState(false)
  const [sending, setSending]     = useState(false)
  const [errors, setErrors]       = useState({})
  const [sendError, setSendError] = useState('')

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Champ obligatoire'
    if (!form.phone.trim())   e.phone   = 'Champ obligatoire'
    if (!form.email.trim())   e.email   = 'Champ obligatoire'
    if (!service)             e.service = 'Veuillez choisir un service'
    if (!form.message.trim()) e.message = 'Champ obligatoire'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setSendError('')
    setSending(true)

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      setSent(true)
    } catch {
      setSendError("Une erreur est survenue. Veuillez réessayer ou nous appeler directement.")
    } finally {
      setSending(false)
    }
  }

  const choisirService = (e) => {
    setService(e.target.value)
    setErrors((err) => ({ ...err, service: undefined }))
  }

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((err) => ({ ...err, [field]: undefined }))
  }

  const attrs = (cle) => ({ id: cle, 'aria-invalid': !!errors[cle], 'aria-describedby': errors[cle] ? `${cle}-erreur` : undefined })

  return (
    <section id="contact" className="page deux" ref={fond}>
      <div className="store" aria-hidden="true"><i /></div>
      <div className="givre">
        <h2>Demandez votre devis gratuit</h2>
        <p className="intro">Réponse garantie sous 24h. Devis sur site offert et sans engagement.</p>
        <ul className="coordonnees">
          {infos.map(({ icon: Icon, label, value, href }) => (
            <li key={label}>
              <span className="rond"><Icon size={19} /></span>
              <div>
                <small>{label}</small>
                {href ? <a href={href}><b>{value}</b></a> : <b>{value}</b>}
              </div>
            </li>
          ))}
        </ul>
        <iframe
          className="carte"
          title="Localisation Fermetures Djem"
          src="https://www.google.com/maps?q=44+rue+Blaise+Pascal+93600+Aulnay-sous-Bois+France&output=embed"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="verre">
        {sent ? (
          <div className="envoye" role="status">
            <CheckCircle size={56} />
            <h3 className="text-2xl font-bold">Demande envoyée</h3>
            <p>Merci pour votre demande. Nous vous recontactons dans les 24 heures.</p>
            <button className="btn btn-verre" onClick={() => { setSent(false); setForm(emptyForm); setService('') }}>
              Envoyer une autre demande
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="formulaire">
            <div className="rang">
              <Field id="name" label="Nom complet *" error={errors.name}>
                <input {...attrs('name')} name="from_name" autoComplete="name" placeholder="Jean Dupont" value={form.name} onChange={handleChange('name')} />
              </Field>
              <Field id="phone" label="Téléphone *" error={errors.phone}>
                <input {...attrs('phone')} name="phone" type="tel" autoComplete="tel" placeholder="06 00 00 00 00" value={form.phone} onChange={handleChange('phone')} />
              </Field>
            </div>
            <Field id="email" label="Adresse email *" error={errors.email}>
              <input {...attrs('email')} name="from_email" type="email" autoComplete="email" placeholder="jean@exemple.fr" value={form.email} onChange={handleChange('email')} />
            </Field>
            <Field id="service" label="Service souhaité *" error={errors.service}>
              <select {...attrs('service')} name="service_type" value={service} onChange={choisirService}>
                <option value="">Choisissez un service</option>
                {services.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field id="message" label="Votre message *" error={errors.message}>
              <textarea {...attrs('message')} name="message" rows={5} placeholder="Décrivez votre projet ou votre problème" value={form.message} onChange={handleChange('message')} />
            </Field>

            {sendError && <p className="alerte" role="alert">{sendError}</p>}

            <button type="submit" disabled={sending} className="btn btn-or">
              {sending
                ? <><Loader2 size={18} className="animate-spin" />Envoi en cours…</>
                : <><Send size={18} />Envoyer ma demande</>}
            </button>
            <p className="mention">
              En soumettant ce formulaire, vous acceptez que vos données soient utilisées uniquement pour répondre à votre demande.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

function Field({ id, label, error, children }) {
  return (
    <div className="champ">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span id={`${id}-erreur`}>{error}</span>}
    </div>
  )
}
