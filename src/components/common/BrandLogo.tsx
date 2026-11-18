/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { VIBEXLogo, VIBEXLogoProps } from './VIBEXLogo';

export type BrandLogoProps = VIBEXLogoProps;

/**
 * Locked official VIBEX logo asset path (`/assets/brand/vibex-logo.png`).
 * Preserves backward-compatible `BrandLogo` export alongside `VIBEXLogo`.
 */
export const VIBEX_BRAND_LOGO_PATH = '/assets/brand/vibex-logo.png';

export const BrandLogo: React.FC<BrandLogoProps> = (props) => (
  <VIBEXLogo {...props} />
);

export { VIBEXLogo };
