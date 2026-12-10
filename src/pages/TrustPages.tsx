import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Shield } from 'lucide-react';
import { CONTACT_EMAIL, FOUNDER_NAME, NETWORK_NAME, useSEO } from '../utils/seo';

function PageShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <header className="space-y-2.5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#C98591] dark:text-[#C6A15B]">
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-sm sm:text-base text-[#29202A]/72 dark:text-[#FAF7F2]/72 leading-relaxed">
          {subtitle}
        </p>
      </header>
      <div className="rounded-2xl bg-white dark:bg-[#211826] border border-[#29202A]/[0.08] dark:border-white/[0.08] p-6 sm:p-8 space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#29202A]/82 dark:text-[#FAF7F2]/82">
        {children}
      </div>
    </div>
  );
}

export function AboutPage() {
  useSEO({
    title: 'About Us — RajFashionBox (RajToolBox Network)',
    description:
      'Learn about RajFashionBox, founded by Raj Singh Sengar as part of the RajToolBox Network, offering 18 free browser-based fashion and styling tools.',
    path: '/about',
  });

  return (
    <PageShell
      eyebrow="About RajFashionBox"
      title="Discover Your Style. Dress With Confidence."
      subtitle="Free, fast, and privacy-focused online fashion utilities crafted under the RajToolBox Network."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#35152D] dark:text-[#FAF7F2]">Our Mission</h2>
        <p>
          <strong>RajFashionBox</strong> (rajfashionbox.online) brings the clean, instant, client-side utility philosophy of <strong>{NETWORK_NAME}</strong> to personal fashion, international sizing, colour theory, sewing math, and wardrobe organization.
        </p>
        <p>
          Getting dressed or shopping internationally should not require digging through ad-cluttered tables, guessing brand conversions, or handing private body measurements over to tracking servers. Every tool on RajFashionBox runs locally in your browser so you get clear, transparent results immediately.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#35152D] dark:text-[#FAF7F2]">Founder &amp; Network</h2>
        <div className="p-5 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 space-y-2">
          <p className="flex items-center gap-2 font-semibold text-[#29202A] dark:text-[#FAF7F2]">
            <Shield className="w-4 h-4 text-[#C6A15B]" />
            Founder &amp; Owner: {FOUNDER_NAME}
          </p>
          <p className="text-xs text-[#29202A]/70 dark:text-[#FAF7F2]/70">
            Parent Network: {NETWORK_NAME} · Domain: https://rajfashionbox.online/
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#35152D] dark:text-[#FAF7F2]">What We Offer</h2>
        <p>
          Explore <Link to="/tools" className="font-semibold text-[#35152D] dark:text-[#C6A15B] underline">18 specialized fashion tools</Link> across 8 categories alongside <Link to="/articles" className="font-semibold text-[#35152D] dark:text-[#C6A15B] underline">30 educational fashion &amp; sizing guides</Link>—all 100% free and mobile-friendly.
        </p>
      </section>
    </PageShell>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Feedback or Suggestion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useSEO({
    title: 'Contact Us — RajFashionBox',
    description: 'Reach out to Raj Singh Sengar and the RajFashionBox team with tool feedback, sizing suggestions, or partnership questions.',
    path: '/contact',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <PageShell
      eyebrow="Get In Touch"
      title="Contact RajFashionBox"
      subtitle="Have a sizing chart suggestion, bug report, or fashion tool idea? We welcome thoughtful feedback."
    >
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/10 dark:border-white/10 text-sm">
        <Mail className="w-4 h-4 text-[#C98591]" />
        <span>Direct Email:</span>
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#35152D] dark:text-[#C6A15B] underline">
          {CONTACT_EMAIL}
        </a>
        <span className="text-xs text-[#29202A]/60 dark:text-[#FAF7F2]/60 ml-auto">
          Founder: {FOUNDER_NAME} ({NETWORK_NAME})
        </span>
      </div>

      {submitted ? (
        <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
          <p className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="w-5 h-5" />
            Message Ready
          </p>
          <p className="text-sm text-emerald-900/80 dark:text-emerald-200/80">
            Thank you, {name}. Your inquiry regarding “{subject}” has been validated locally. Because RajFashionBox runs purely client-side for privacy, you can also send your message directly to{' '}
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`} className="underline font-semibold">
              {CONTACT_EMAIL}
            </a>.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setMessage('');
            }}
            className="mt-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#35152D] text-[#FAF7F2] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="c-name" className="block text-xs font-semibold mb-1.5">Your Name</label>
              <input id="c-name" type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-xs font-semibold mb-1.5">Email Address</label>
              <input id="c-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
            </div>
          </div>

          <div>
            <label htmlFor="c-subj" className="block text-xs font-semibold mb-1.5">Topic</label>
            <select id="c-subj" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15">
              <option>Tool Feedback or Suggestion</option>
              <option>Sizing Chart Question</option>
              <option>Bug Report</option>
              <option>General Inquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="c-msg" className="block text-xs font-semibold mb-1.5">Message</label>
            <textarea id="c-msg" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full p-3.5 rounded-xl text-sm bg-[#FAF7F2] dark:bg-[#17111A] border border-[#29202A]/15 dark:border-white/15" />
          </div>

          {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

          <button type="submit" className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#35152D] text-[#FAF7F2] hover:bg-[#4D2142] dark:bg-[#C6A15B] dark:text-[#17111A] cursor-pointer">
            Submit Message
          </button>
        </form>
      )}
    </PageShell>
  );
}

export function PrivacyPolicyPage() {
  useSEO({
    title: 'Privacy Policy — RajFashionBox',
    description: 'Read how RajFashionBox keeps your body measurements, wardrobe entries, and budget records private inside local browser storage.',
    path: '/privacy-policy',
  });

  return (
    <PageShell
      eyebrow="Privacy Policy"
      title="Privacy Policy"
      subtitle="Effective 2026 · RajFashionBox (rajfashionbox.online) · Founder: Raj Singh Sengar"
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#35152D] dark:text-[#FAF7F2]">1. Local-First Processing</h2>
        <p>
          All 18 fashion tools on RajFashionBox execute locally inside your web browser. We do not collect, transmit, sell, or store your body measurements, bra size inputs, outfit plans, wardrobe inventories, or fashion budgets on external servers.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#35152D] dark:text-[#FAF7F2]">2. Browser Local Storage</h2>
        <p>
          Select convenience features—such as light/dark theme preference, tool bookmarks, Body Measurement Calculator history, Wardrobe Organizer records, Outfit Plans, and Fashion Budget Planner entries—save data exclusively in your browser’s <code>localStorage</code> so you can return to your notes. You may export or erase all locally saved records at any time using the in-tool clear buttons or browser settings.
        </p>
        <p>
          Sensitive measurements entered into the Bra Size Calculator are processed strictly in memory and are never written to <code>localStorage</code>.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#35152D] dark:text-[#FAF7F2]">3. Contact &amp; Updates</h2>
        <p>
          Questions regarding this privacy policy may be sent to <a href={`mailto:${CONTACT_EMAIL}`} className="underline font-semibold">{CONTACT_EMAIL}</a>.
        </p>
      </section>
    </PageShell>
  );
}

export function TermsPage() {
  useSEO({
    title: 'Terms and Conditions — RajFashionBox',
    description: 'Review the terms and conditions governing use of the free fashion tools and guides on RajFashionBox.',
    path: '/terms-and-conditions',
  });

  return (
    <PageShell
      eyebrow="Legal Terms"
      title="Terms and Conditions"
      subtitle="RajFashionBox (rajfashionbox.online) · RajToolBox Network"
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#35152D] dark:text-[#FAF7F2]">1. Acceptance of Terms</h2>
        <p>
          By accessing or using RajFashionBox, operated by {FOUNDER_NAME} as part of the {NETWORK_NAME}, you agree to use the site’s calculators, converters, planners, and editorial content for lawful personal or informational purposes.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#35152D] dark:text-[#FAF7F2]">2. Informational Nature of Estimates</h2>
        <p>
          All size conversions, colour palette suggestions, style summaries, fabric yardage estimates, and budget projections are provided “as is” for general planning. You are responsible for verifying garment measurements with individual retailers, jewellers, or pattern envelopes prior to purchase or cutting fabric.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#35152D] dark:text-[#FAF7F2]">3. Intellectual Property</h2>
        <p>
          Original tool interfaces, articles, and branding on RajFashionBox belong to {FOUNDER_NAME} / {NETWORK_NAME}. You are free to export and keep your own personal measurement, wardrobe, and budget files created using our tools.
        </p>
      </section>
    </PageShell>
  );
}

export function DisclaimerPage() {
  useSEO({
    title: 'Disclaimer — RajFashionBox',
    description: 'Important sizing, tailoring, colour analysis, and budget estimation disclaimers for RajFashionBox tools.',
    path: '/disclaimer',
  });

  return (
    <PageShell
      eyebrow="Transparency & Accuracy"
      title="Disclaimer"
      subtitle="Important notes regarding sizing charts, colour theory, fabric estimates, and style suggestions."
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#35152D] dark:text-[#FAF7F2]">Clothing, Shoe, Bra &amp; Ring Sizing</h2>
        <p>
          No universal sizing standard binds fashion manufacturers. Conversions across US, UK, EU, IT, JP, AU, and Indian charts are documented approximations. Exact fit depends on brand grading, garment ease, textile stretch, shoe lasts, and band width. RajFashionBox never guarantees exact garment fit.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#35152D] dark:text-[#FAF7F2]">Personal Colour &amp; Style Tools</h2>
        <p>
          Outputs from our Personal Color Palette Finder and Fashion Style Quiz are subjective, exploratory creative suggestions—not scientific diagnoses or personality assessments.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-bold text-[#35152D] dark:text-[#FAF7F2]">Fabric &amp; Sewing Calculations</h2>
        <p>
          Fabric estimates calculated by the Clothing Fabric Calculator represent general planning guidelines including standard seam and wastage buffers, not bespoke tailoring specifications. Always consult your physical pattern instructions before purchasing or cutting textiles.
        </p>
      </section>
    </PageShell>
  );
}
