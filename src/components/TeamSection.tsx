import React from 'react';
import { LanyardTeam, type LanyardMember } from '@/components/ui/lanyard-team';
import { CurvedUnderline } from '@/components/ui/curved-underline';

// Team members: Utsav, Sakshi, and Riya requested by user; Aarav and Meera are editable placeholder slots.
const TEAM_MEMBERS: LanyardMember[] = [
  {
    id: 'utsav',
    name: 'Utsav',
    role: 'Strategy & Growth Lead',
    accent: '#2027F2',
    location: 'Brand · Positioning',
    badgeNumber: '001',
    bio: 'Leads discovery, campaign direction, and growth strategy so every creative asset maps straight to measurable business outcomes.',
    skills: ['Brand Strategy', 'Growth', 'Client Lead'],
    links: [{ label: 'WhatsApp', href: 'https://wa.me/919899298398' }],
  },
  {
    id: 'sakshi',
    name: 'Sakshi',
    role: 'Social & Content Lead',
    accent: '#3458D4',
    location: 'Social · Storytelling',
    badgeNumber: '002',
    bio: 'Shapes consistent social calendars, audience-first storytelling, and sharp content angles built to keep brands impossible to scroll past.',
    skills: ['Social Media', 'Content', 'Copywriting'],
    links: [{ label: 'WhatsApp', href: 'https://wa.me/919899298398' }],
  },
  {
    id: 'riya',
    name: 'Riya',
    role: 'UGC & Video Lead',
    accent: '#FF6338',
    location: 'Reels · Creative Ads',
    badgeNumber: '003',
    bio: 'Directs short-form video hooks, UGC creative scripts, and visual edits designed for modern social feeds and paid ad retention.',
    skills: ['UGC Ads', 'Reels', 'Creative Direction'],
    links: [{ label: 'WhatsApp', href: 'https://wa.me/919899298398' }],
  },
  {
    id: 'aarav',
    name: 'Aarav',
    role: 'Performance Marketing',
    accent: '#1B2D9E',
    location: 'Paid Media · Testing',
    badgeNumber: '004',
    bio: 'Manages audience testing, creative iteration loops, and disciplined campaign tracking to turn attention into qualified inquiries.',
    skills: ['Paid Social', 'Analytics', 'Optimization'],
    links: [{ label: 'WhatsApp', href: 'https://wa.me/919899298398' }],
  },
  {
    id: 'meera',
    name: 'Meera',
    role: 'Web & UI Design',
    accent: '#3E63DD',
    location: 'Design · Frontend',
    badgeNumber: '005',
    bio: 'Crafts fast, responsive, conversion-focused websites and cohesive visual identities that earn instant credibility on every device.',
    skills: ['Web Design', 'UI Systems', 'Frontend'],
    links: [{ label: 'WhatsApp', href: 'https://wa.me/919899298398' }],
  },
];

export const TeamSection: React.FC = () => {
  return (
    <LanyardTeam
      id="team"
      eyebrow="Our Team"
      event="ADVYBE"
      title={
        <>
          Meet the{' '}
          <span className="relative inline-block font-editorial-italic font-normal text-[#E6EEFF]">
            AdVybe crew.
            <CurvedUnderline inView delay={0.2} />
          </span>
        </>
      }
      description="Drag any lanyard to swing it or tap a badge to flip for skills and bio."
      members={TEAM_MEMBERS}
      labels={{
        flip: 'Flip badge',
        flipBack: 'Show front',
        about: 'About',
        access: 'AdVybe Crew',
      }}
      className="hairline-t bg-[#070B2A]/82 pb-16 sm:pb-24"
    />
  );
};
