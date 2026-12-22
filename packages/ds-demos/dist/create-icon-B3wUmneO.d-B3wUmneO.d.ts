import { FC, SVGProps } from 'react';

type IconProps = Omit<SVGProps<SVGSVGElement>, "dangerouslySetInnerHTML"> & {
    /** Rendered size in px (width = height). */
    size?: number;
};
/** Anything a component draws as its icon. Besides SDS's stroke and fill icons (and its one-color
    `logo` glyphs), a brand's full-color logo (`brand`, ds/logos) and an animated icon (`animated`,
    ds/icons/animated through `animatedIcon`) are icons too, so whatever takes an icon takes them. */
type IconComponent = FC<IconProps> & {
    /** The SDS file name, e.g. "chevron-down-small"; a logo's or an animated icon's own name. */
    iconName: string;
    iconSet: "stroke" | "fill" | "logo" | "brand" | "animated";
};
/**
 * Dome's stroke rule, in the icon's own 16-unit grid: 1.25px on screen at a
 * 14px icon, proportional to size, never thinner than 1px on screen
 * (16 → 1.43px, 14 → 1.25px, 12 → 1.07px, 10 → 1px). The 16 is pinned by
 * scripts/sync-sds-icons.mjs, which refuses a stroke icon on any other grid.
 */
declare function strokeWidthFor(size: number): number;

export { type IconComponent as I, type IconProps as a, strokeWidthFor as s };
