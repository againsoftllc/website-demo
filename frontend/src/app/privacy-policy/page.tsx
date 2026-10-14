import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/schema";
import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = seo({
  alternates: { canonical: "/privacy-policy" },
  // the previous shop's title and description, word for word (no ranking change at launch)
  title: { absolute: "Ultratech Privacy Policy | Your Data, Our Responsibility" },
  description: "Read Ultratech’s Privacy Policy to learn how we protect your personal data. Safe, secure, and transparent shopping—your trust matters!",
});

const SECTIONS: [string, string, ReactNode][] = [
  ["who", "Who we are", <>
    <p>Our website address is: <Link href="/">{SITE_URL}</Link>.</p>
  </>],
  ["comments", "Comments", <>
    <p>When visitors leave comments on the site we collect the data shown in the comments form, and also the visitor&apos;s IP address and browser user agent string to help spam detection.</p>
    <p>An anonymized string created from your email address (also called a hash) may be provided to the Gravatar service to see if you are using it. The Gravatar service privacy policy is available here: <a href="https://automattic.com/privacy/" target="_blank" rel="noopener">https://automattic.com/privacy/</a>. After approval of your comment, your profile picture is visible to the public in the context of your comment.</p>
  </>],
  ["media", "Media", <>
    <p>If you upload images to the website, you should avoid uploading images with embedded location data (EXIF GPS) included. Visitors to the website can download and extract any location data from images on the website.</p>
  </>],
  ["cookies", "Cookies", <>
    <p>If you leave a comment on our site you may opt-in to saving your name, email address and website in cookies. These are for your convenience so that you do not have to fill in your details again when you leave another comment. These cookies will last for one year.</p>
    <p>If you visit our login page, we will set a temporary cookie to determine if your browser accepts cookies. This cookie contains no personal data and is discarded when you close your browser.</p>
    <p>When you log in, we will also set up several cookies to save your login information and your screen display choices. Login cookies last for two days, and screen options cookies last for a year. If you select &ldquo;Remember Me&rdquo;, your login will persist for two weeks. If you log out of your account, the login cookies will be removed.</p>
    <p>If you edit or publish an article, an additional cookie will be saved in your browser. This cookie includes no personal data and simply indicates the post ID of the article you just edited. It expires after 1 day.</p>
  </>],
  ["embedded", "Embedded content from other websites", <>
    <p>Articles on this site may include embedded content (e.g. videos, images, articles, etc.). Embedded content from other websites behaves in the exact same way as if the visitor has visited the other website.</p>
    <p>These websites may collect data about you, use cookies, embed additional third-party tracking, and monitor your interaction with that embedded content, including tracking your interaction with the embedded content if you have an account and are logged in to that website.</p>
  </>],
  ["sharing", "Who we share your data with", <>
    <p>If you request a password reset, your IP address will be included in the reset email.</p>
  </>],
  ["retention", "How long we retain your data", <>
    <p>If you leave a comment, the comment and its metadata are retained indefinitely. This is so we can recognize and approve any follow-up comments automatically instead of holding them in a moderation queue.</p>
    <p>For users that register on our website (if any), we also store the personal information they provide in their user profile. All users can see, edit, or delete their personal information at any time (except they cannot change their username). Website administrators can also see and edit that information.</p>
  </>],
  ["rights", "What rights you have over your data", <>
    <p>If you have an account on this site, or have left comments, you can request to receive an exported file of the personal data we hold about you, including any data you have provided to us. You can also request that we erase any personal data we hold about you. This does not include any data we are obliged to keep for administrative, legal, or security purposes.</p>
  </>],
  ["transfers", "Where we send your data", <>
    <p>Visitor comments may be checked through an automated spam detection service.</p>
  </>],
];

export default function PrivacyPage() {
  return (
    <div className="wrap info-page">
      <JsonLd data={pageLd("/privacy-policy", "Privacy Policy", metadata.description ?? undefined)} />
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>Privacy Policy</b></nav>
      <header className="tc-head">
        <span className="eyebrow">Legal</span>
        <h1>Privacy Policy</h1>
        <p>How Ultra Technology collects, uses and protects your personal data when you use our website.</p>
      </header>

      <div className="tc-grid">
        <nav className="tc-toc" aria-label="On this page">
          <span className="side-h">On this page</span>
          <ol>{SECTIONS.map(([id, title], i) => <li key={id}><a href={`#${id}`}><em>{String(i + 1).padStart(2, "0")}</em>{title}</a></li>)}</ol>
          <div className="tc-help">
            <b>Your data, your call</b>
            <p>To export or erase your data, call <a href="tel:+8801898883491">01898-883491</a>.</p>
          </div>
        </nav>
        <article className="tc-body">
          {SECTIONS.map(([id, title, body], i) => (
            <section key={id} id={id}>
              <h2><em>{String(i + 1).padStart(2, "0")}</em>{title}</h2>
              {body}
            </section>
          ))}
          <p className="tc-foot">Also see: <Link href="/terms-conditions">Terms &amp; Conditions</Link> · <Link href="/about-ultra-technology">About Ultra Technology</Link></p>
        </article>
      </div>
    </div>
  );
}
