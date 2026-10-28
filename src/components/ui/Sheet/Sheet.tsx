'use client'

import { AngleButton } from '@/components/AngleButton/AngleButton'
import { HamburgerIcon } from '@/components/icons/HamburgerIcon'
import { XIcon } from '@/components/icons/XIcon'
import clsx from 'clsx'
import { Dialog as SheetPrimitive } from 'radix-ui'
import * as React from 'react'
import './Sheet.css'

function SheetButton({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return (
    <AngleButton
      {...props}
      type="button"
      variant="icon"
      className="sheet-trigger-button"
    >
      <span className="sheet-trigger-button-inner">{props.children}</span>
    </AngleButton>
  )
}

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return (
    <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} asChild>
      <SheetButton>
        <>
          <HamburgerIcon className="sheet-open-button-icon" />
          <span className="visually-hidden-accessible">
            Open Navigation Menu
          </span>
        </>
      </SheetButton>
    </SheetPrimitive.Trigger>
  )
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={clsx('sheet-overlay', className)}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = 'right',
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: 'top' | 'right' | 'bottom' | 'left'
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={clsx('sheet-content', className)}
        {...props}
      >
        <div role="presentation" className="sheet-content-edge-triangles"></div>

        {showCloseButton && (
          <SheetPrimitive.Close data-slot="sheet-close" asChild>
            <SheetButton>
              <>
                <XIcon />
                <span className="visually-hidden-accessible">Close</span>
              </>
            </SheetButton>
          </SheetPrimitive.Close>
        )}

        {children}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-header"
      className={clsx('flex flex-col gap-0.5 p-4', className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-footer"
      className={clsx('mt-auto flex flex-col gap-2 p-4', className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={clsx(
        'cn-font-heading text-base font-medium text-foreground',
        className,
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={clsx('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
}
