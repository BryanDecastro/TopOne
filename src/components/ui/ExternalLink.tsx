import type { AnchorHTMLAttributes } from 'react';
import { useI18n } from '../../i18n';

/** Opens in a new tab safely and announces it to screen readers. */
export function ExternalLink({ children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { t } = useI18n();
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> {t.common.newTab}</span>
    </a>
  );
}
