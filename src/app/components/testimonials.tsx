
'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import Draggable from 'gsap/src/Draggable';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from '../../../components/animations/SplitText';

gsap.registerPlugin(ScrollTrigger, Draggable);

const testimonials = [
  {
    name: 'Olamide',
    location: 'Abuja',
    quote:
      "Got my hair and I love it so much, it's my 4th order with your brand and no disappointment at all 🤗 Thank you for the gifts.",
  },
  {
    name: 'Precious',
    location: 'Enugu',
    quote:
      "I have gotten my hair, it's sooooo pretty🥹 My second purchase from this brand and I want to say thank you for always delivering good💕 and thank you for the gift.",
  },
  {
    name: 'Iyanuoluwa',
    location: 'Lagos',
    quote:
      'Amazing Hair, Amazing Packaging, Amazing Delivery, Amazing Customer Service! Now, you have my full attention 😍 👏🏾👏🏾',
  },
  {
    name: 'Zainab',
    location: 'United Kingdom',
    quote:
      "I got this hair on your website a while back, and I just want to say it's so good, I got a lot of compliments, and the website? Stress-free, I'll definitely be back to order.",
  },
];

export default function TestimonialSection() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLUListElement>(null);
  const dragProxyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!galleryRef.current || !cardsRef.current || !dragProxyRef.current)
      return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLLIElement>(
        '.testimonial-card'
      );

      if (!cards.length) return;

      gsap.set(cards, {
        xPercent: 400,
        opacity: 0,
        scale: 0,
      });

      const spacing = 0.1;
      const snapTime = gsap.utils.snap(spacing);

      const animateFunc = (element: HTMLElement) => {
        const tl = gsap.timeline();

        tl.fromTo(
          element,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            zIndex: 100,
            duration: 0.5,
            yoyo: true,
            repeat: 1,
            ease: 'power1.in',
          }
        ).fromTo(
          element,
          { xPercent: 400 },
          {
            xPercent: -400,
            duration: 1,
            ease: 'none',
          },
          0
        );

        return tl;
      };

      const buildSeamlessLoop = (
        items: HTMLElement[],
        spacing: number,
        animateFunc: (el: HTMLElement) => gsap.core.Timeline
      ) => {
        const overlap = Math.ceil(1 / spacing);
        const startTime = items.length * spacing + 0.5;
        const loopTime = (items.length + overlap) * spacing + 1;

        const rawSequence = gsap.timeline({ paused: true });

        const seamlessLoop = gsap.timeline({
          paused: true,
          repeat: -1,
          onRepeat(this: gsap.core.Timeline) {
            if (this._time === this._dur) {
              this._tTime += this._dur - 0.01;
            }
          },
        });

        const total = items.length + overlap * 2;

        for (let i = 0; i < total; i++) {
          const index = i % items.length;
          rawSequence.add(animateFunc(items[index]), i * spacing);
        }

        rawSequence.time(startTime);

        seamlessLoop
          .to(rawSequence, {
            time: loopTime,
            duration: loopTime - startTime,
            ease: 'none',
          })
          .fromTo(
            rawSequence,
            { time: overlap * spacing + 1 },
            {
              time: startTime,
              duration: startTime - (overlap * spacing + 1),
              immediateRender: false,
              ease: 'none',
            }
          );

        return seamlessLoop;
      };

      const seamlessLoop = buildSeamlessLoop(
        cards,
        spacing,
        animateFunc
      );

      const playhead = { offset: 0 };
      const wrapTime = gsap.utils.wrap(0, seamlessLoop.duration());

      const scrub = gsap.to(playhead, {
        offset: 0,
        onUpdate() {
          seamlessLoop.time(wrapTime(playhead.offset));
        },
        duration: 0.5,
        ease: 'power3',
        paused: true,
      });

      const scrollToOffset = (offset: number) => {
        const snappedTime = snapTime(offset);
        scrub.vars.offset = snappedTime;
        scrub.invalidate().restart();
      };

      const nextBtn = galleryRef.current?.querySelector('.next');
      const prevBtn = galleryRef.current?.querySelector('.prev');

      const handleNext = () =>
        scrollToOffset((scrub.vars.offset as number) + spacing);

      const handlePrev = () =>
        scrollToOffset((scrub.vars.offset as number) - spacing);

      nextBtn?.addEventListener('click', handleNext);
      prevBtn?.addEventListener('click', handlePrev);

      const draggable = Draggable.create(dragProxyRef.current!, {
        type: 'x',
        trigger: cardsRef.current!,
        allowNativeTouchScrolling: true,
        onPress(this: any) {
          this.startOffset = scrub.vars.offset;
        },
        onDrag(this: any) {
          scrub.vars.offset =
            this.startOffset + (this.startX - this.x) * 0.001;

          scrub.invalidate().restart();
        },
        onDragEnd() {
          scrollToOffset(scrub.vars.offset as number);
        },
      });

      const autoPlay = gsap.delayedCall(4, function repeat() {
        scrollToOffset((scrub.vars.offset as number) + spacing);
        autoPlay.restart(true);
      });

      return () => {
        nextBtn?.removeEventListener('click', handleNext);
        prevBtn?.removeEventListener('click', handlePrev);
        draggable.forEach((instance) => instance.kill());
        scrub.kill();
        seamlessLoop.kill();
        autoPlay.kill();
      };
    }, galleryRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={galleryRef}
      className="relative w-full bg-[#fff7fa] overflow-hidden"
    >
      {/* Heading */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-20 pb-8 text-center">

        <SplitText
          text="What Our Customers Are Saying"
          tag="h2"
          className="text-[1.8rem] sm:text-[2.5rem] lg:text-[3.25rem] text-black text-center"
          duration={1}
          ease="power3.out"
          splitType="chars"
          threshold={0.1}
          rootMargin="-100px"
          stagger={0.025}
        />

      </div>

      {/* Testimonial Cards */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: 'clamp(24rem, 55vw, 30rem)' }}
      >
        <ul
          ref={cardsRef}
          className="absolute inset-0 flex items-center justify-center"
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <li
              key={i}
              className="testimonial-card absolute flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-white border border-pink-100 shadow-xl shadow-pink-100/40 p-6 sm:p-8 lg:p-10"
              style={{
                width: 'clamp(18rem, 78vw, 34rem)',
                minHeight: 'clamp(20rem, 42vw, 23rem)',
              }}
            >
              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span
                      key={j}
                      className="text-pink-500 text-lg sm:text-xl"
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[1rem] sm:text-[1.2rem] lg:text-[1.4rem] text-black/80 leading-relaxed font-medium">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Customer */}
              <div className="flex items-center gap-3 mt-8 pt-5 border-t border-black/10">
                <div className="flex items-center justify-center w-11 h-11 rounded-full bg-pink-100 text-pink-600 font-semibold text-sm uppercase">
                  {t.name.charAt(0)}
                </div>

                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-black">
                    {t.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-black/45">
                    {t.location}
                  </p>
                </div>

                <div className="ml-auto text-pink-500 text-[0.65rem] sm:text-xs font-semibold uppercase tracking-wider">
                  Customer
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Navigation */}
      <div className="flex justify-center gap-4 pt-6 pb-16">
        <button className="prev btn-primary !px-8 !py-3">
          Prev
        </button>

        <button className="next btn-primary !px-8 !py-3">
          Next
        </button>
      </div>

      <div
        ref={dragProxyRef}
        className="absolute invisible"
      />
    </section>
  );
}
