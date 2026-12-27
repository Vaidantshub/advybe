import React from 'react';
import { LanyardTeam, type LanyardMember } from '@/components/ui/lanyard-team';
import { CurvedUnderline } from '@/components/ui/curved-underline';

// Clearly labeled studio role slots — swap names, photos, and bios with your real team details.
const TEAM_SLOTS: LanyardMember[] = [
  {
    id: 'strategy-lead',
    name: 'Strategy Lead',
    role: 'Brand & Growth Slot 01',
    accent: '#2027F2',
    location: 'Positioning · GTM',
    badgeNumber: '001',
    bio: 'Leads discovery, competitive positioning, and commercial campaign planning so every creative decision maps back to real business goals.',
    skills: ['Brand Strategy', 'Funnel Design', 'Growth Audit'],
    links: [{ label: 'WhatsApp', href: 'https://wa.me/919899298398' }],
  },
  {
    id: 'creative-lead',
    name: 'Creative Lead',
    role: 'UGC & Video Slot 02',
    accent: '#3458D4',
    location: 'Reels · Art Direction',
    badgeNumber: '002',
    bio: 'Directs short-form video production, scroll-stopping ad hooks, and cohesive visual systems crafted for modern social feeds.',
    skills: ['UGC Ads', 'Short-Form Video', 'Art Direction'],
    links: [{ label: 'WhatsApp', href: 'https://wa.me/919899298398' }],
  },
  {
    id: 'performance-lead',
    name: 'Performance Lead',
    role: 'Paid Media Slot 03',
    accent: '#1B2D9E',
    location: 'Meta · Acquisition',
    badgeNumber: '003',
    bio: 'Owns audience testing, creative iteration loops, and disciplined acquisition tracking to turn attention into qualified inquiries.',
    skills: ['Paid Social', 'Testing Loops', 'Reporting'],
    links: [{ label: 'WhatsApp', href: 'https://wa.me/919899298398' }],
  },
  {
    id: 'web-lead',
    name: 'Web & UI Lead',
    role: 'Engineering Slot 04',
    accent: '#FF6338',
    location: 'React · Conversion UX',
    badgeNumber: '004',
    bio: 'Builds fast, responsive, motion-crafted websites that look credible immediately and guide visitors smoothly toward an inquiry.',
    skills: ['UI Systems', 'Web Dev', 'Motion Craft'],
    links: [{ label: 'WhatsApp', href: 'https://wa.me/919899298398' }],
  },
];

export const TeamSection: React.FC = () => {
  return (
    <LanyardTeam
      id="team"
      eyebrow="Our Team"
      event="ADVYBE STUDIO"
      title={
        <>
          Core studio{' '}
          <span className="relative inline-block font-editorial-italic font-normal text-[#E6EEFF]">
            disciplines.
            <CurvedUnderline inView delay={0.2} />
          </span>
        </>
      }
      description="Drag any lanyard to swing it or click to flip the badge. Core seat preview — swap in your real team names and portraits anytime."
      members={TEAM_SLOTS}
      labels={{
        flip: 'Flip badge',
        flipBack: 'Show front',
        about: 'Focus Area',
        access: 'Studio Seat',
      }}
      className="hairline-t bg-[#070B2A]/82 md:bg-[#070B2A]/62 pb-16 sm:pb-24 md:backdrop-blur-xs"
    />
  );
};
