import Workflow from '@/components/Workflow';
import { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `Workflow — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
};

export default function WorkflowPage() {
  return <Workflow />;
}