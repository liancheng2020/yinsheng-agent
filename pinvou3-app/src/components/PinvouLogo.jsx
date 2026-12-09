import { resolveAppAssetUrl } from '../shared/asset-url.mjs';

// 品牌标识：寅生财税（ys_logo）。原 PINVOU 蓝色品牌图保留在 assets/brand/brand-blue.png。
const BRAND_LOGO_URL = resolveAppAssetUrl('assets/brand/brand-ys.png');

export function PinvouLogo({ className = 'h-4 w-4', title }) {
  return (
    <img
      src={BRAND_LOGO_URL}
      alt={title || ''}
      aria-hidden={title ? undefined : true}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
