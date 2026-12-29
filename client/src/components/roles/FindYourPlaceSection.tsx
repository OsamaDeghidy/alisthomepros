'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, X } from 'lucide-react';
import { APP_GATEWAY_URL } from '@/config/site';
import { getMonthlyPricingByGroup } from '@/config/foundingPlans';

type RoleTab = 'home-pro' | 'crew' | 'hiring';

interface VideoModalItem {
  title: string;
  youtubeId: string;
  subtitle?: string;
}

const ROLE_VIDEOS: Record<
  'contractor' | 'subcontractor' | 'crew' | 'homeowner' | 'industryPartner' | 'specialist',
  VideoModalItem
> = {
  contractor: {
    title: 'How Home Pros Use A-List',
    youtubeId: 'qt-4TI1uLeI',
    subtitle: 'Walkthrough for Contractors',
  },
  subcontractor: {
    title: 'How Home Pros Use A-List',
    youtubeId: 'qt-4TI1uLeI',
    subtitle: 'Temporary video until a dedicated Subcontractor episode is published',
  },
  crew: {
    title: 'How to Create Your A-List Profile',
    youtubeId: 'F9sL_pQ25Ro',
    subtitle: 'Temporary video until a dedicated Crew Member episode is published',
  },
  homeowner: {
    title: 'How to Post Your Project',
    youtubeId: 'sc3Zilg096A',
    subtitle: 'Step-by-step guide for Property Owners',
  },
  industryPartner: {
    title: 'How to Post Your Project',
    youtubeId: 'sc3Zilg096A',
    subtitle: 'Temporary video until a dedicated Industry Partner episode is published',
  },
  specialist: {
    title: 'More Than a Network: How A-List Works',
    youtubeId: '7fFMHyLV8UE',
    subtitle: 'Temporary video until a dedicated Specialist episode is published',
  },
};

const FAQ_ITEMS = [
  {
    id: 'faq-home-pro-vs-crew',
    q: 'What is the difference between a Home Pro and a Crew Member?',
    a: 'Home Pros run businesses. Crew Members offer their skills and labor as individuals.',
  },
  {
    id: 'faq-contractor-vs-sub',
    q: 'What is the difference between a Contractor and a Subcontractor?',
    a: 'Contractors can accept jobs within their verified license scope. Subcontractors run trade businesses and can accept work that meets licensing and platform rules.',
  },
  {
    id: 'faq-license',
    q: 'Do I need a contractor’s license to join?',
    a: 'No. Choose the membership that fits your business or individual skills. Your credentials and role determine which projects you can accept.',
  },
  {
    id: 'faq-explore',
    q: 'Can I explore the platform before creating an account?',
    a: 'Yes. Explore the role descriptions, membership options and videos before registering.',
  },
  {
    id: 'faq-specialist',
    q: 'Can I hire someone to help manage my project?',
    a: 'Property owners can request a Specialist for consultations, planning and coordination.',
  },
  {
    id: 'faq-payments',
    q: 'Can Crew Members and Subcontractors receive payments?',
    a: 'Eligibility depends on the work, hiring agreement and payment verification. In-app payments are not advertised as active until separately approved.',
  },
];

function getTabForHash(hash: string): RoleTab {
  switch (hash) {
    case '#crew':
      return 'crew';
    case '#hiring':
    case '#homeowner':
    case '#industry-partner':
    case '#specialist':
      return 'hiring';
    case '#home-pro':
    case '#subcontractor':
    default:
      return 'home-pro';
  }
}

interface FindYourPlaceSectionProps {
  /** Use true when embedded inside the homepage (where hero already has h1). */
  embedded?: boolean;
}

