import { CaretDownIcon } from '@/components/icons/CaretDownIcon'
import { CaretUpIcon } from '@/components/icons/CaretUpIcon'
import clsx from 'clsx'
import { Select as RadixSelect } from 'radix-ui'
import * as React from 'react'
import styles from './Select.module.css'

export const Select = ({
  name,
  required,
  placeholder,
  children,
  ...props
}: {
  name: string
  'aria-label': string
  required?: boolean
  placeholder: string
  children: React.ReactNode
}) => (
  <RadixSelect.Root name={name} required={required}>
    <RadixSelect.Trigger
      className={styles.Trigger}
      aria-label={props['aria-label']}
    >
      <RadixSelect.Value placeholder={placeholder} />
      <RadixSelect.Icon className={styles.Icon}>
        <CaretDownIcon />
      </RadixSelect.Icon>
    </RadixSelect.Trigger>
    <RadixSelect.Portal>
      <RadixSelect.Content position="popper" className={styles.Content}>
        <RadixSelect.ScrollUpButton className={styles.ScrollButton}>
          <CaretUpIcon />
        </RadixSelect.ScrollUpButton>
        <RadixSelect.Viewport className={styles.Viewport}>
          {children}
        </RadixSelect.Viewport>
        <RadixSelect.ScrollDownButton className={styles.ScrollButton}>
          <CaretDownIcon />
        </RadixSelect.ScrollDownButton>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  </RadixSelect.Root>
)

export const SelectOption = React.forwardRef(function SelectItem(
  {
    children,
    className,
    ...props
  }: React.ComponentProps<typeof RadixSelect.Item>,
  forwardedRef: React.Ref<HTMLDivElement>,
) {
  return (
    <RadixSelect.Item
      className={clsx(styles.Item, className)}
      {...props}
      ref={forwardedRef}
    >
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
      <RadixSelect.ItemIndicator className={styles.ItemIndicator}>
        {/* <CheckIcon /> */}
      </RadixSelect.ItemIndicator>
    </RadixSelect.Item>
  )
})
