'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle,
  Film,
  Home,
  Briefcase,
  Users,
  MessageSquare,
  Search,
  Newspaper,
  BookOpen,
  HelpCircle,
  PlayCircle,
  Smartphone,
  Clock,
  X,
} from 'lucide-react';
import { APP_GATEWAY_URL } from '@/config/site';
import {
  ROLE_LEARNING_CARDS,
  VIDEO_CATEGORIES,
  getFeaturedVideo,
  getPublishedVideos,
  type InsideAListVideo,
  type VideoCategory,
  type VideoRole,
} from '@/data/insideAListVideos';

const ROLE_ICONS: Record<VideoRole, typeof Home> = {
  'Property Owner': Home,
  'Home Pro': Briefcase,
  'Crew Member': Users,
  Specialist: MessageSquare,
};

export default function GuestInsideAListPage() {
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory>('All Videos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<InsideAListVideo | null>(null);

  const publishedVideos = useMemo(() => getPublishedVideos(), []);
  const featuredVideo = useMemo(() => getFeaturedVideo(), []);

  const availableCategories = useMemo(() => {
    return VIDEO_CATEGORIES.filter(
      (cat) =>
        cat === 'All Videos' ||
        publishedVideos.some((video) => video.categories.includes(cat))
    );
  }, [publishedVideos]);

  const availableRoleCards = useMemo(() => {
    return ROLE_LEARNING_CARDS.filter((card) =>
      publishedVideos.some((video) => video.categories.includes(card.filterCategory))
    );
  }, [publishedVideos]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedVideos.filter((video) => {
      const matchesCategory =
        selectedCategory === 'All Videos' || video.categories.includes(selectedCategory);
      const matchesQuery =
        !q ||
        video.title.toLowerCase().includes(q) ||
        video.description.toLowerCase().includes(q) ||
        video.roles.some((r) => r.toLowerCase().includes(q)) ||
        video.categories.some((c) => c.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [publishedVideos, selectedCategory, searchQuery]);

  const handleSelectRoleCategory = (category: Exclude<VideoCategory, 'All Videos'>) => {
    setSelectedCategory(category);
    setSearchQuery('');
    document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#fcfdff] dark:bg-gray-950 min-h-screen text-gray-950 dark:text-white selection:bg-primary-100 selection:text-primary-900">
      {/* 1. Hero */}
      <section className="bg-gray-950 text-white py-28 md:py-36 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-600 rounded-full blur-[200px] opacity-15 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 text-center pt-6">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600/15 text-primary-400 border border-primary-500/25 rounded-full text-xs font-black tracking-[0.25em] uppercase mb-8">
            <Film className="w-4 h-4 text-[#B8960C]" />
            INSIDE A-LIST
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-8 tracking-tighter leading-[0.95]">
            Discover how the <span className="text-primary-400">A-List ecosystem</span> works.
          </h1>
          <p className="text-lg md:text-2xl text-white/70 max-w-3xl mx-auto font-medium leading-relaxed mb-12">
            Explore the people, projects, tools and opportunities that connect property owners, Home Pros, crew members and Specialists. Watch our videos, learn how to use the platform, and find your place inside A-List.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleScrollTo('featured-video')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-primary-600 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary-500 transition-all shadow-xl shadow-primary-600/25"
            >
              Watch the Introduction
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScrollTo('videos')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white hover:text-gray-950 transition-all"
            >
              Explore Videos
            </button>
          </div>
        </div>
      </section>

      {/* 2. Featured Video */}
      <section id="featured-video" className="py-24 px-4 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 scroll-mt-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block text-[11px] font-black uppercase tracking-[0.25em] text-[#B8960C]">
              Featured Video
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight text-gray-950 dark:text-white">
              Welcome to A-List Home Pros
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
              See how A-List Home Pros connects the people who need work done with the independent professionals and teams who can help bring projects to life.
            </p>
            {featuredVideo && featuredVideo.videoUrl ? (
              <button
                type="button"
                onClick={() => setActiveVideo(featuredVideo)}
                className="inline-flex items-center gap-3 bg-gray-950 dark:bg-white text-white dark:text-gray-950 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary-600 dark:hover:bg-primary-400 transition-all"
              >
                <PlayCircle className="w-5 h-5" />
                Watch Now {featuredVideo.duration ? `(${featuredVideo.duration})` : ''}
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-black uppercase tracking-widest">
                <Clock className="w-4 h-4 text-[#B8960C]" />
                Official introduction video coming soon
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-gray-950 border border-gray-200 dark:border-gray-700 shadow-2xl flex items-center justify-center">
              {featuredVideo && featuredVideo.videoUrl ? (
                <button
                  type="button"
                  onClick={() => setActiveVideo(featuredVideo)}
                  aria-label={`Play ${featuredVideo.title}`}
                  className="group relative w-full h-full text-left"
                >
                  <Image
                    src={featuredVideo.thumbnailUrl}
                    alt={featuredVideo.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-60 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white/90 text-gray-950 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
                      <PlayCircle className="w-10 h-10" />
                    </div>
                  </div>
                </button>
              ) : (
                <div className="px-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mx-auto">
                    <Film className="w-8 h-8 text-[#B8960C]" />
                  </div>
                  <p className="text-white text-xl font-black tracking-tight">
                    Welcome to A-List Home Pros
                  </p>
                  <p className="text-white/60 text-sm font-medium max-w-md mx-auto">
                    Our official introductory video is in production and will be published here once approved.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Video Library (#videos) */}
      <section id="videos" className="py-24 px-4 bg-[#fcfdff] dark:bg-gray-950 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-gray-950 dark:text-white">
              Go Inside A-List
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
              Explore the people, projects, technology and opportunities shaping the A-List Home Pros ecosystem. From step-by-step platform tutorials to professional insights, discover everything you need to find your place, build meaningful connections and navigate the world of home improvement.
            </p>
          </div>

          {/* Search & Category Filters */}
          <div className="space-y-6 mb-14">
            <div className="max-w-xl mx-auto relative">
              <label htmlFor="inside-alist-video-search" className="sr-only">
                Search videos
              </label>
              <Search className="w-5 h-5 text-gray-400 absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="inside-alist-video-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search videos..."
                className="w-full pl-14 pr-5 py-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-950 dark:text-white placeholder:text-gray-400 font-medium focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {availableCategories.length > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="Video categories">
                {availableCategories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all border ${
                        isActive
                          ? 'bg-gray-950 dark:bg-primary-600 text-white border-gray-950 dark:border-primary-600 shadow-md'
                          : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Video Grid or Honest Empty State */}
          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVideos.map((video) => (
                <article
                  key={video.slug}
                  id={`video-${video.slug}`}
                  className="bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Play ${video.title}`}
                    className="relative aspect-video bg-gray-950 group overflow-hidden text-left"
                  >
                    <Image
                      src={video.thumbnailUrl}
                      alt={video.title}
                      fill
                      className="object-cover opacity-85 group-hover:opacity-65 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white/90 text-gray-950 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <PlayCircle className="w-7 h-7" />
                      </div>
                    </div>
                    {video.duration && (
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 text-white text-[11px] font-black">
                        {video.duration}
                      </span>
                    )}
                  </button>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {video.categories.map((cat) => (
                        <span
                          key={cat}
                          className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-black tracking-tight text-gray-950 dark:text-white mb-2">
                      {video.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 font-medium leading-relaxed flex-1">
                      {video.description}
                    </p>
                    {video.ctaLabel && video.ctaHref && (
                      <Link
                        href={video.ctaHref}
                        className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        {video.ctaLabel}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto text-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-[2.5rem] px-8 py-16">
              <div className="w-16 h-16 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-6">
                <Film className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-2xl font-black tracking-tight text-gray-950 dark:text-white mb-3">
                New videos coming soon
              </h3>
              <p className="text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                {searchQuery.trim()
                  ? `No published videos match "${searchQuery.trim()}" in ${selectedCategory}.`
                  : `We are preparing approved walkthroughs and introductions for ${selectedCategory === 'All Videos' ? 'the A-List Video Library' : selectedCategory}. Check back soon.`}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4. Learn by Role (only shown when at least one role has published videos) */}
      {availableRoleCards.length > 0 && (
        <section className="py-24 px-4 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="inline-block text-[11px] font-black uppercase tracking-[0.25em] text-[#B8960C]">
                Role Playlists
              </span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-gray-950 dark:text-white">
                Learn by Role
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {availableRoleCards.map((card) => {
                const Icon = ROLE_ICONS[card.role];
                return (
                  <div
                    key={card.role}
                    className="bg-[#fcfdff] dark:bg-gray-950 rounded-[2rem] p-8 border border-gray-200 dark:border-gray-800 flex flex-col gap-6 hover:border-primary-500 transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="space-y-3 flex-1">
                      <h3 className="text-2xl font-black tracking-tight text-gray-950 dark:text-white">
                        {card.role}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectRoleCategory(card.filterCategory)}
                      className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-primary-600 dark:text-primary-400 hover:underline text-left"
                    >
                      {card.ctaLabel}
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. Concise Verified Ecosystem Overview */}
      <section className="py-24 px-4 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600 rounded-full blur-[200px] opacity-10 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl mb-14 space-y-4">
            <span className="inline-block text-[11px] font-black uppercase tracking-[0.25em] text-primary-400">
              Platform Overview
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight">
              Built to connect projects, people and communication.
            </h2>
            <p className="text-lg text-white/65 font-medium leading-relaxed">
              A concise look at the core platform tools inside A-List Home Pros.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Milestone Tracking',
                desc: 'Track project progress and milestones in the app.',
              },
              {
                title: 'Messaging System',
                desc: 'Direct messaging between roles',
              },
              {
                title: 'Project Opportunities',
                desc: 'Project opportunities matched to your trade.',
              },
              {
                title: 'Crew Coordination',
                desc: 'Connect Home Pros and skilled crew members inside the ecosystem.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-[2rem] bg-white/5 border border-white/10 space-y-4"
              >
                <CheckCircle className="w-6 h-6 text-primary-400" />
                <h3 className="text-xl font-black tracking-tight text-white">{item.title}</h3>
                <p className="text-sm text-white/65 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Latest from A-List (Complementary Resources) */}
      <section className="py-24 px-4 bg-[#fcfdff] dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-gray-950 dark:text-white">
              Latest from A-List
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">
              Explore announcements, guides and support resources alongside the video library.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Newspaper,
                title: 'Press & News',
                desc: 'Official updates and announcements from A-List Home Pros.',
                href: '/press',
                cta: 'Visit Press & News',
              },
              {
                icon: BookOpen,
                title: 'Articles',
                desc: 'Written guides and practical insights for property owners and professionals.',
                href: '/articles',
                cta: 'Browse Articles',
              },
              {
                icon: HelpCircle,
                title: 'Help Center',
                desc: 'Answers to common questions about getting started and using A-List.',
                href: '/help',
                cta: 'Open Help Center',
              },
            ].map((resource) => (
              <Link
                key={resource.title}
                href={resource.href}
                className="group p-8 rounded-[2rem] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-primary-500 transition-all flex flex-col gap-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
                  <resource.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-xl font-black text-gray-950 dark:text-white">{resource.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                    {resource.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-primary-600 dark:text-primary-400 group-hover:underline">
                  {resource.cta}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="py-24 px-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-gray-950 dark:text-white leading-tight">
            Ready to Find Your Place in A-List?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 font-medium max-w-2xl mx-auto leading-relaxed">
            Whether you&apos;re planning a project, growing your business, looking for work opportunities or helping connect the right people, explore the role that fits you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href={APP_GATEWAY_URL}
              target="_blank"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gray-950 dark:bg-white text-white dark:text-gray-950 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary-600 dark:hover:bg-primary-400 transition-all shadow-xl"
            >
              <Smartphone className="w-5 h-5" />
              Enter the App
            </Link>
            <Link
              href="/start-your-project"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-primary-600 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary-500 transition-all shadow-xl shadow-primary-600/20"
            >
              Post Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Video Player Modal (only opens for real published videos) */}
      {activeVideo && activeVideo.videoUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="active-video-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-gray-950 text-white rounded-[2rem] border border-white/10 max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h3 id="active-video-title" className="text-lg font-black tracking-tight truncate pr-4">
                {activeVideo.title}
              </h3>
              <button
                type="button"
                aria-label="Close video player"
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-xl hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              {activeVideo.provider === 'direct' ? (
                <video
                  src={activeVideo.videoUrl}
                  controls
                  playsInline
                  className="w-full h-full"
                >
                  {activeVideo.captionUrl && (
                    <track kind="captions" src={activeVideo.captionUrl} srcLang="en" label="English" default />
                  )}
                </video>
              ) : (
                <iframe
                  src={activeVideo.videoUrl}
                  title={activeVideo.title}
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
            {activeVideo.transcript && (
              <div className="p-6 max-h-48 overflow-y-auto border-t border-white/10 text-sm text-white/75 leading-relaxed">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary-400 mb-2">
                  Transcript
                </p>
                {activeVideo.transcript}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
