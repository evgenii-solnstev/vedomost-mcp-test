import * as React from 'react'
import { cn } from '@/lib/utils'

const NotificationBanner = React.forwardRef(
  ({ className, icon, title, description, action, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(
        'notification-banner flex items-start gap-4 rounded-xl border border-primary/20 bg-primary/5 px-5 py-4 text-foreground',
        className
      )}
      {...props}
    >
      {icon && (
        <div className="notification-banner__icon mt-0.5 shrink-0 text-primary">
          {icon}
        </div>
      )}
      <div className="notification-banner__content min-w-0 flex-1">
        {title && (
          <h2 className="notification-banner__title text-base font-semibold leading-tight">
            {title}
          </h2>
        )}
        {description && (
          <p className="notification-banner__desc mt-1 text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && (
        <div className="notification-banner__action shrink-0">{action}</div>
      )}
    </div>
  )
)
NotificationBanner.displayName = 'NotificationBanner'

export { NotificationBanner }
