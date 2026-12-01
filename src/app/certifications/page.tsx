import Certifications from '@/components/Certifications';
import { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `Certifications — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
};

export default function CertificationsPage() {
  return <Certifications />;
}