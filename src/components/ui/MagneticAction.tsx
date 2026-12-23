'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

interface BaseProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly strength?: number;
}

type MagneticLinkProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    readonly href: string;
  };

type MagneticButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    readonly href?: undefined;
  };

export type MagneticActionProps = MagneticLinkProps | MagneticButtonProps;

export function MagneticAction(props: MagneticActionProps) {
  const { children, className = '', strength = 0.28, ...rest } = props;
  const outerRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = outerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);

    const maxOffset = 12;
    const tx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
    const ty = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.transition = 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      if (innerRef.current) {
        innerRef.current.style.transition = 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)';
        innerRef.current.style.transform = `translate3d(${(tx * 0.35).toFixed(2)}px, ${(ty * 0.35).toFixed(2)}px, 0)`;
      }
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const el = outerRef.current;
    if (!el) return;
    el.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'translate3d(0px, 0px, 0)';
    if (innerRef.current) {
      innerRef.current.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
      innerRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  const innerContent = (
    <span
      ref={innerRef}
      className="pointer-events-none inline-flex items-center justify-center gap-2 will-change-transform"
    >
      {children}
    </span>
  );

  if (typeof props.href === 'string') {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    const isInternalRoute = props.href.startsWith('/') && anchorProps.target !== '_blank';

    if (isInternalRoute) {
      const { href: _ignoredHref, ...linkRest } = anchorProps;
      return (
        <Link
          ref={outerRef}
          href={props.href}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={`will-change-transform ${className}`}
          {...linkRest}
        >
          {innerContent}
        </Link>
      );
    }

    return (
      <a
        ref={outerRef}
        href={props.href}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`will-change-transform ${className}`}
        {...anchorProps}
      >
        {innerContent}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={outerRef}
      type={buttonProps.type ?? 'button'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`will-change-transform ${className}`}
      {...buttonProps}
    >
      {innerContent}
    </button>
  );
}
