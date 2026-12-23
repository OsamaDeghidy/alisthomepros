'use client';

import Link from 'next/link';
import {
  ArrowLeft, FileText, BookOpen, Globe, Users, UserPlus, Briefcase,
  Link as LinkIcon, ShieldCheck, Info, XCircle, CreditCard, Handshake,
  Ban, Scale, RefreshCw, Gift, Search, Lock, Eye, MessageSquare,
  AlertTriangle, ShieldAlert as ShieldIcon, Gavel, LogOut, Hammer, MapPin,
  PenTool, Edit3, MoreHorizontal, Mail, ArrowRight, Shield, Star, CloudRain
} from 'lucide-react';
import { APP_GATEWAY_URL } from '@/config/site';

interface TermsSection {
  id: string;
  icon: typeof FileText;
  title: string;
  body?: string;
  warning?: string;
  afterWarning?: string;
}

const sections: TermsSection[] = [
  {
    id: 'acceptance',
    icon: FileText,
    title: '1. ACCEPTANCE OF TERMS',
    body: `These Terms of Service (“Terms”) govern your access to and use of alisthomepros.com, app.alisthomepros.com, any related mobile applications, and any related services (together, the “Platform”). The Platform is provided by A-List Home Professionals, LLC, a Florida limited liability company, also known as A-List Home Pros (“A-List,” “we,” “our,” or “us”).

By creating an account or using the Platform, you agree to these Terms and acknowledge our Privacy Policy. If you do not agree, do not use the Platform.

These Terms apply to all users, including Clients, Home Pros, Crew Members, Specialists, and A-List Affiliates (together, “Users” or “you”).

When this version applies. This version applies to new Users when it is posted. For existing Users, material changes take effect 30 days after we give notice under Section 29.`,
  },
  {
    id: 'definitions',
    icon: BookOpen,
    title: '2. DEFINITIONS',
    body: `“Client” means a homeowner or other property owner who uses the Platform to post Projects and find Service Providers.

“Home Pro” means an independent contractor who uses the Platform to offer services and who holds every license, registration, and certification required for those services, carries the insurance required by Section 8, and complies with Section 8.

“Crew Member” means an individual skilled laborer who uses the Platform to find labor work.

“Specialist” means a person who helps Clients use the Platform, gathers and organizes Project information, and supports communication. A Specialist does not manage, supervise, price, or sell construction work.

“A-List Affiliate” means a User who takes part in the referral program described in Section 16.

“Referred User” means a new User whom an A-List Affiliate personally and directly referred using the Affiliate’s unique link or code.

“Service Provider” means Home Pros, Crew Members, and Specialists.

“Project” means a home-service project posted by a Client on the Platform.

“Milestone Payments” means the optional payment feature described in Section 11. Earlier versions of these Terms called it the “Project Funds Account.”

“Payment Processor” means Stripe, Inc. and its affiliates, or another licensed payment processor we engage.

“Subscription” means a recurring paid membership offered by A-List.`,
  },
  {
    id: 'description',
    icon: Globe,
    title: '3. PLATFORM DESCRIPTION',
    body: `A-List operates an online marketplace and technology platform. It allows Clients to post Projects and connect with independent Service Providers, and allows Service Providers to connect with each other. The Platform provides software tools for posting Projects, messaging, scheduling, document storage, general budget information, and milestone tracking.`,
    warning: `A-LIST IS NOT A CONTRACTOR, SUBCONTRACTOR, GENERAL CONTRACTOR, CONSTRUCTION MANAGER, DESIGN PROFESSIONAL, INSURANCE ADJUSTER, EMPLOYER OF ANY SERVICE PROVIDER, ESCROW AGENT, BANK, OR MONEY TRANSMITTER. A-LIST DOES NOT PERFORM, BID ON, OFFER, SELL, NEGOTIATE, SUPERVISE, DIRECT, OR CONTROL ANY CONSTRUCTION, REPAIR, OR IMPROVEMENT WORK. EVERY CONTRACT FOR WORK IS MADE DIRECTLY BETWEEN THE CLIENT AND THE SERVICE PROVIDER. A-LIST IS NOT A PARTY TO THAT CONTRACT.`,
  },
  {
    id: 'platform-role',
    icon: Shield,
    title: '3A. PLATFORM ROLE AND PERSONNEL LIMITS',
    body: `3A.1 A-List personnel. A-List employees, Specialists, and representatives, including anyone who helps a Client set up an account or post a Project in person, may explain how the Platform works and help you use it. They may not quote or recommend a price, negotiate scope or price, inspect work for code compliance, make promises about the quality of any Service Provider’s work, collect payment from a Client, or sign a contract for a Client or Service Provider. If anyone claiming to act for A-List does any of these things, please report it to legal@alisthomepros.com.

3A.2 Introductions. When A-List introduces a Service Provider, the introduction is based on information available to us at the time, including information from the Service Provider and third parties. An introduction is not a recommendation, endorsement, guarantee, or warranty. You decide whether to hire any Service Provider.

3A.3 Price ranges and AI tools. Budget ranges, image analysis, voice estimates, and similar tools produce general, automated, regional information only. They are not bids, quotes, offers, contracts, engineering or design opinions, permit determinations, or insurance assessments, and they are not prepared by a licensed contractor. Only a Home Pro can give you a price for your Project.

3A.4 Target times. Any stated match time, such as “24-72 hours,” is a target and not a guarantee.`,
  },
  {
    id: 'eligibility',
    icon: Users,
    title: '4. USER ELIGIBILITY',
    body: `To use the Platform, you must:
(a) be at least 18 years of age;
(b) have the legal capacity to enter into a binding contract;
(c) be a resident of the United States;
(d) not be subject to, or owned or controlled by a person subject to, sanctions administered by the U.S. Treasury Department’s Office of Foreign Assets Control, or be listed on any U.S. government restricted-party list;
(e) not have been previously terminated from the Platform for cause; and
(f) comply with all applicable federal, state, and local laws.

Adults only. No person under 18 may access, register for, or use the Platform in any role, including as a Client, Service Provider, or A-List Affiliate. No parent or guardian may register or use an account on a minor’s behalf. If we learn that an account belongs to a person under 18, we will close it and delete the associated personal information, except records we must keep by law. Any referral amounts earned by that account before closure will be paid only to a verified adult parent or guardian, or otherwise handled as the law requires.

We may verify age and identity at any time and may deny access to anyone who does not meet these requirements.`,
  },
  {
    id: 'registration',
    icon: UserPlus,
    title: '5. ACCOUNT REGISTRATION',
    body: `You must register an account to use most Platform features. You agree to (a) provide accurate, current, and complete information; (b) keep it updated; (c) keep your login credentials secure; (d) notify us immediately of any unauthorized use of your account; and (e) accept responsibility for activity under your account.

You may not create more than one account per person or legal entity, share your account, or use automated means to create accounts.`,
  },
  {
    id: 'roles',
    icon: Briefcase,
    title: '6. USER ROLES AND RESPONSIBILITIES',
    body: `6.1 Clients. Clients shall (a) post only genuine Projects that the Client has the authority and intent to pursue; (b) sign a written contract with the Service Provider before paying for work; (c) pay Service Providers as their contract requires; (d) communicate in good faith; and (e) pay the taxes, permits, and fees that are the Client’s responsibility.

6.2 Home Pros. Home Pros shall (a) describe their qualifications, licenses, insurance, and experience honestly and completely; (b) maintain all required licenses, registrations, and insurance; (c) perform services competently, lawfully, and as agreed; (d) comply with applicable building codes, permits, and workmanship standards; (e) honor their warranties and commitments; and (f) comply with Section 8.

6.3 Crew Members. Crew Members shall:
(a) provide skilled labor professionally;
(b) fulfill agreed responsibilities;
(c) perform any work that requires a contractor license only under the direction of the licensed Home Pro or other properly licensed contractor that engaged them. A Crew Member may not contract directly with a Client for work that requires a license under Chapter 489, Florida Statutes, or a local licensing ordinance unless the Crew Member personally holds that license;
(d) comply with worker-safety rules;
(e) maintain any license or certification their work requires; and
(f) not present themselves to any Client as a contractor, or as available to perform licensed work they are not licensed to perform.

6.4 Specialists. Specialists shall:
(a) support Project communication openly and accurately;
(b) deal honestly and fairly with everyone involved;
(c) disclose any material conflict of interest;
(d) not present themselves as licensed contractors unless they are licensed;
(e) not quote, recommend, or negotiate the price or scope of any Project, and not offer or sell construction services for any Service Provider;
(f) be paid only as set out in their written agreement with A-List, and not by a percentage of a contract price between a Client and a Service Provider; and
(g) follow A-List’s written Specialist conduct standards.

6.5 A-List Affiliates. A-List Affiliates shall (a) refer only people with a genuine interest in the Platform; (b) comply with Section 16; (c) comply with the Federal Trade Commission’s Endorsement Guides; and (d) not misrepresent the Platform or potential earnings.`,
  },
  {
    id: 'independent',
    icon: LinkIcon,
    title: '7. INDEPENDENT RELATIONSHIPS',
    body: `All Users act independently. Nothing in these Terms creates an employment, agency, partnership, joint venture, or franchise relationship between A-List and any User, except for the limited payment role described in Section 12.

A-List does not control, supervise, direct, or manage the work of any Service Provider. Service Providers are solely responsible for the manner, means, and results of their work, for legal compliance, and for taxes, insurance, and benefits for themselves and anyone they engage.`,
  },
  {
    id: 'compliance',
    icon: ShieldCheck,
    title: '8. SERVICE PROVIDER LICENSING, INSURANCE AND LEGAL COMPLIANCE',
    body: `Each Service Provider represents and agrees, on an ongoing basis, to the following as they apply to its role and work:

(a) Licensing. It holds every license required by the state, county, and municipality for the work it offers, including any license required by Chapter 489 or Chapter 455, Florida Statutes. It will not bid on, accept, or perform work beyond the scope of its license, and will not use another person’s license or let another person use its own except as the law allows.

(b) Insurance. Each Home Pro maintains commercial general liability insurance of at least $1,000,000 per occurrence and $2,000,000 aggregate, workers’ compensation as required by law, and any specialty insurance its work requires. Other Service Providers maintain the insurance the law requires for their work. Proof of coverage must be provided on request.

(c) Deposits and performance. Home Pros shall comply with Fla. Stat. 489.126, including its permit-application and start-of-work deadlines when an initial payment exceeds 10 percent of the contract price.

(d) Construction liens. Home Pros shall comply with Chapter 713, Florida Statutes.

(e) Contract notices. For every residential Project in Florida, the Home Pro’s contract must include, where applicable: the construction lien notice (Fla. Stat. 713.015); the Homeowners’ Construction Recovery Fund notice (Fla. Stat. 489.1425); the construction-defect notice (Fla. Stat. 558.005); the right-to-cancel notice for home solicitation sales (Fla. Stat. 501.021-501.055); and any notice required for roof work (Fla. Stat. 489.147). A-List contract templates are a convenience only. The Home Pro is solely responsible for its contracts.

(f) Updates. Each Service Provider shall notify A-List within 5 business days of any change in its license, insurance, or legal status.

(g) Additional insured. If A-List asks, a Home Pro shall name A-List Home Professionals, LLC as an additional insured on its general liability policy for Projects introduced through the Platform, and list A-List as a certificate holder.

(h) Paying others. Home Pros shall pay subcontractors, Crew Members, and suppliers within the time required by Florida law or the applicable contract, and shall give Clients lien releases as required.

(i) Worker classification. Home Pros are solely responsible for correctly classifying anyone they engage, including Crew Members, and for wages, payroll taxes, and workers’ compensation required by Chapter 440, Florida Statutes.

(j) Permits. Home Pros shall obtain required permits in their own name and shall not ask a Client to pull an owner-builder permit for work the Home Pro is performing.

(k) Emergency pricing. During a declared state of emergency, Service Providers shall not charge unconscionable prices in violation of Fla. Stat. 501.160.

(l) Indemnity. Each Service Provider shall indemnify A-List for claims arising from its breach of this Section 8.`,
  },
  {
    id: 'recovery-fund',
    icon: Info,
    title: '9. FLORIDA HOMEOWNERS’ CONSTRUCTION RECOVERY FUND NOTICE',
    body: `The following notice must appear in each Home Pro’s contract with a Client for residential work in Florida where the value of all labor and materials exceeds $2,500. We reproduce it here for your information.`,
    warning: `FLORIDA HOMEOWNERS’ CONSTRUCTION RECOVERY FUND

PAYMENT, UP TO A LIMITED AMOUNT, MAY BE AVAILABLE FROM THE FLORIDA HOMEOWNERS’ CONSTRUCTION RECOVERY FUND IF YOU LOSE MONEY ON A PROJECT PERFORMED UNDER CONTRACT, WHERE THE LOSS RESULTS FROM SPECIFIED VIOLATIONS OF FLORIDA LAW BY A LICENSED CONTRACTOR. FOR INFORMATION ABOUT THE RECOVERY FUND AND FILING A CLAIM, CONTACT THE FLORIDA CONSTRUCTION INDUSTRY LICENSING BOARD AT THE FOLLOWING TELEPHONE NUMBER AND ADDRESS:

Construction Industry Licensing Board, 2601 Blair Stone Road, Tallahassee, FL 32399-1039, (850) 487-1395.`,
  },
  {
    id: 'cancel',
    icon: XCircle,
    title: '10. RIGHT TO CANCEL',
    body: `If your agreement with a Service Provider is a home solicitation sale under Fla. Stat. 501.021-501.055 (generally, a sale over $25 that is solicited and agreed to somewhere other than the seller’s fixed business location), you may cancel until midnight of the third business day after the day you sign.

You may cancel by giving written notice to the Service Provider in person or by mail at the address in your agreement. Notice by mail is effective when postmarked. You may also email the Service Provider or use the Platform’s cancellation tool where available. Payments you made under that agreement must be returned to you as the law requires.`,
  },
  {
    id: 'project-payments',
    icon: CreditCard,
    title: '11. PROJECT PAYMENTS',
    body: `11.1 Direct payment. Unless Milestone Payments are turned on for your Project, the Client pays the Home Pro directly under their own written contract. A-List does not collect, receive, hold, or release those payments, and charges no commission on them.

11.2 Milestone Payments. A-List may later offer Milestone Payments as an optional feature. Sections 11.3 through 11.8, 12, and 13 apply only after we turn the feature on, give Users at least 30 days’ notice, and post any fees.

11.3 How it works. A Client may fund a Project milestone by card or bank payment and later instruct release of those funds to the Home Pro. Payments are processed and held by the Payment Processor through accounts in the Home Pro’s name. A-List does not take possession or ownership of Project funds or deposit them in an A-List bank account. A-List passes the Client’s release instructions to the Payment Processor.

11.4 Release. Funds are released when the Client approves the milestone or as provided in Section 21.`,
    warning: `11.5 NOT ESCROW; NOT A BANK. MILESTONE PAYMENTS ARE NOT AN ESCROW, TRUST, OR BANK ACCOUNT. A-LIST IS NOT AN ESCROW AGENT, TRUSTEE, FIDUCIARY, BANK, OR MONEY TRANSMITTER. FUNDS ARE NOT FDIC-INSURED THROUGH A-LIST AND DO NOT EARN INTEREST FOR ANY USER.`,
    afterWarning: `11.6 Fees. Membership fees are described in Section 15. Any Milestone Payments fee will be shown before you confirm a payment. We will give at least 30 days’ notice before adding or increasing a fee.

11.7 Payout methods. Payouts are made only through the Payment Processor to a bank account or debit card in the Home Pro’s verified name. A-List does not send payouts by Zelle, Cash App, or any other peer-to-peer service.

11.8 Contract first. Clients should not fund a milestone until they have a signed written contract that describes the work it covers.

11.9 Taxes. Users are responsible for their own taxes. Tax forms will be issued where required.`,
  },
  {
    id: 'limited-payment-agent',
    icon: Handshake,
    title: '12. LIMITED PAYMENT AGENT',
    body: `If any Project funds are deemed to be received by A-List rather than solely by the Payment Processor, each Service Provider appoints A-List as its limited agent solely to receive Client payments on its behalf. A Client’s payment through Milestone Payments then satisfies the Client’s payment obligation to the Service Provider for that amount. This appointment is limited to receiving payment and does not make A-List the Service Provider’s agent for any other purpose.`,
  },
  {
    id: 'non-circumvention',
    icon: Ban,
    title: '13. NON-CIRCUMVENTION',
    body: `13.1 When it applies. This Section starts only when Milestone Payments are turned on under Section 11.2. Until then, Service Providers may be paid directly by Clients and owe A-List nothing on those payments.

13.2 Who it applies to. This Section applies to Service Providers and A-List Affiliates. It does not apply to Clients acting as consumers.

13.3 Obligation. For 12 months after a Service Provider is first introduced to a person through the Platform, the Service Provider will not accept or solicit payment for a Project with that person outside the Platform in order to avoid A-List’s fees.

13.4 Conversion fee. A Service Provider that breaches this Section agrees to pay the platform fees A-List would have earned had the work been paid through the Platform. The parties agree this is a reasonable estimate of A-List’s loss and not a penalty.

13.5 Exceptions. This Section does not apply to relationships that existed before the introduction and that the Service Provider can document, or to work first requested after the 12-month period.`,
  },
  {
    id: 'conduct',
    icon: Scale,
    title: '14. CODE OF CONDUCT',
    body: `Users shall not (a) misrepresent identity, licensing, or insurance; (b) harass or discriminate against anyone; (c) post fake Projects or reviews; (d) hack, disrupt, or interfere with the Platform; (e) use the Platform for an unlawful purpose; (f) scrape data; (g) infringe intellectual property; or (h) breach Section 13 when it applies.

Violations may result in a warning, suspension, or termination. A-List does not keep or forfeit any User’s Project funds as a penalty.`,
  },
  {
    id: 'reviews',
    icon: Star,
    title: '14A. REVIEWS AND RATINGS',
    body: `(a) Reviews must reflect the reviewer’s genuine, first-hand experience.

(b) Service Providers may not review themselves or competitors, ask friends, family, or employees to review them, or offer anything of value for a review or for removing a negative review.

(c) A-List does not remove or suppress reviews because they are negative. We remove reviews only for objective violations, such as threats, personal information, unrelated content, or reviews we reasonably believe are fake. We apply this equally to positive and negative reviews.

(d) If A-List offers an incentive for reviews, it will be offered regardless of sentiment and disclosed on the review.

(e) Nothing in these Terms restricts your right to post an honest review anywhere.`,
  },
  {
    id: 'insurance-claims',
    icon: CloudRain,
    title: '14B. INSURANCE CLAIMS AND STORM WORK',
    body: `Service Providers may not use the Platform to (a) solicit a Client to file a property insurance claim for roof damage, or offer anything of value for doing so, in violation of Fla. Stat. 489.147; (b) offer to pay, waive, or rebate an insurance deductible; (c) obtain an assignment of post-loss insurance benefits where Fla. Stat. 627.7152 prohibits it; (d) act as a public adjuster unless licensed; or (e) charge unconscionable prices during a declared state of emergency. A-List may remove any Project or message that violates this Section.`,
  },
  {
    id: 'memberships',
    icon: RefreshCw,
    title: '15. MEMBERSHIPS AND SUBSCRIPTIONS',
    body: `15.1 Paid plans. The current Founding rates are $200 per month for Home Pros and $50 per month for Crew Members. Current pricing is posted at alisthomepros.com/pricing.`,
    warning: `15.2 AUTOMATIC RENEWAL. IF YOU PURCHASE A MONTHLY MEMBERSHIP, IT WILL AUTOMATICALLY RENEW EVERY MONTH AT YOUR CURRENT RATE, AND YOUR PAYMENT METHOD WILL BE CHARGED ON THE SAME DAY EACH MONTH, UNTIL YOU CANCEL. We will show the price, billing frequency, and renewal terms before you confirm, and you will agree to them with a separate checkbox.`,
    afterWarning: `15.3 How to cancel. You can cancel online at any time in Settings > Subscriptions with no more steps than it took to sign up. You may also cancel by emailing support@alisthomepros.com. We will confirm your cancellation by email.

15.4 When cancellation takes effect. Cancellation stops future renewals. You keep access through the end of the period you paid for.

15.5 Price changes. We will email you at least 30 days before any price increase takes effect, and you may cancel before it applies.

15.6 Founding rates. A Founding member keeps the Founding rate for the period shown at checkout while the membership stays continuously active. If checkout shows no period, the rate continues until changed under Section 15.5. If the membership lapses, the Founding rate ends.

15.7 Annual plans. If we offer a plan of 12 months or longer, its price, renewal, and refund terms will be shown before you buy. If it renews automatically, we will send you a reminder 30 to 60 days before the cancellation deadline, as required by Fla. Stat. 501.165.

15.8 Refunds. Except where the law requires otherwise or your checkout terms say otherwise, fees are non-refundable and we do not refund partial months. If you are charged after you cancelled, contact us and we will refund that charge.

15.9 No guaranteed results. Membership gives access to Platform tools and opportunities. A-List does not guarantee any number of Projects, introductions, leads, jobs, or income.`,
  },
  {
    id: 'affiliate-program',
    icon: Gift,
    title: '16. A-LIST AFFILIATE PROGRAM',
    body: `16.1 Single level only. Commissions are paid only on Subscription fees paid by Referred Users whom the Affiliate personally and directly referred. No commission, bonus, or reward is based on referrals made by anyone else. There are no downline, network, or multiplier rewards.

16.2 Commission. The commission is 10% of net Subscription revenue received from each Referred User, paid monthly while that Subscription is active.

16.3 No purchase required. Affiliates do not have to buy a membership or pay any fee to participate or earn commissions.

16.4 Not based on construction. Commissions are never based on the value of a construction contract.

16.5 Disclosure. Affiliates must clearly and conspicuously disclose their connection to A-List when promoting it, for example with “#ad” or “Paid partner.”

16.6 Earnings. A-List makes no promise of earnings. Many participants may earn little or nothing.

16.7 Payment. Commissions are paid monthly in arrears once the balance reaches $25.00.`,
  },
  {
    id: 'background',
    icon: Search,
    title: '17. BACKGROUND CHECKS',
    body: `A-List may obtain a “consumer report,” as defined in the Fair Credit Reporting Act, about a Service Provider to decide Platform eligibility. A report may include criminal history and professional licenses. We will obtain a report only after giving a separate written disclosure and receiving the Service Provider’s written authorization, and we will follow Fair Credit Reporting Act procedures before and after any adverse action.`,
  },
  {
    id: 'ip',
    icon: Lock,
    title: '18. INTELLECTUAL PROPERTY',
    body: `18.1 A-List property. The Platform and its content, other than User content, belong to A-List or its licensors.

18.2 User content. You keep ownership of content you post. You give A-List a non-exclusive, royalty-free license to host, display, and use it to operate and promote the Platform. You must have the right to post it.

18.3 Feedback. We may use your suggestions without owing you payment.

18.4 Copyright notices. Send notices under the Digital Millennium Copyright Act to dmca@alisthomepros.com.`,
  },
  {
    id: 'privacy',
    icon: Eye,
    title: '19. PRIVACY',
    body: `Our Privacy Policy explains how we collect, use, and share personal information and how to exercise your privacy rights.`,
  },
  {
    id: 'third-party-pii',
    icon: Shield,
    title: '20. INFORMATION ABOUT OTHER PEOPLE',
    body: `You are responsible for any personal information about other people that you upload, such as employees or subcontractors. You must give any required notices and obtain any required consents. You agree to indemnify A-List for claims arising from that information.`,
  },
  {
    id: 'user-disputes',
    icon: MessageSquare,
    title: '21. DISPUTES BETWEEN USERS',
    body: `21.1 Help from A-List. A-List may help Users communicate about a dispute but is not required to. A-List does not decide who is right under a construction contract.

21.2 Disputed Milestone Payments. If Milestone Payments are in use and a User reports a dispute, we may ask the Payment Processor to delay the disputed release for no more than 30 days. Funds are then released according to the parties’ joint written instructions, a court order or arbitration award, or the Client-Service Provider contract.

21.3 No guarantee. A-List does not guarantee any outcome.

21.4 Between Users. Disputes between Users are resolved under their own contract and applicable law. Section 26 applies only to disputes with A-List.`,
  },
  {
    id: 'warranties',
    icon: AlertTriangle,
    title: '22. DISCLAIMER OF WARRANTIES',
    warning: `THE PLATFORM IS PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE FULLEST EXTENT PERMITTED BY LAW, A-LIST DISCLAIMS ALL WARRANTIES, INCLUDING MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE. A-LIST MAKES NO WARRANTY ABOUT ANY SERVICE PROVIDER’S QUALITY OR SAFETY OR ABOUT ANY PROJECT OUTCOME.

A-LIST’S VERIFICATION CONFIRMS ONLY THE SPECIFIC ITEMS DESCRIBED ON OUR VERIFICATION STANDARDS PAGE, AS OF THE DATE CHECKED. BADGES SUCH AS “VERIFIED,” “CERTIFIED,” OR “FOUNDING” DESCRIBE A MEMBER’S STATUS IN OUR PROGRAM. THEY ARE NOT A GUARANTEE OF SKILL, HONESTY, SAFETY, INSURANCE COVERAGE FOR ANY CLAIM, OR WORK QUALITY.`,
    afterWarning: `Before work begins, Clients should confirm licenses at myfloridalicense.com and obtain a current certificate of insurance directly from the insurer or agent.`,
  },
  {
    id: 'liability',
    icon: ShieldIcon,
    title: '23. LIMITATION OF LIABILITY',
    warning: `23.1 TO THE FULLEST EXTENT PERMITTED BY LAW, A-LIST AND ITS MEMBERS, MANAGERS, OFFICERS, EMPLOYEES, AND AGENTS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR LOST PROFITS OR REVENUE, ARISING OUT OF OR RELATED TO THE PLATFORM OR ANY PROJECT, INCLUDING DAMAGES CAUSED IN WHOLE OR IN PART BY A-LIST’S OWN NEGLIGENCE.

23.2 TO THE FULLEST EXTENT PERMITTED BY LAW, A-LIST’S TOTAL LIABILITY FOR ALL CLAIMS ARISING OUT OF OR RELATED TO THE PLATFORM, INCLUDING CLAIMS BASED ON A-LIST’S OWN NEGLIGENCE, WILL NOT EXCEED THE GREATER OF (A) $100, OR (B) THE FEES YOU PAID TO A-LIST IN THE 12 MONTHS BEFORE THE EVENT GIVING RISE TO THE CLAIM.

23.3 A-LIST IS NOT LIABLE FOR ANY PROPERTY DAMAGE, PERSONAL INJURY, DEFECTIVE WORK, DELAY, ABANDONMENT, LIEN, CODE VIOLATION, OR OTHER LOSS CAUSED BY ANY SERVICE PROVIDER OR CLIENT. YOUR REMEDY FOR THOSE LOSSES IS AGAINST THE RESPONSIBLE USER AND ITS INSURER.`,
    afterWarning: `23.4 Project funds. Section 23.2 does not limit A-List’s obligation to pass on release or return instructions for Milestone Payments under these Terms.

23.5 Exclusions. Nothing in these Terms limits liability for fraud, intentional misconduct, gross negligence, or any liability that cannot be limited under applicable law, including rights under the Florida Deceptive and Unfair Trade Practices Act that cannot be waived.`,
  },
  {
    id: 'indemnity',
    icon: Gavel,
    title: '24. INDEMNIFICATION',
    body: `24.1 User indemnity. You agree to defend and indemnify A-List from claims arising from your breach of these Terms, your violation of law, or services you provide through the Platform.

24.2 Service Provider indemnity. Each Service Provider will defend, indemnify, and hold harmless A-List from all claims, losses, fines, and expenses, including reasonable attorney’s fees, arising out of the Service Provider’s work, licensing, insurance, permits, contracts, employees, subcontractors, Crew Members, suppliers, or violation of law, including claims that A-List negligently selected, verified, or introduced the Service Provider.

24.3 Consumer limits. For Clients acting as consumers, Section 24.1 applies only to claims arising from the Client’s own breach of these Terms, violation of law, or intentional misconduct.

24.4 Release. To the fullest extent permitted by law, if you have a dispute with another User, you release A-List from claims arising from that dispute, including claims you do not yet know about. California residents waive California Civil Code Section 1542 to that extent. This release does not cover the matters listed in Section 23.5.`,
  },
  {
    id: 'termination',
    icon: LogOut,
    title: '25. ACCOUNT TERMINATION',
    body: `You may close your account at any time in settings. A-List may suspend or terminate an account for a violation of these Terms, harmful conduct, or legal risk. You may appeal within 30 days by emailing appeals@alisthomepros.com. Sections that by their nature should continue after termination will continue, including Sections 13, 18, and 22 through 27.`,
  },
  {
    id: 'arbitration',
    icon: Hammer,
    title: '26. ARBITRATION AND CLASS ACTION WAIVER',
    body: `26.1 Informal resolution first. Before starting arbitration or a small-claims case, you and A-List agree to send a written notice describing the claim and the relief sought (to legal@alisthomepros.com for A-List, or to your account email for you), and to meet by phone or video within 30 days in a good-faith effort to resolve it. The individual claimant must attend personally, with counsel if desired. Limitations periods are paused during this process.

26.2 Agreement to arbitrate. Except as stated below, any dispute between you and A-List arising out of or relating to these Terms or the Platform will be resolved by final, binding, individual arbitration administered by the American Arbitration Association (AAA). Its Consumer Arbitration Rules apply if you use the Platform as a consumer. Its Commercial Arbitration Rules apply if you use the Platform for business, including all Home Pros, Crew Members, Specialists, and Affiliates. The Federal Arbitration Act governs this Section.

26.3 Location and fees. For consumers, any in-person hearing will be held in the county where you live, or by video or on the documents at your choice. A-List will pay all AAA fees for consumer arbitrations beyond the consumer’s filing fee as the AAA Consumer Rules require.

26.4 Exceptions. Either party may (a) bring an individual claim in small claims court if it qualifies, and (b) seek injunctive relief in court for infringement or misuse of intellectual property or unauthorized access to the Platform.`,
    warning: `26.5 CLASS ACTION WAIVER. CLAIMS MAY BE BROUGHT ONLY IN AN INDIVIDUAL CAPACITY, NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY CLASS, COLLECTIVE, CONSOLIDATED, OR REPRESENTATIVE PROCEEDING. THE ARBITRATOR MAY NOT CONSOLIDATE CLAIMS, EXCEPT AS SECTION 26.6 ALLOWS, OR AWARD RELIEF TO ANYONE OTHER THAN THE INDIVIDUAL CLAIMANT.`,
    afterWarning: `26.6 Mass filings. If 25 or more similar demands are filed against A-List by or with the help of the same or coordinated counsel, the AAA Mass Arbitration Supplementary Rules will apply. Counsel will select 10 bellwether cases, 5 by each side, to proceed first. All other cases will be held, with no fees assessed, until those cases are decided. The parties will then mediate the remaining claims in good faith before further cases proceed. Limitations periods are paused while a case is held.

26.7 Opt-out. You may opt out of this Section 26 within 30 days after you first accept these Terms by emailing arbitration-optout@alisthomepros.com with your name, account email, and a statement that you opt out. Opting out does not affect any other part of these Terms.

26.8 Severability. If the class action waiver is found unenforceable as to any claim or request for relief, that claim or request will be severed and heard in court after the individual arbitrable claims are decided, and the rest of this Section remains in effect.

26.9 Changes. If A-List changes this Section 26, you may reject the change by emailing the opt-out address within 30 days, and the prior version will continue to apply to you.`,
  },
  {
    id: 'law',
    icon: MapPin,
    title: '27. GOVERNING LAW AND VENUE',
    body: `These Terms are governed by the laws of the State of Florida and applicable federal law, without regard to conflict-of-law rules. Subject to Section 26, the exclusive venue for any court proceeding is the state courts located in Palm Beach County, Florida, or the United States District Court for the Southern District of Florida, except that a consumer may bring an action in the county where the consumer resides.`,
  },
  {
    id: 'electronic',
    icon: PenTool,
    title: '28. ELECTRONIC SIGNATURES AND COMMUNICATIONS',
    body: `You agree to do business with us electronically and to receive records, notices, and tax forms electronically. Your electronic signature has the same effect as a handwritten one. You may ask for a paper copy or withdraw this consent by emailing support@alisthomepros.com, but we may then be unable to keep your account open.`,
  },
  {
    id: 'changes',
    icon: Edit3,
    title: '29. CHANGES TO TERMS',
    body: `We may change these Terms. For material changes, we will give at least 30 days’ notice by email or in the app and ask you to accept the new version. Changes do not apply to disputes that arose before they took effect.`,
  },
  {
    id: 'additional',
    icon: ShieldCheck,
    title: '30. ADDITIONAL PROVISIONS',
    body: `30.1 Authorized use. Only registered Users may use account features, and only for their intended purpose.

30.2 Competitor access. You may not use the Platform to build or improve a competing service or to copy its features or data.

30.3 Recording and monitoring. Messages sent through the Platform are stored and may be reviewed for safety, fraud prevention, dispute resolution, and enforcement of these Terms. A-List will not record a phone or video call without first telling all participants. Voice features record audio only after you tap to start. Do not use them to record other people without their consent.

30.4 Calls and text messages. With your consent, A-List may text you customer support messages, app registration links you request, appointment reminders, Project updates, and Specialist consultation scheduling. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time or HELP for help. Consent to receive texts is not a condition of any purchase. We will send marketing calls or texts using automated technology only if you have separately given prior express written consent.

30.5 AI and automated tools. Automated results may be wrong. Section 3A.3 applies to them.

30.6 Verification. Verification confirms the items described on our Verification Standards page as of the date checked. It may also include background screening. Free or unverified accounts have not completed these checks.

30.7 Marketing statements. Our website and app describe our services in general terms. If a marketing statement conflicts with these Terms, these Terms control. This does not excuse any statement that is false or misleading. If you believe a statement is inaccurate, please tell us at legal@alisthomepros.com.

30.8 Accessibility. We want everyone to be able to use the Platform. If you have difficulty, contact support@alisthomepros.com or call 1-866-882-5478 and we will help.`,
  },
  {
    id: 'misc',
    icon: MoreHorizontal,
    title: '31. MISCELLANEOUS',
    body: `31.1 Entire agreement. These Terms, the Privacy Policy, and any written agreement you sign with A-List are the entire agreement between you and A-List about the Platform.

31.2 Severability. If part of these Terms is unenforceable, the rest remains in effect.

31.3 No waiver. If we do not enforce a provision, we have not waived it.

31.4 Assignment. You may not transfer your account or these Terms without our consent. We may assign these Terms in a merger, acquisition, or sale of assets.

31.5 Events beyond control. Neither party is liable for delay caused by events beyond its reasonable control, such as hurricanes, outages, or government action.

31.6 Legal notices. Send legal notices to the address in Section 32. We may send notices to your account email.

31.7 Export compliance. You must follow applicable U.S. export and sanctions laws.

31.8 No third-party rights. These Terms do not give rights to anyone who is not a party to them.`,
  },
  {
    id: 'contact',
    icon: Mail,
    title: '32. CONTACT',
    body: `Legal questions: legal@alisthomepros.com
Support: support@alisthomepros.com or 1-866-882-5478
Mail: A-List Home Professionals, LLC, 5133 Pine Grove Drive, West Palm Beach, Florida 33417`,
  },
];

