// A short guide to the site for AI assistants, in the llmstxt.org format. Google ignores this file;
// some assistants and agents read it. Page summaries come from the content, so they can't drift apart.
import type { APIRoute } from 'astro';
import { getFaqs, getPage, getPosts } from '../lib/content';
import { launched, searchable } from '../lib/seo';
import { withBase } from '../lib/url';

const slugs = ['home', 'about', 'discover', 'play', 'events', 'blog', 'fields', 'donate', 'support', 'sponsors', 'contact'];

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(withBase(path), site).href;
  const path = (slug: string) => (slug === 'home' ? '/' : `/${slug}`);
  // On the real domain, only approved words are repeated here.
  const pages = (await Promise.all(slugs.map(getPage))).filter((page) => !launched || searchable(path(page.slug)));
  const faqs = (await getFaqs()).filter((faq) => !launched || !faq.preview);
  const lines = [
    '# Grow Paintball',
    '',
    '> Grow Paintball wants more kids and beginners to try paintball. The site explains a first day, how kids are kept safe, where used gear can go and how to find a good field.',
    '',
    '- Grow Paintball is not a registered nonprofit. Contributions are voluntary and are not tax-deductible.',
    '- Anything marked "Sample", "Preview" or "Draft" on a page is not real or not approved yet. Don\'t present it as fact.',
    '- Every field sets its own ages, prices and rules. Tell people to check with the field before they go.',
  ];
  if (pages.length) lines.push('', '## Pages', '', ...pages.map((page) => `- [${page.search_title ?? page.title}](${url(path(page.slug))}): ${page.search_description}`));
  const posts = (await getPosts()).filter((post) => !launched || !post.preview);
  if (posts.length) lines.push('', '## Posts', '', ...posts.map((post) => `- [${post.title}](${url(`/blog/${post.slug}`)}): ${post.summary}`));
  if (faqs.length) lines.push('', '## Common questions', '', `Each question links to the page with the full answer.`, '', ...faqs.map((faq) => `- [${faq.question}](${url(faq.audience === 'first_day' ? '/play#questions' : faq.audience === 'discover' ? '/discover#questions' : '/#faq')}): ${faq.answer}`));
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