export default function FindYourPlaceSection({ embedded = false }: FindYourPlaceSectionProps) {
  const contractorPricing = getMonthlyPricingByGroup('home_pro');
  const subcontractorPricing = getMonthlyPricingByGroup('subcontractor');
  const crewPricing = getMonthlyPricingByGroup('crew');

  const [activeTab, setActiveTab] = useState<RoleTab>('home-pro');
  const [activeHash, setActiveHash] = useState<string>('#home-pro');
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([]);
  const [activeVideo, setActiveVideo] = useState<VideoModalItem | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncFromHash = (shouldScroll: boolean) => {
      const rawHash = window.location.hash.toLowerCase();
      if (!rawHash) return;

      const validHashes = [
        '#home-pro',
        '#subcontractor',
        '#crew',
        '#hiring',
        '#homeowner',
        '#industry-partner',
        '#specialist',
        '#find-your-place',
      ];
      if (!validHashes.includes(rawHash)) return;

      setActiveHash(rawHash === '#find-your-place' ? '#home-pro' : rawHash);
      setActiveTab(getTabForHash(rawHash));

      if (rawHash === '#specialist') {
        setOpenFaqIds((prev) =>
          prev.includes('faq-specialist') ? prev : [...prev, 'faq-specialist']
        );
      }

      if (shouldScroll) {
        requestAnimationFrame(() => {
          const targetId = rawHash.replace('#', '');
          const el =
            document.getElementById(targetId) ?? cardRef.current;
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
    };

    syncFromHash(true);
    const onHashChange = () => syncFromHash(true);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateHash = (hash: string) => {
    if (typeof window !== 'undefined' && window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    setActiveHash(hash);
    setActiveTab(getTabForHash(hash));
    if (hash === '#specialist') {
      setOpenFaqIds((prev) =>
        prev.includes('faq-specialist') ? prev : [...prev, 'faq-specialist']
      );
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const HeadingTag = embedded ? 'h2' : 'h1';

  return (
    <section
      id="find-your-place"
      className={`bg-[#f6f9fc] dark:bg-gray-950 text-[#10243c] dark:text-white scroll-mt-24 ${
        embedded ? 'py-20 md:py-28 px-4 border-y border-[#dfe8ef] dark:border-gray-800' : 'pt-12 pb-24 px-4 min-h-screen'
      }`}
    >
      <div className="w-[min(1080px,96%)] mx-auto">
        {/* Intro */}
        <div className="text-center mb-6 md:mb-7">
          <HeadingTag className="text-[clamp(30px,5vw,56px)] leading-[1.09] tracking-[-0.04em] font-black">
            Find Your Place on{' '}
            <span className="text-[#0079b8] dark:text-primary-400">A-List</span>
          </HeadingTag>
          <p className="text-[#50637b] dark:text-gray-300 mt-3 mx-auto text-[15px] md:text-[17px] max-w-2xl font-medium">
            Do you run a business, work on a crew or need someone for a project? Discover the role that best fits your needs.
          </p>
        </div>

        {/* Pill Tabs */}
        <nav
          aria-label="Choose your role on A-List"
          className="flex justify-center gap-2 flex-wrap mx-auto mb-6"
        >
          {[
            { id: 'home-pro' as RoleTab, hash: '#home-pro', label: 'I’m a Home Pro' },
            { id: 'crew' as RoleTab, hash: '#crew', label: 'I’m a Crew Member' },
            { id: 'hiring' as RoleTab, hash: '#hiring', label: 'I’m Hiring' },
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <a
                key={tab.id}
                href={tab.hash}
                aria-current={isSelected ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateHash(tab.hash);
                }}
                className={`px-5 py-2.5 rounded-[28px] text-[14px] md:text-[15px] font-bold border transition-all focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#bc8100] ${
                  isSelected
                    ? 'bg-[#102d4a] text-white border-[#102d4a] dark:bg-[#0079b8] dark:border-[#0079b8]'
                    : 'bg-white text-[#415773] border-[#d6e2ed] hover:border-[#0079b8] dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700'
                }`}
              >
                {tab.label}
              </a>
            );
          })}
        </nav>

        {/* Split Card */}
        <div ref={cardRef} className="scroll-mt-28">
          {/* HOME PRO */}
          {activeTab === 'home-pro' && (
            <article
              id="home-pro"
              className="grid grid-cols-1 md:grid-cols-[41%_1fr] overflow-hidden rounded-[24px] bg-white dark:bg-gray-900 border border-[#dee7ee] dark:border-gray-800 shadow-[0_10px_36px_rgba(18,48,82,0.05)] scroll-mt-28"
            >
              {/* Photo + Play Overlay */}
              <button
                type="button"
                onClick={() => setActiveVideo(ROLE_VIDEOS.contractor)}
                aria-label="Watch video: How Home Pros Use A-List"
                className="relative min-h-[210px] md:min-h-[395px] flex items-end p-5 md:p-7 bg-[#163449] text-left group cursor-pointer focus-visible:outline-[3px] focus-visible:outline-offset-[-4px] focus-visible:outline-[#e9b535]"
              >
                <Image
                  src="/home_pro_card.png"
                  alt="Home Pro on site"
                  fill
                  className="object-cover object-[50%_35%]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#051c33]/95 via-[#051c33]/25 to-transparent" />
                <span className="relative z-10 flex items-center gap-3.5 text-white font-bold leading-snug text-sm md:text-base">
                  <span className="w-[44px] h-[44px] md:w-[51px] md:h-[51px] rounded-full bg-[#e9b535] group-hover:bg-[#ffcf52] flex items-center justify-center shrink-0 transition-colors">
                    <Play className="w-5 h-5 fill-[#122840] text-[#122840] ml-0.5" />
                  </span>
                  <span>
                    <small className="block text-[11px] tracking-[1.55px] font-extrabold uppercase text-[#f9d87d] mb-1">
                      Watch Video
                    </small>
                    How Home Pros Use A-List
                  </span>
                </span>
              </button>

              {/* Right Copy */}
              <div className="p-6 md:p-9 lg:px-10 self-center">
                <span className="flex items-center gap-2.5 text-[11px] tracking-[1.55px] font-extrabold uppercase text-[#006da8] dark:text-primary-400">
                  <span className="w-6 h-[3px] bg-[#e9b535] inline-block" />
                  Home Pro
                </span>
                <h2 className="text-[26px] md:text-[32px] tracking-[-0.04em] leading-[1.15] font-black mt-2 mb-4">
                  Two ways to join as a Home Pro
                </h2>

                {/* Option 1: Contractor */}
                <div
                  className={
                    activeHash === '#home-pro'
                      ? 'bg-[#f0f8fe] dark:bg-primary-950/30 rounded-lg p-3 -mx-3 transition-colors'
                      : ''
                  }
                >
                  <h3 className="text-[18px] font-extrabold leading-snug">
                    I’m a Licensed Contractor
                  </h3>
                  <p className="text-[#425772] dark:text-gray-300 text-[15px] mt-1.5 mb-2 leading-relaxed">
                    Run a licensed contracting or trade business (general contractor, electrical, plumbing, HVAC, roofing, pool). Work directly with property owners within your verified license scope, hire Subcontractors and Crew Members, and post subcontracting opportunities.
                  </p>
                  <p className="text-[13px] md:text-[14px] text-[#586b82] dark:text-gray-400">
                    Founding <b className="text-[#006fa9] dark:text-primary-400">${contractorPricing.foundingMonthly}/month</b> • Standard ${contractorPricing.standardMonthly}/month · ID optional · Work photos required
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-3 text-[13px] font-bold">
                    <Link href="/pricing#home-pro" className="text-[#006da8] dark:text-primary-400 hover:underline">
                      View Membership Options
                    </Link>
                    <Link href={APP_GATEWAY_URL} target="_blank" className="text-[#10243c] dark:text-white hover:underline inline-flex items-center gap-1">
                      Join as a Contractor <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Option 2: Subcontractor */}
                <div
                  id="subcontractor"
                  className={`border-t border-[#dae4ed] dark:border-gray-800 mt-4 pt-4 scroll-mt-28 ${
                    activeHash === '#subcontractor'
                      ? 'bg-[#f0f8fe] dark:bg-primary-950/30 rounded-lg p-3 -mx-3 border-t-transparent transition-colors'
                      : ''
                  }`}
                >
                  <h3 className="text-[18px] font-extrabold leading-snug">
                    I Run My Own Trade Business
                  </h3>
                  <p className="text-[#425772] dark:text-gray-300 text-[15px] mt-1.5 mb-2 leading-relaxed">
                    Specialized trade business (eligible flooring, painting, landscaping, cleaning). Find subcontracting opportunities, receive contractor invitations, hire Crew Members, and optionally post opportunities requiring no license.
                  </p>
                  <p className="text-[13px] md:text-[14px] text-[#586b82] dark:text-gray-400">
                    Proposed founding <b className="text-[#006fa9] dark:text-primary-400">${subcontractorPricing.foundingMonthly}/month</b> • Proposed standard ${subcontractorPricing.standardMonthly}/month · ID optional · Work photos required
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-3 text-[13px] font-bold">
                    <Link href="/pricing#subcontractor" className="text-[#006da8] dark:text-primary-400 hover:underline">
                      View Membership Options
                    </Link>
                    <Link href={APP_GATEWAY_URL} target="_blank" className="text-[#10243c] dark:text-white hover:underline inline-flex items-center gap-1">
                      Join as a Trade Business <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveVideo(ROLE_VIDEOS.contractor)}
                  className="inline-block text-[15px] font-bold text-[#006da8] dark:text-primary-400 mt-5 hover:underline"
                >
                  Watch: How Home Pros Use A-List →
                </button>
              </div>
            </article>
          )}

          {/* CREW MEMBER */}
          {activeTab === 'crew' && (
            <article
              id="crew"
              className="grid grid-cols-1 md:grid-cols-[41%_1fr] overflow-hidden rounded-[24px] bg-white dark:bg-gray-900 border border-[#dee7ee] dark:border-gray-800 shadow-[0_10px_36px_rgba(18,48,82,0.05)] scroll-mt-28"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(ROLE_VIDEOS.crew)}
                aria-label="Watch video: How to Create Your A-List Profile"
                className="relative min-h-[210px] md:min-h-[395px] flex items-end p-5 md:p-7 bg-[#163449] text-left group cursor-pointer"
              >
                <Image
                  src="/crew_member_card.png"
                  alt="Crew Member working on site"
                  fill
                  className="object-cover object-[50%_35%]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#051c33]/95 via-[#051c33]/25 to-transparent" />
                <span className="relative z-10 flex items-center gap-3.5 text-white font-bold leading-snug text-sm md:text-base">
                  <span className="w-[44px] h-[44px] md:w-[51px] md:h-[51px] rounded-full bg-[#e9b535] group-hover:bg-[#ffcf52] flex items-center justify-center shrink-0 transition-colors">
                    <Play className="w-5 h-5 fill-[#122840] text-[#122840] ml-0.5" />
                  </span>
                  <span>
                    <small className="block text-[11px] tracking-[1.55px] font-extrabold uppercase text-[#f9d87d] mb-1">
                      Watch Video
                    </small>
                    How to Create Your A-List Profile
                  </span>
                </span>
              </button>

              <div className="p-6 md:p-9 lg:px-10 self-center">
                <span className="flex items-center gap-2.5 text-[11px] tracking-[1.55px] font-extrabold uppercase text-[#006da8] dark:text-primary-400">
                  <span className="w-6 h-[3px] bg-[#e9b535] inline-block" />
                  Crew Member
                </span>
                <h2 className="text-[26px] md:text-[32px] tracking-[-0.04em] leading-[1.15] font-black mt-2 mb-3">
                  I’m an Individual Looking for Work
                </h2>
                <p className="text-[#425772] dark:text-gray-300 text-[15px] mb-3 leading-relaxed">
                  Choose Crew Member if you work as an individual, skilled laborer or helper. Join a professional team without operating a business. Set your rate, availability and service area. Direct property owner work must require no license.
                </p>
                <p className="text-[14px] text-[#586b82] dark:text-gray-400 mb-4">
                  Founding <b className="text-[#006fa9] dark:text-primary-400">${crewPricing.foundingMonthly}/month</b> • Standard ${crewPricing.standardMonthly}/month · ID verification required · Work photos optional
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/pricing#crew"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[#0079b8] text-[#006da8] dark:text-primary-400 text-sm font-bold hover:bg-[#f0f8fe] dark:hover:bg-primary-950/40 transition-colors"
                  >
                    View Membership Options
                  </Link>
                  <Link
                    href={APP_GATEWAY_URL}
                    target="_blank"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0079b8] text-white text-sm font-bold hover:bg-[#005d94] transition-colors"
                  >
                    Join as a Crew Member
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(ROLE_VIDEOS.crew)}
                  className="inline-block text-[15px] font-bold text-[#006da8] dark:text-primary-400 mt-5 hover:underline"
                >
                  Watch: How to Create Your A-List Profile →
                </button>
              </div>
            </article>
          )}

          {/* HIRING */}
          {activeTab === 'hiring' && (
            <article
              id="hiring"
              className="grid grid-cols-1 md:grid-cols-[41%_1fr] overflow-hidden rounded-[24px] bg-white dark:bg-gray-900 border border-[#dee7ee] dark:border-gray-800 shadow-[0_10px_36px_rgba(18,48,82,0.05)] scroll-mt-28"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(ROLE_VIDEOS.homeowner)}
                aria-label="Watch video: How to Post Your Project"
                className="relative min-h-[210px] md:min-h-[395px] flex items-end p-5 md:p-7 bg-[#163449] text-left group cursor-pointer"
              >
                <Image
                  src="/property_owner_card.png"
                  alt="Property Owner reviewing a project"
                  fill
                  className="object-cover object-[50%_35%]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#051c33]/95 via-[#051c33]/25 to-transparent" />
                <span className="relative z-10 flex items-center gap-3.5 text-white font-bold leading-snug text-sm md:text-base">
                  <span className="w-[44px] h-[44px] md:w-[51px] md:h-[51px] rounded-full bg-[#e9b535] group-hover:bg-[#ffcf52] flex items-center justify-center shrink-0 transition-colors">
                    <Play className="w-5 h-5 fill-[#122840] text-[#122840] ml-0.5" />
                  </span>
                  <span>
                    <small className="block text-[11px] tracking-[1.55px] font-extrabold uppercase text-[#f9d87d] mb-1">
                      Watch Video
                    </small>
                    How to Post Your Project
                  </span>
                </span>
              </button>

              <div className="p-6 md:p-9 lg:px-10 self-center">
                <span className="flex items-center gap-2.5 text-[11px] tracking-[1.55px] font-extrabold uppercase text-[#006da8] dark:text-primary-400">
                  <span className="w-6 h-[3px] bg-[#e9b535] inline-block" />
                  I’m Hiring
                </span>
                <h2 className="text-[26px] md:text-[32px] tracking-[-0.04em] leading-[1.15] font-black mt-2 mb-4">
                  Start a project or hire for a property
                </h2>

                <div
                  id="homeowner"
                  className={`scroll-mt-28 ${
                    activeHash === '#homeowner' || activeHash === '#hiring'
                      ? 'bg-[#f0f8fe] dark:bg-primary-950/30 rounded-lg p-3 -mx-3'
                      : ''
                  }`}
                >
                  <h3 className="text-[18px] font-extrabold leading-snug">
                    Property Owner
                  </h3>
                  <p className="text-[#425772] dark:text-gray-300 text-[15px] mt-1 mb-2 leading-relaxed">
                    Residential and commercial owners can post projects, upload photos and videos, compare credentials, receive estimates, and request a Specialist.
                  </p>
                  <div className="flex flex-wrap gap-3 text-[13px] font-bold">
                    <Link href="/start-your-project" className="text-[#006da8] dark:text-primary-400 hover:underline">
                      Post Your Project
                    </Link>
                    <Link href={APP_GATEWAY_URL} target="_blank" className="text-[#10243c] dark:text-white hover:underline inline-flex items-center gap-1">
                      Enter the App <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div
                  id="industry-partner"
                  className={`border-t border-[#dae4ed] dark:border-gray-800 mt-4 pt-4 scroll-mt-28 ${
                    activeHash === '#industry-partner'
                      ? 'bg-[#f0f8fe] dark:bg-primary-950/30 rounded-lg p-3 -mx-3 border-t-transparent'
                      : ''
                  }`}
                >
                  <h3 className="text-[18px] font-extrabold leading-snug">
                    Industry Partner
                  </h3>
                  <p className="text-[#425772] dark:text-gray-300 text-[15px] mt-1 mb-2 leading-relaxed">
                    Real estate agents, property managers, investors, brokers, adjusters, developers, commercial property representatives and HOA/condo managers coordinating authorized projects.
                  </p>
                  <div className="flex flex-wrap gap-3 text-[13px] font-bold">
                    <Link href={APP_GATEWAY_URL} target="_blank" className="text-[#006da8] dark:text-primary-400 hover:underline inline-flex items-center gap-1">
                      Join as an Industry Partner <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(ROLE_VIDEOS.industryPartner)}
                      className="text-[#10243c] dark:text-white hover:underline"
                    >
                      Watch Video
                    </button>
                  </div>
                </div>

                <div
                  id="specialist"
                  className={`border-t border-[#dae4ed] dark:border-gray-800 mt-4 pt-4 scroll-mt-28 ${
                    activeHash === '#specialist'
                      ? 'bg-[#f0f8fe] dark:bg-primary-950/30 rounded-lg p-3 -mx-3 border-t-transparent'
                      : ''
                  }`}
                >
                  <h3 className="text-[18px] font-extrabold leading-snug">
                    Specialist
                  </h3>
                  <p className="text-[#425772] dark:text-gray-300 text-[15px] mt-1 mb-2 leading-relaxed">
                    Authorized representative of A-List Home Pros or another company helping owners, businesses and teams with consultations, assessments, planning and coordination.
                  </p>
                  <div className="flex flex-wrap gap-3 text-[13px] font-bold">
                    <Link href="/contact" className="text-[#006da8] dark:text-primary-400 hover:underline">
                      Request a Specialist / Contact Us
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(ROLE_VIDEOS.specialist)}
                      className="text-[#10243c] dark:text-white hover:underline"
                    >
                      Watch Video
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* Short Kitchen Remodel Comparison */}
        <p className="mt-4 text-center text-[13px] md:text-[14px] text-[#50637b] dark:text-gray-400">
          On one kitchen remodel, the Home Pro leads the job, a Home Pro Subcontractor handles the tile installation, and a Crew Member works on the tile team.
        </p>

        {/* Still deciding? Accordion */}
        <div className="mt-8">
          <h2 className="text-[23px] font-black tracking-tight mb-3">Still deciding?</h2>
          <div>
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="border-t border-[#d5e1eb] dark:border-gray-800 py-3.5"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="w-full flex items-center justify-between gap-4 text-left font-bold text-[15px] md:text-[16px] text-[#10243c] dark:text-white focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#bc8100]"
                  >
                    <span>{item.q}</span>
                    <span className="text-[#0079b8] dark:text-primary-400 text-[22px] leading-none shrink-0 font-normal">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-[#425772] dark:text-gray-300 text-[15px] max-w-[770px] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
            <div className="border-t border-[#d5e1eb] dark:border-gray-800 pt-3.5 flex flex-wrap justify-between gap-3 text-[13px] text-[#50637b] dark:text-gray-400">
              <span>Explore every video tutorial in the Inside A-List library.</span>
              <Link href="/inside-a-list#videos" className="text-[#006da8] dark:text-primary-400 font-bold hover:underline">
                Go Inside A-List →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl bg-gray-950 rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <h3 className="text-white font-black text-base sm:text-lg">
                  {activeVideo.title}
                </h3>
                {activeVideo.subtitle && (
                  <p className="text-xs text-white/60 mt-0.5">{activeVideo.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
                title={activeVideo.title}
                className="w-full h-full"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
