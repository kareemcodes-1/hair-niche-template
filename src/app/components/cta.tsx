'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitLines } from '../../../components/animations/SplitLines';

gsap.registerPlugin(ScrollTrigger);

// Edit per business. Only promise a discount if they will honor it.
const COPY = {
  heading: 'Be First To Know',
  description:
    'Subscribe to get email updates on new wig drops, restocks, and special offers, straight to your inbox.',
  button: 'Subscribe',
  success: "You're on the list! Watch your inbox for updates.",
  error: 'Something went wrong. Please try again.',
  privacy: 'No spam, ever. Unsubscribe anytime.',
};

const CTA = () => {
  const ctaImageRef = useRef<HTMLImageElement | null>(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [ctaImage, setCtaImage] = useState('');

  useEffect(() => {
    fetch('/api/site-settings')
      .then((r) => r.json())
      .then((data) => {
        if (data.ctaImageUrl) setCtaImage(data.ctaImageUrl);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!ctaImageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ctaImageRef.current,
        { scale: 1.2 },
        {
          scale: 1,
          duration: 1,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: ctaImageRef.current,
            start: '200px 80%',
            end: 'bottom 60%',
            toggleActions: 'play none reverse none',
          },
        }
      );
    });

    return () => ctx.revert();
  }, [ctaImage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      // Demo only. Connect your email tool here later (Mailchimp, Brevo, etc.)
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="relative flex w-full flex-col overflow-hidden md:flex-row lg:h-screen">
      <div className="h-[50vh] w-full overflow-hidden bg-neutral-200 md:h-auto md:w-1/2">
        {ctaImage && (
          <img
            src={ctaImage}
            alt="Join our newsletter"
            className="h-full w-full object-cover"
            ref={ctaImageRef}
          />
        )}
      </div>

      <div className="flex w-full flex-col justify-center bg-pink-500 px-6 py-12 text-white md:w-1/2 md:px-12 md:py-16 lg:px-16 lg:py-20">
        <SplitLines
          text={COPY.heading}
          tag="h2"
          className="mb-4 max-w-[480px] overflow-hidden text-[1.9rem] font-medium leading-[1.15] sm:text-[2.6rem] md:mb-5 lg:text-[3.5rem]"
          duration={1}
          stagger={0.08}
          ease="power3.out"
          yPercent={140}
          threshold={0.1}
          rootMargin="-100px"
        />

        <p className="mb-8 max-w-md text-[0.85rem] leading-relaxed text-white/80 sm:text-[0.95rem] md:mb-10">
          {COPY.description}
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-md">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              className="min-w-0 flex-1 rounded-full border border-white/30 bg-white/15 px-5 py-3.5 text-[16px] text-white outline-none transition placeholder:text-white/60 focus:border-white focus:bg-white/20 sm:text-sm"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="whitespace-nowrap rounded-full bg-black px-7 py-3.5 text-[0.825rem] font-medium uppercase tracking-[-0.01em] text-white transition hover:bg-black/90 disabled:opacity-70"
            >
              {status === 'loading' ? 'Sending...' : COPY.button}
            </button>
          </div>

          {status === 'success' && (
            <p className="mt-3 text-sm text-white/90">{COPY.success}</p>
          )}
          {status === 'error' && (
            <p className="mt-3 text-sm text-white/90">{COPY.error}</p>
          )}
        </form>

        <p className="mt-5 max-w-sm text-[0.7rem] text-white/60">
          {COPY.privacy}
        </p>
      </div>
    </section>
  );
};

export default CTA;