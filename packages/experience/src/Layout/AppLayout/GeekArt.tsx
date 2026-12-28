import { useMemo } from 'react';

import faviconIcon from '@/assets/geek/favicon.ico';
import iconIcon from '@/assets/geek/icon.ico';
import ipIcon from '@/assets/geek/ip.ico';
import blogLogo from '@/assets/geek/blog.png';
import navLogo from '@/assets/geek/nav.png';
import qrIcon from '@/assets/geek/qr.ico';
import simIcon from '@/assets/geek/sim.svg';
import vpsIcon from '@/assets/geek/vps.ico';

import styles from './GeekArt.module.scss';

type Variant = {
  key: string;
  title: string;
  subtitle: string;
  hero: string;
};

// 按 app_id 区分左栏主视觉；未知应用走默认版。app_id 来自 OIDC 跳转参数。
const variants: Record<string, Variant> = {
  nav: {
    key: 'nav',
    title: 'GeekNav',
    subtitle: '一个账号，畅行所有服务',
    hero: navLogo,
  },
  sim: {
    key: 'sim',
    title: 'GeekSIM',
    subtitle: '全球保号卡，一眼看清',
    hero: simIcon,
  },
  blog: {
    key: 'blog',
    title: 'GeekBlog',
    subtitle: '每日折腾记录',
    hero: blogLogo,
  },
  default: {
    key: 'default',
    title: 'GeekBlog',
    subtitle: '一个账号，畅行所有服务',
    hero: navLogo,
  },
};

// 已知应用 id → 左栏版本（blog 为 2026-12-27 新建应用）
const appVariant: Record<string, string> = {
  kpwa0n00vg4jd5rzc1qo0: 'nav',
  huqs0ens1d07jttepm19j: 'sim',
  n6o424o10ozrh46ktva35: 'blog',
};

const services = [
  ['GeekNav', 'https://nav.imkka.cn/', navLogo],
  ['GeekSIM', 'https://sim.imkka.cn/', simIcon],
  ['GeekIP', 'https://ip.imkka.cn/', ipIcon],
  ['GeekVPS', 'https://vps.imkka.cn/', vpsIcon],
  ['GeekQR', 'https://qr.imkka.cn/', qrIcon],
  ['GeekFavicon', 'https://favicon.imkka.cn/', faviconIcon],
  ['GeekIcon', 'https://icon.imkka.cn/', iconIcon],
  ['GeekBlog', 'https://blog.imkka.cn/', blogLogo],
] as const;

// 主视觉周围漂浮的小图标卡（纯图形，无文字）
const floaters = [simIcon, ipIcon, qrIcon, vpsIcon, iconIcon, faviconIcon];

const GeekArt = () => {
  const variant = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const appId = params.get('app_id') ?? sessionStorage.getItem('app_id') ?? '';
    const name = (params.get('app') ?? '').toLowerCase();
    if (appVariant[appId]) {
      return variants[appVariant[appId]!]!;
    }
    if (name.includes('sim')) {
      return variants.sim!;
    }
    if (name.includes('blog')) {
      return variants.blog!;
    }
    if (name.includes('nav')) {
      return variants.nav!;
    }
    // 无标识时默认 GeekNav 版（主要入口）
    return variants.nav!;
  }, []);

  return (
    <div className={styles.art} aria-hidden="true">
      <div className={styles.glow} />
      <div className={styles.head}>
        <img src={navLogo} alt="" />
        <span>IMKKA</span>
        <span className={styles.live}>
          <i />
        </span>
      </div>

      <div className={styles.stage}>
        <div className={`${styles.ring} ${styles.ringOuter}`} />
        <div className={`${styles.ring} ${styles.ringInner}`} />
        <div className={styles.orbit}>
          <i className={styles.orbitDot} />
        </div>
        {floaters.map((icon, index) => (
          <div
            className={`${styles.floater} ${styles[`f${index + 1}`]}`}
            key={index}
          >
            <img src={icon} alt="" loading="lazy" />
          </div>
        ))}
        <div className={styles.hero}>
          <img src={variant.hero} alt="" />
        </div>
        <div className={styles.shadow} />
      </div>

      <div className={styles.caption}>
        <h2>{variant.title}</h2>
        <p>{variant.subtitle}</p>
      </div>

      <nav className={styles.dock} aria-label="我们的服务">
        {services.map(([name, url, icon]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer" title={name}>
            <img src={icon} alt={name} loading="lazy" />
          </a>
        ))}
      </nav>
      <p className={styles.copy}>© 2026 IMKKA · GeekAuth</p>
    </div>
  );
};

export default GeekArt;
