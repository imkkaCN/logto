import { Theme } from '@logto/schemas';

import styles from './index.module.scss';

type Props = {
  readonly className?: string;
  readonly theme: Theme;
};

/**
 * GeekAuth signature (imkka fork): replaces the upstream branding
 * branding with our own. The sign-in experience is GeekAuth, black/white,
 * logo and copy come from the sign-in experience branding settings.
 */
const LogtoSignature = ({ className }: Props) => (
  <div className={className}>
    <a
      aria-label="GeekAuth"
      className={styles.signature}
      href="https://imkka.cn"
      rel="noopener"
      target="_blank"
    >
      <span className={styles.text}>GeekAuth · 极客探索栈</span>
    </a>
  </div>
);

export default LogtoSignature;
