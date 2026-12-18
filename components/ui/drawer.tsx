'use client';

/*
 * Source: 21st.dev @efferd/drawer (MCP id 4485), built on Vaul. MIT.
 * Security-reviewed 2026-10-09 (scan clean; no network, storage or HTML injection).
 * Deps: vaul@1.1.2 (emilkowalski, no install scripts), clsx@2.1.1, tailwind-merge@3.7.0. Pinned exact.
 * Local changes:
 *   1. Dropped the demo (emoji products, alert(), fake shipping/tax math) and the unused Header/Body/Footer slots.
 *   2. Removed the top/bottom/left direction styles; this site only uses a right-side cart panel.
 *   3. Restyled to Keowee tokens: square corners, logo-black surface, hairline border, no backdrop blur
 *      (blur over the hero video lags), darker scrim instead.
 *   4. Removed the bottom drag handle.
 */

import * as React from 'react';
import { Drawer as DrawerPrimitive } from 'vaul';
import { cn } from '@/lib/utils';

function Drawer({ direction = 'right', ...props }: React.ComponentProps<typeof DrawerPrimitive.Root>) {
	return <DrawerPrimitive.Root data-slot="drawer" direction={direction} {...props} />;
}

function DrawerTrigger({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
	return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

function DrawerClose({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Close>) {
	return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

function DrawerContent({ className, children, ...props }: React.ComponentProps<typeof DrawerPrimitive.Content>) {
	return (
		<DrawerPrimitive.Portal>
			<DrawerPrimitive.Overlay data-slot="drawer-overlay" className="fixed inset-0 z-50 bg-black/60" />
			<DrawerPrimitive.Content
				data-slot="drawer-content"
				className={cn(
					'fixed inset-y-0 right-0 z-50 flex h-full w-[92vw] max-w-md flex-col border-l border-[var(--color-hairline)] bg-[var(--color-ink)] text-white outline-none',
					className,
				)}
				{...props}
			>
				{children}
			</DrawerPrimitive.Content>
		</DrawerPrimitive.Portal>
	);
}

function DrawerTitle({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Title>) {
	return <DrawerPrimitive.Title data-slot="drawer-title" className={cn('t-title', className)} {...props} />;
}

function DrawerDescription({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Description>) {
	return <DrawerPrimitive.Description data-slot="drawer-description" className={cn('t-meta muted', className)} {...props} />;
}

export { Drawer, DrawerTrigger, DrawerClose, DrawerContent, DrawerTitle, DrawerDescription };
