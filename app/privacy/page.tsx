import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy | Elite Home AV',
  description: 'Learn how Elite Home AV uses contact form information and site analytics, and how to request access to or deletion of your contact information.',
  path: '/privacy',
});
export default function PrivacyPage() { return <main className="min-h-screen bg-[#071525] text-[#D1D5DB] pt-32 pb-24 px-6"><article className="max-w-3xl mx-auto"><h1 className="font-bebas text-5xl text-white">Privacy Policy</h1><p className="mt-6">Last updated: September 12, 2026</p><p className="mt-5">When you contact Elite Home AV, we collect the information you provide, such as your name, phone number, email address, service interest, and project message. We use it to respond to your request and communicate about your project.</p><p className="mt-5">Contact-form submissions are processed through Formspree. We use Vercel Analytics to understand aggregate page usage and whether an inquiry was submitted successfully. Analytics events include the selected inquiry type and service category, but not your name, phone number, email address, or message.</p><p className="mt-5">We do not sell personal information. To request access to or deletion of your contact information, email john@elitehomeav.com.</p></article></main> }