export default function TermsPage() {
  return (
    <div className="bg-[#fcfdff] min-h-screen selection:bg-primary-100 selection:text-primary-900 pb-24">
      {/* Hero Section */}
      <section className="bg-gray-950 text-white py-32 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600 rounded-full blur-[200px] opacity-10 -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
        <div className="max-w-5xl mx-auto relative z-10 pt-10 text-center">
           <Link href="/" className="inline-flex items-center gap-2 text-primary-400 hover:text-white transition-colors mb-12 font-black uppercase tracking-[0.2em] text-[10px]">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
           </Link>
           <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-tight uppercase italic pr-12 overflow-visible">
             Terms of <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600 pr-10">Service</span>
           </h1>
           <p className="text-white/60 text-sm md:text-base font-bold mb-6">
             A-List Home Professionals, LLC, also known as A-List Home Pros
           </p>
           <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-white/60 font-bold uppercase tracking-widest text-[10px]">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                 <ShieldCheck className="w-4 h-4 text-primary-400" />
                 Version 4.0
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                 <RefreshCw className="w-4 h-4 text-primary-400" />
                 Last updated December 22, 2026
              </div>
           </div>
        </div>
      </section>

      {/* Important Alert */}
      <section className="px-4 -mt-12 relative z-20">
         <div className="max-w-4xl mx-auto bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl border border-gray-100 flex flex-col md:flex-row gap-10 items-center text-center md:text-left">
            <div className="w-24 h-24 bg-red-50 rounded-[2rem] flex items-center justify-center shrink-0 shadow-lg shadow-red-500/5">
               <AlertTriangle className="w-12 h-12 text-red-500" />
            </div>
            <div>
               <h2 className="text-2xl font-black text-gray-950 mb-4 tracking-tight uppercase italic pr-4">IMPORTANT: PLEASE READ CAREFULLY.</h2>
               <p className="text-gray-500 font-medium leading-relaxed italic pr-4">
                 SECTION 26 CONTAINS A BINDING ARBITRATION AGREEMENT AND A CLASS ACTION WAIVER THAT AFFECT YOUR LEGAL RIGHTS. YOU MAY OPT OUT WITHIN 30 DAYS AFTER YOU FIRST ACCEPT THESE TERMS.
               </p>
            </div>
         </div>
      </section>

      {/* Table of Contents */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
             {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group p-6 bg-white border border-gray-100 rounded-3xl hover:border-primary-200 hover:shadow-xl transition-all"
                >
                   <div className="w-8 h-8 bg-gray-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-50 transition-colors">
                      <section.icon className="w-4 h-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
                   </div>
                   <p className="text-[10px] font-black text-gray-950 uppercase tracking-tight leading-tight italic line-clamp-2">
                      {section.title}
                   </p>
                </a>
             ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="px-4">
        <div className="max-w-4xl mx-auto space-y-24">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.id} id={section.id} className="scroll-mt-32">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                   <div className="w-16 h-16 bg-gray-950 rounded-2xl flex items-center justify-center shrink-0 shadow-xl">
                      <Icon className="w-8 h-8 text-primary-400" />
                   </div>
                   <div className="space-y-6 flex-1">
                      <h2 className="text-3xl font-black text-gray-950 uppercase tracking-tighter italic pr-12 overflow-visible">
                         {section.title}
                      </h2>
                      {section.body && (
                        <div className="space-y-6">
                          {section.body.split('\n\n').map((para, i) => (
                            <p key={i} className="text-lg text-gray-500 font-medium leading-relaxed italic pr-4 whitespace-pre-wrap">
                              {para}
                            </p>
                          ))}
                        </div>
                      )}

                      {section.warning && (
                        <div className="bg-amber-50 border-l-4 border-amber-400 p-8 rounded-r-[2rem] mt-8">
                           <div className="flex items-start gap-4">
                              <Info className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                              <div className="space-y-4">
                                {section.warning.split('\n\n').map((para, i) => (
                                  <p key={i} className="text-amber-900 font-black italic uppercase text-sm leading-relaxed pr-4 whitespace-pre-wrap">
                                    {para}
                                  </p>
                                ))}
                              </div>
                           </div>
                        </div>
                      )}

                      {section.afterWarning && (
                        <div className="space-y-6 mt-6">
                          {section.afterWarning.split('\n\n').map((para, i) => (
                            <p key={i} className="text-lg text-gray-500 font-medium leading-relaxed italic pr-4 whitespace-pre-wrap">
                              {para}
                            </p>
                          ))}
                        </div>
                      )}
                   </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Acknowledgment */}
      <section className="px-4 py-32">
         <div className="max-w-5xl mx-auto bg-gray-950 rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-transparent opacity-50"></div>
            <div className="relative z-10">
               <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter uppercase italic pr-12 overflow-visible">
                 Ready to <span className="text-primary-400 pr-10">Proceed?</span>
               </h2>
               <p className="text-xl text-white/60 font-medium italic mb-12 max-w-2xl mx-auto">
                 By using the Platform, you acknowledge that you have read and agree to be bound by these Terms.
               </p>
               <div className="flex flex-col items-center gap-6">
                 <Link
                   href={APP_GATEWAY_URL}
                   className="inline-flex items-center gap-4 bg-primary-600 text-white px-12 py-6 rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-white hover:text-gray-950 transition-all shadow-2xl shadow-primary-500/20 group"
                 >
                    Accept & Enter
                    <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                 </Link>
               </div>
               <p className="mt-12 text-white/30 text-[10px] font-black uppercase tracking-[0.3em] italic">
                 © 2026 A-List Home Professionals, LLC. All rights reserved.
               </p>
            </div>
         </div>
      </section>
    </div>
  );
}
