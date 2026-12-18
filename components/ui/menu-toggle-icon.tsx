'use client';

/*
 * Source: 21st.dev @efferd/menu-toggle-icon (MCP id 8718). MIT.
 * Security-reviewed 2026-10-09 (pure SVG + CSS transitions; no deps, no network).
 * Local changes:
 *   1. Thinner stroke (1.5) and square caps to match the logo's hairline rules.
 *   2. Faster default (380ms) with the site's ease-out curve so the menu feels quick.
 *   3. aria-hidden; the wrapping button carries the label.
 */

import React from 'react';
import { cn } from '@/lib/utils';

type MenuToggleProps = React.ComponentProps<'svg'> & { open: boolean; duration?: number };

export function MenuToggleIcon({ open, className, duration = 380, ...props }: MenuToggleProps) {
	const t = { transitionDuration: `${duration}ms`, transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' };
	return (
		<svg
			aria-hidden
			strokeWidth={1.5}
			fill="none"
			stroke="currentColor"
			viewBox="0 0 32 32"
			strokeLinecap="square"
			strokeLinejoin="round"
			className={cn('transition-transform', open && '-rotate-45', className)}
			style={t}
			{...props}
		>
			<path
				className={cn('transition-all', open ? '[stroke-dasharray:20_300] [stroke-dashoffset:-32.42px]' : '[stroke-dasharray:12_63]')}
				style={t}
				d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
			/>
			<path d="M7 16 27 16" />
		</svg>
	);
}
