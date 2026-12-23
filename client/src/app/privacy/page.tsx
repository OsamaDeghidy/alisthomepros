'use client';

import Link from 'next/link';
import {
  ArrowRight, Shield, Eye, Lock, Users, FileText,
  CheckCircle, Mail, AlertTriangle, Database, Globe, RefreshCw,
  UserCheck, Cpu, Cookie, MessageSquare, Clock, MapPin
} from 'lucide-react';
import { APP_GATEWAY_URL, CONTACT_EMAIL, CONTACT_PHONE } from '@/config/site';

interface PrivacyTable {
  headers: string[];
  rows: string[][];
}

interface PrivacySection {
  id: string;
  icon: typeof Eye;
  title: string;
  body?: string;
  bullets?: string[];
  table?: PrivacyTable;
  warning?: string;
  afterBody?: string;
}

const sections: PrivacySection[] = [
  {
    id: 'overview',
    icon: Eye,
    title: '1. WHO WE ARE AND WHAT THIS COVERS',
    body: `A-List Home Professionals, LLC, also known as A-List Home Pros (“A-List,” “we,” “us”), operates alisthomepros.com, app.alisthomepros.com, and related apps and services (the “Platform”). This policy explains what personal information we collect, how we use and share it, and your choices. It applies to Clients (property owners), Home Pros, Crew Members, Specialists, A-List Affiliates, and visitors.

When this version applies. This version applies to new users when it is posted. For existing users, material changes take effect 30 days after we give notice.`,
  },
  {
    id: 'data-collected',
    icon: Database,
    title: '2. INFORMATION WE COLLECT',
    table: {
      headers: ['Category', 'Examples', 'Source'],
      rows: [
        ['Identity and contact', 'Name, email, phone, business name, mailing and project address', 'You'],
        ['Account and profile', 'Role, trade, portfolio photos, work history, bio, reviews and ratings', 'You, other users'],
        ['Credentials', 'License numbers and status, certificates of insurance, certifications', 'You, Florida DBPR public records, insurers or agents'],
        ['Identity verification', 'Photo of government ID, selfie or short video for a liveness check, and the result', 'You, through our provider, Persona'],
        ['Background checks (Service Providers only)', 'Criminal history and related records, with written authorization', 'Consumer reporting agency, under the Fair Credit Reporting Act'],
        ['Project information', 'Descriptions, photos, documents, budgets, timelines, milestones, contracts', 'You, other users'],
        ['Payment information', 'Payment method and payout details (held by Stripe, not A-List), transaction amounts, dates and status, tax information', 'You, Stripe'],
        ['Communications', 'In-app messages, support requests, emails, and text message history', 'You, other users'],
        ['Voice and camera content', 'Audio you record and images you capture with our tools, plus transcripts and AI results', 'You'],
        ['Location', 'City or ZIP code and, if you allow it, precise location to show nearby Projects', 'You, your device'],
        ['Device and usage', 'IP address, device and browser type, pages viewed, actions in the app, cookies', 'Automatically'],
        ['Marketing and referral', 'Referral codes, campaign source, consent records for calls and texts', 'You, automatically'],
      ],
    },
    afterBody: `We do not knowingly collect information from anyone under 18.`,
  },
  {
    id: 'biometric',
    icon: UserCheck,
    title: '3. BIOMETRIC AND IDENTITY VERIFICATION INFORMATION',
    body: `To protect users from fraud, Service Providers and some other users must verify their identity. Our provider, Persona, compares a photo of your government ID with a selfie or short video and may create a facial geometry template to do so.`,
    bullets: [
      'We use this information only to verify your identity and prevent fraud.',
      'We do not sell, lease, or trade biometric information, and we do not use it for advertising.',
      'Biometric templates are kept only as long as needed for verification. They are deleted no later than 1 year after verification or when your account is closed, whichever comes first, unless the law or a legal hold requires longer.',
      'We ask for your consent in the app before collecting it. If you cannot complete the check, contact support@alisthomepros.com.',
    ],
  },
  {
    id: 'how-we-use',
    icon: Users,
    title: '4. HOW WE USE INFORMATION',
    bullets: [
      'Create and operate accounts, and verify identity, licenses, insurance, and (for Service Providers) background',
      'Connect Clients with Service Providers and show relevant Projects',
      'Process memberships, payments, payouts, and tax reporting through Stripe',
      'Provide messaging, Project tools, and AI features',
      'Provide support, look into disputes, and enforce our Terms',
      'Send account, security, and transaction messages',
      'Send marketing messages where permitted, and marketing texts only with your prior express written consent',
      'Detect and prevent fraud, security incidents, and illegal activity',
      'Improve the Platform, including through aggregated or de-identified analytics',
      'Comply with law and respond to lawful requests',
    ],
  },
  {
    id: 'ai-features',
    icon: Cpu,
    title: '5. AI FEATURES',
    body: `Some features use artificial intelligence services to transcribe audio, analyze images, and generate regional price ranges. Content you submit to those features is sent to our AI service providers to produce the result. AI results may be wrong. They are informational only and are not quotes, bids, or professional opinions.`,
  },
  {
    id: 'sharing',
    icon: Globe,
    title: '6. HOW WE SHARE INFORMATION',
    body: `We do not sell your personal information. We do not share personal information for cross-context behavioral advertising. We share information only as follows:`,
    bullets: [
      'Other users. We show your profile and share the information needed for a Project. For example, a Client’s contact and Project details go to the matched Home Pro. Reviews are visible to other users.',
      'Service providers that work for us. These are Stripe (payments), Persona (identity verification), Base44 (app hosting and database), HubSpot (customer records and email), and providers of text and email delivery, AI processing, background checks, website hosting, and analytics.',
      'Legal and safety. We share information to comply with law, subpoenas, or court orders; to protect the rights, safety, and property of users, A-List, or the public; and to cooperate with licensing boards and law enforcement.',
      'Business transfers. Information may transfer in a merger, financing, acquisition, or sale of assets, subject to this policy.',
      'With your direction or consent.',
    ],
    afterBody: `SMS opt-in data and consent have additional protection, described in Section 8.`,
  },
  {
    id: 'cookies',
    icon: Cookie,
    title: '7. COOKIES AND SIMILAR TECHNOLOGIES',
    body: `We use cookies and similar technologies to keep you logged in and secure, remember your preferences, and understand how the Platform is used. We do not use third-party advertising cookies or pixels. If we add advertising technologies, we will update this policy first and provide any required choices. You can block cookies in your browser, but some features may not work.`,
  },
  {
    id: 'sms-communications',
    icon: MessageSquare,
    title: '8. SMS COMMUNICATIONS, CALLS AND RECORDINGS',
    body: `What we send. A-List collects mobile phone numbers and SMS consent to send customer support messages, app registration links you request, appointment reminders, Project updates, and Specialist consultation scheduling.

Your choices. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time or HELP for help. You can also contact support@alisthomepros.com or 1-866-882-5478. Consent to receive texts is not a condition of any purchase.`,
    warning: `SMS OPT-IN DATA AND CONSENT ARE NOT SHARED. We do not sell or share SMS opt-in data or consent with third parties, corporate affiliates, or A-List Affiliate program members for their own use. We share it only with service providers that help us send and manage these messages.`,
    afterBody: `Project contact. If you post a Project, we may share your contact details with your matched Home Pro so they can discuss it with you. Your SMS consent to A-List does not transfer to them.

Marketing. We send marketing texts only if you separately give prior express written consent.

Recordings. We do not record phone or video calls without first telling all participants. Voice features record only after you tap to start.`,
  },
  {
    id: 'retention',
    icon: Clock,
    title: '9. HOW LONG WE KEEP INFORMATION',
    table: {
      headers: ['Information', 'How long we keep it'],
      rows: [
        ['Account and profile', 'While your account is active, then up to 3 years'],
        ['Project, contract, payment, and dispute records', '7 years after the Project ends'],
        ['Biometric templates', 'As described in Section 3'],
        ['Background check reports', 'Up to 5 years, or as the law and our reporting agency agreement require'],
        ['Consent records for calls and texts', '5 years after last use'],
        ['Marketing information', 'Until you opt out, then only the record needed to honor your opt-out'],
      ],
    },
    afterBody: `We may keep information longer if the law or a legal hold requires it.`,
  },
  {
    id: 'rights',
    icon: CheckCircle,
    title: '10. YOUR CHOICES AND RIGHTS',
    body: `All users may:`,
    bullets: [
      'access a copy of their personal information;',
      'correct inaccurate information;',
      'delete their account and personal information, subject to legal and record-keeping obligations;',
      'obtain a portable copy;',
      'opt out of marketing emails and texts; and',
      'withdraw permission for precise location, microphone, or camera in device settings.',
    ],
    afterBody: `Depending on where you live, you may have more rights under state privacy law. We honor those rights where they apply.

How to make a request. Email support@alisthomepros.com or call 1-866-882-5478. We will verify your identity and respond within 30 days, or within the period your state’s law requires. If we deny your request, you may appeal by replying with “Appeal” in the subject line. We will respond within 45 days. We will not discriminate against you for exercising your rights.`,
  },
  {
    id: 'security',
    icon: Lock,
    title: '11. SECURITY',
    body: `We use administrative, technical, and physical safeguards, including encryption of data in transit, access controls, and monitoring. No system is completely secure. If a breach affects your personal information, we will notify you and regulators as the law requires, including Fla. Stat. 501.171.`,
  },
  {
    id: 'adults-only',
    icon: Shield,
    title: '12. ADULTS ONLY',
    body: `The Platform is only for people 18 and older. This applies to every role, including A-List Affiliates, and parental consent does not change it. If you believe a minor has given us information, contact support@alisthomepros.com and we will delete it, except records we must keep by law.`,
  },
  {
    id: 'where-we-process',
    icon: MapPin,
    title: '13. WHERE WE PROCESS INFORMATION',
    body: `We are based in the United States. Our Platform is intended for people in the United States.`,
  },
  {
    id: 'updates',
    icon: RefreshCw,
    title: '14. CHANGES TO THIS POLICY',
    body: `We will post changes here with a new date. For material changes, we will notify you by email or in the app at least 30 days before they take effect and, where the law requires, ask for your consent.`,
  },
  {
    id: 'contact',
    icon: FileText,
    title: '15. CONTACT',
    body: `Email: support@alisthomepros.com
Phone: 1-866-882-5478
Mail: A-List Home Professionals, LLC, 5133 Pine Grove Drive, West Palm Beach, Florida 33417`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">

      {/* Hero */}
      <div className="bg-gray-950 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-xs font-black uppercase tracking-widest mb-8">
            <Lock className="w-4 h-4" /> Privacy Policy
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-6">
            Your Privacy Matters.
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-medium leading-relaxed">
            A-List Home Professionals, LLC, also known as A-List Home Pros
          </p>
          <p className="mt-4 text-white/40 text-sm font-bold uppercase tracking-widest">
            Version 3.0 | Last updated December 22, 2026
          </p>
        </div>
      </div>

      {/* Table of Contents */}
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-5">Contents</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-20 space-y-16">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.id} id={section.id} className="scroll-mt-8">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                </div>
                <h2 className="text-xl md:text-2xl font-black tracking-tight text-gray-900 dark:text-white">{section.title}</h2>
              </div>

              <div className="pl-0 sm:pl-14 space-y-4">
                {section.body && section.body.split('\n\n').map((para, i) => (
                  <p key={i} className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium whitespace-pre-wrap">{para}</p>
                ))}

                {section.table && (
                  <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-primary-600 text-white">
                          {section.table.headers.map((header) => (
                            <th key={header} className="px-4 py-3 text-xs font-black uppercase tracking-wider">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {section.table.rows.map((row, ri) => (
                          <tr key={ri} className={ri % 2 === 1 ? 'bg-gray-50 dark:bg-gray-900/50' : 'bg-white dark:bg-gray-950'}>
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 font-medium align-top">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.warning && (
                  <div className="flex items-start gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4">
                    <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-amber-800 dark:text-amber-300 font-bold text-sm leading-relaxed">{section.warning}</p>
                  </div>
                )}

                {section.bullets && (
                  <ul className="space-y-3">
                    {section.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.afterBody && section.afterBody.split('\n\n').map((para, i) => (
                  <p key={i} className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium whitespace-pre-wrap">{para}</p>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Contact */}
      <div className="bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Mail className="w-8 h-8 text-primary-600 mx-auto mb-4" />
          <h3 className="text-2xl font-black mb-4 text-gray-900 dark:text-white">Privacy Questions?</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-8 font-medium">
            To submit a data access, correction, or deletion request — contact our team directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 dark:bg-white dark:text-gray-900 text-white rounded-2xl font-black hover:bg-black transition-all">
              <Mail className="w-5 h-5" />
              {CONTACT_EMAIL}
            </a>
            <a href={`tel:${CONTACT_PHONE}`} className="inline-flex items-center gap-2 px-8 py-4 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-2xl font-black hover:border-gray-400 transition-all">
              {CONTACT_PHONE}
            </a>
          </div>
          <p className="mt-4 text-gray-400 text-sm font-medium">All verified requests are processed within 30 days.</p>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary-600 py-20 px-4">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h3 className="text-4xl font-black tracking-tighter mb-4">Enter the Network with Confidence</h3>
          <p className="text-primary-100 font-medium mb-8 text-lg">
            Your data is protected. Your connections are real. South Florida&apos;s private home service network is waiting.
          </p>
          <Link
            href={APP_GATEWAY_URL}
            target="_blank"
            className="inline-flex items-center gap-3 bg-white text-primary-600 px-10 py-5 rounded-[2rem] font-black text-lg hover:bg-primary-50 transition-all"
          >
            Enter the App
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

    </div>
  );
}
