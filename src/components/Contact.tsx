'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { siteConfig } from '@/data/site';
import { Mail, MapPin, Phone, Github, Linkedin, Send, CheckCircle, AlertCircle } from 'lucide-react';

type FormData = {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
  honeypot: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;
type FormTouched = Partial<Record<keyof FormData, boolean>>;

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormData>({
    from_name: '',
    from_email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'configured'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [touched, setTouched] = useState<FormTouched>({});
  const [formStartTime, setFormStartTime] = useState(Date.now());
  const submitLock = useRef(false);

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const isConfigured = serviceId && templateId && publicKey;

  const validateField = (name: keyof FormData, value: string): string | null => {
    const trimmed = value.trim();
    switch (name) {
      case 'from_name':
        if (trimmed.length < 2 || trimmed.length > 80) return 'Name must be 2–80 characters';
        break;
      case 'from_email':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Enter a valid email address';
        break;
      case 'subject':
        if (trimmed.length < 3 || trimmed.length > 120) return 'Subject must be 3–120 characters';
        break;
      case 'message':
        if (trimmed.length < 10 || trimmed.length > 2000) return 'Message must be 10–2000 characters';
        break;
      case 'honeypot':
        if (trimmed.length > 0) return 'spam';
        break;
    }
    return null;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name as keyof FormData, value);
    setErrors((prev) => ({ ...prev, [name]: error || undefined }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const fieldName = name as keyof FormData;
    if (touched[fieldName]) {
      const error = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: error || undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check honeypot and time-on-form
    if (formData.honeypot.trim().length > 0) return;
    if (Date.now() - formStartTime < 2000) return;

    // Validate all fields
    const newErrors: FormErrors = {};
    let hasErrors = false;
    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      if (key === 'honeypot') return;
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
        hasErrors = true;
      }
    });

    if (hasErrors) {
      setErrors(newErrors);
      setTouched((prev) => {
        const next = { ...prev };
        Object.keys(newErrors).forEach((k) => (next[k as keyof FormData] = true));
        return next;
      });
      // Focus first invalid field
      const firstInvalid = Object.keys(newErrors)[0];
      const input = formRef.current?.querySelector(`[name="${firstInvalid}"]`) as HTMLInputElement | HTMLTextAreaElement | null;
      input?.focus();
      return;
    }

    if (!isConfigured) {
      setStatus('error');
      setStatusMessage('Contact form is not configured. Please email directly.');
      return;
    }

    if (submitLock.current) return;
    submitLock.current = true;
    setStatus('loading');

    try {
      const response = await emailjs.send(
        serviceId!,
        templateId!,
        {
          from_name: formData.from_name.trim(),
          from_email: formData.from_email.trim(),
          reply_to: formData.from_email.trim(),
          subject: `[Portfolio] ${formData.subject.trim()}`,
          message: formData.message.trim(),
        },
        publicKey!
      );

      if (response.status === 200) {
        setStatus('success');
        setStatusMessage('Message transmitted successfully!');
        setFormData({ from_name: '', from_email: '', subject: '', message: '', honeypot: '' });
        setTouched({});
        setFormStartTime(Date.now());

        // 30-second cooldown
        setTimeout(() => {
          setStatus('idle');
        }, 30000);
      } else {
        throw new Error('Failed to send');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Transmission failed. Please try again or email directly.');
      submitLock.current = false;
    }
  };

  return (
    <section className="container-wide" aria-labelledby="contact-heading">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-6xl"
      >
        <header className="mb-12">
          <h2 id="contact-heading" className="text-3xl md:text-4xl font-heading font-bold">
            Let's <span className="text-primary">Build Something</span> Intelligent.
          </h2>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass-panel p-6">
              <h3 className="font-heading text-xl font-bold mb-6">Get In Touch</h3>
              <div className="space-y-5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-4 text-white/70 hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:border-primary transition-colors">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Email</p>
                    <p className="font-body">{siteConfig.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-white/70">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Location</p>
                    <p className="font-body">{siteConfig.location}</p>
                  </div>
                </div>

                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-4 text-white/70 hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:border-primary transition-colors">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Phone</p>
                    <p className="font-body">{siteConfig.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-white/70">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Github size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-white/40 uppercase tracking-wider">GitHub</p>
                    <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="font-body hover:text-primary transition-colors">
                      {siteConfig.github.replace('https://', '')}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-white/70">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Linkedin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-white/40 uppercase tracking-wider">LinkedIn</p>
                    <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="font-body hover:text-primary transition-colors">
                      {siteConfig.linkedin.replace('https://', '').replace('www.', '')}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Button */}
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-dark-card border border-white/10 hover:border-primary/50 text-white font-mono rounded-lg transition-colors">
                <Send size={18} />
                Download Resume
              </button>
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="glass-panel p-6 md:p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                    <CheckCircle size={32} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white mb-2">Message Transmitted</h3>
                  <p className="text-white/60 font-body">{statusMessage}</p>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Status Messages */}
                  {(status === 'error' || (!isConfigured && status !== 'success' && status !== 'configured')) && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400"
                      role="alert"
                      aria-live="polite"
                    >
                      <AlertCircle size={20} />
                      <div>
                        <p className="font-medium">Unable to send</p>
                        <p className="text-sm text-white/70">
                          {statusMessage || 'The contact form isn\'t configured yet. See the README for EmailJS setup.'}
                          {' '}
                          <a href={`mailto:${siteConfig.email}`} className="underline hover:text-primary">
                            Email directly: {siteConfig.email}
                          </a>
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {!isConfigured && status !== 'success' && status !== 'configured' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-400"
                    >
                      <AlertCircle size={20} />
                      <p className="text-sm">
                        The contact form isn't configured yet. See the README for EmailJS setup.
                        {' '}
                        <a href={`mailto:${siteConfig.email}`} className="underline hover:text-primary">
                          Email directly: {siteConfig.email}
                        </a>
                      </p>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormField
                      label="Full Name"
                      name="from_name"
                      type="text"
                      value={formData.from_name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.from_name ? errors.from_name : undefined}
                      placeholder="Your name"
                      required
                    />

                    <FormField
                      label="Email Address"
                      name="from_email"
                      type="email"
                      value={formData.from_email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.from_email ? errors.from_email : undefined}
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <FormField
                    label="Subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.subject ? errors.subject : undefined}
                    placeholder="Project inquiry, collaboration, etc."
                    required
                  />

                  <FormField
                    label="Message"
                    name="message"
                    as="textarea"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.message ? errors.message : undefined}
                    placeholder="Describe your project, ask a question, or just say hello…"
                    rows={5}
                    required
                  />

                  {/* Honeypot */}
                  <input
                    type="text"
                    name="honeypot"
                    value={formData.honeypot}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
                  />

                  <button
                    type="submit"
                    disabled={status === 'loading' || !isConfigured}
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-primary hover:bg-primary/90 text-dark font-mono font-medium text-lg rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
                  >
                    {status === 'loading' ? (
                      <>
                        <svg className="w-6 h-6 animate-spin" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        TRANSMITTING...
                      </>
                    ) : (
                      <>
                        TRANSMIT MESSAGE
                        <Send size={20} />
                      </>
                    )}
                  </button>

                  {isConfigured && (
                    <p className="text-center text-[11px] font-mono text-white/30 uppercase tracking-wider">
                      Protected by honeypot, time-check & 30s cooldown
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

interface FormFieldProps {
  label: string;
  name: keyof FormData;
  type?: string;
  as?: 'input' | 'textarea';
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}

function FormField({
  label,
  name,
  type = 'text',
  as,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  rows,
  required,
}: FormFieldProps) {
  const Component = as || 'input';
  const id = `contact-${name}`;

  return (
    <div className="relative">
      <label htmlFor={id} className="block text-sm font-mono text-white/60 mb-2">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <Component
        id={id}
        name={name}
        type={as ? undefined : type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        rows={rows}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full px-4 py-3 bg-dark-card border rounded-lg font-body text-white placeholder:text-white/30 transition-colors ${
          error
            ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
            : 'border-white/10 hover:border-primary/30 focus:border-primary focus:ring-primary/20'
        }`}
      />
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          id={`${id}-error`}
          className="mt-1.5 text-sm text-red-400 font-body"
          role="alert"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}