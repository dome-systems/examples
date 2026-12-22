import * as React from 'react';
import { FC, SVGProps, ComponentProps, ReactNode, ReactElement, ComponentType, ElementType, ComponentPropsWithoutRef, Ref, CSSProperties } from 'react';
import { Accordion as Accordion$1 } from '@base-ui/react/accordion';
import { I as IconComponent } from './create-icon-B3wUmneO.d-B3wUmneO.js';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { Tooltip as Tooltip$1 } from '@base-ui/react/tooltip';
import { Button as Button$1 } from '@base-ui/react/button';
import { useRender } from '@base-ui/react/use-render';
import { Switch as Switch$1 } from '@base-ui/react/switch';
import { Checkbox as Checkbox$1 } from '@base-ui/react/checkbox';
import { CheckboxGroup as CheckboxGroup$1 } from '@base-ui/react/checkbox-group';
import { Collapsible as Collapsible$1 } from '@base-ui/react/collapsible';
import { Progress } from '@base-ui/react/progress';
import { Radio as Radio$1 } from '@base-ui/react/radio';
import { RadioGroup as RadioGroup$1 } from '@base-ui/react/radio-group';
import { Command as Command$1 } from 'cmdk';
import { Popover as Popover$1 } from '@base-ui/react/popover';
import { Field as Field$1 } from '@base-ui/react/field';
import { Node, Edge, ReactFlowProps, EdgeProps } from '@xyflow/react';
import { Input as Input$1 } from '@base-ui/react/input';
import { AlertDialog } from '@base-ui/react/alert-dialog';
import { Dialog } from '@base-ui/react/dialog';
import { ScrollArea as ScrollArea$1 } from '@base-ui/react/scroll-area';
import { Menu } from '@base-ui/react/menu';
import { Select as Select$1 } from '@base-ui/react/select';
import { VariantProps } from 'class-variance-authority';
import { Separator as Separator$1 } from '@base-ui/react/separator';
import { RowData } from '@tanstack/react-table';
import { Tabs as Tabs$1 } from '@base-ui/react/tabs';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup as ToggleGroup$1 } from '@base-ui/react/toggle-group';
import { MessageScroller } from '@shadcn/react/message-scroller';

type LogoProps = Omit<SVGProps<SVGSVGElement>, "dangerouslySetInnerHTML" | "children"> & {
    /** Rendered size in px (width = height). */
    size?: number;
};
/** A logo is an icon too (`iconSet: "brand"`): whatever takes an icon draws it, in its own colors. */
type LogoComponent = FC<LogoProps> & {
    /** The logo's name in the set, e.g. "anthropic". */
    logoName: string;
    iconName: string;
    iconSet: "brand";
};
declare function createLogo(name: string, viewBox: string, light: string, dark?: string): LogoComponent;

/** A bar's width range, px: the design's 10, allowed 8 to 12. */
type ActivityChartBarWidth = {
    min: number;
    ideal: number;
    max: number;
};
/** A count at a moment: when (ms), and one count per series. */
type ActivityChartPoint = {
    at: number;
    values: readonly number[];
};

type Variant = "default" | "mini";
type Anchor = "trigger" | "pointer";
declare function TooltipProvider({ delay, timeout, ...props }: Tooltip$1.Provider.Props): React.JSX.Element;
declare function Tooltip({ variant, anchor, glide, onOpenChange, ...props }: Tooltip$1.Root.Props & {
    /** default is the dark pill; mini looks like the browser's title tooltip. */
    variant?: Variant;
    /** trigger places the tooltip on its trigger's side; pointer puts it just
     * below the pointer, as the browser places a title. Opened from the
     * keyboard, it takes the trigger. */
    anchor?: Anchor;
    /** Shown at once after another, slide and resize from it rather than appear. */
    glide?: boolean;
}): React.JSX.Element;
declare function TooltipTrigger({ onPointerMove, onPointerLeave, ...props }: Tooltip$1.Trigger.Props): React.JSX.Element;
declare function TooltipContent({ className, side, sideOffset, align, alignOffset, positionMethod, children, ...props }: Tooltip$1.Popup.Props & Pick<Tooltip$1.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "positionMethod">): React.JSX.Element;
/** A tooltip as a prop of the thing that carries it (a Button's `tooltip`, an Icon tooltip's):
 * TooltipContent's props (the text as `children`, `side`, `align`…), the Tooltip's `variant`,
 * `anchor` and `glide`, its `open` and `onOpenChange` for a tooltip its owner holds open, and the
 * wait before it shows. */
type TooltipSettings = ComponentProps<typeof TooltipContent> & Pick<ComponentProps<typeof Tooltip>, "variant" | "anchor" | "glide" | "open" | "onOpenChange"> & {
    /** How long the pointer rests on the trigger before the tooltip shows, in ms. 0 by default. */
    delay?: number;
    /** Whether a click on the trigger closes the tooltip. `false` keeps it up, for a tooltip that
     * says what the click did (the Copy button's "Copied"). true by default. */
    closeOnClick?: boolean;
};

/** neutral first, then primary (the product's purple), then the statuses, then fuchsia (an identity, not a status). */
type BadgeColor = "neutral" | "primary" | "success" | "warning" | "error" | "info" | "fuchsia";
type BadgeShape = "rounded" | "full";
/** xl: 24px, 12px text. lg: 20px, 11px text. md: 18px, 11px text and 7px sides (beside a title). sm: 16px, 10px text. */
type BadgeSize = "xl" | "lg" | "md" | "sm";
/** Allow, Deny or Escalate: a decision is one of the three. */
type Decision = "allow" | "deny" | "escalate";
/** Allow's, Deny's and Escalate's marks, the filled circle check, cross and up arrow (Escalate's is the
 * one the rules already showed). The Badge draws them for `decision`; a mark that is not a badge (a
 * filter's value, a result) reads them here. */
declare const DECISION_ICON: {
    readonly allow: IconComponent;
    readonly deny: IconComponent;
    readonly escalate: IconComponent;
};
/** An icon in a badge, in px, by the badge's size: its status dot's box too. */
declare const BADGE_ICON_SIZE: Record<BadgeSize, number>;
/** low: the pale fill, the look every badge has unless it says otherwise. high: a strong fill, for a count. */
type BadgeEmphasis = "low" | "high";
declare const badgeVariants: (props?: ({
    color?: "error" | "warning" | "fuchsia" | "neutral" | "primary" | "success" | "info" | null | undefined;
    emphasis?: "low" | "high" | null | undefined;
    size?: "xl" | "lg" | "md" | "sm" | null | undefined;
    shape?: "rounded" | "full" | null | undefined;
    content?: "both" | "label" | "icon-left" | "icon-right" | "icon-only" | null | undefined;
    start?: "dot" | "icon" | null | undefined;
    nested?: boolean | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
/** What a component that draws a badge for its caller takes as its `badge`: ButtonGroupItem, DropdownMenuItem, TabsTrigger, SelectItem.
 * The Badge's own props that say what it shows; the host picks the size. */
type BadgeSpec = {
    label: string;
    /** Neutral unless set. */
    color?: BadgeColor;
    /** low unless set; high is for a count that must not be missed. */
    emphasis?: BadgeEmphasis;
    /** A status dot before the label, in the icon's place: `true`, or the dot's own props. */
    dot?: boolean | StatusDotSpec;
    /** A glyph before the label. */
    iconStart?: IconComponent;
    /** A glyph after the label. */
    iconEnd?: IconComponent;
    /** Shown on hovering the badge, in the ds Tooltip: what it stands for, at length. */
    tooltip?: string;
    /** Stable hook for tests when a host renders the badge in its own slot. */
    "data-testid"?: string;
};
type BadgeProps = Omit<ComponentProps<"span">, "color" | "children"> & ({
    decision?: undefined;
    color?: BadgeColor;
    shape?: BadgeShape;
    /** A status dot in the left slot, in the icon's box: `dot` alone, or the dot's own props
     * (`{ color, size, halo, haloSize, pulse }`). It takes the badge's color unless it names one.
     * With a dot, `iconStart` is not drawn. */
    dot?: boolean | StatusDotSpec;
    /** A type or state glyph in the left slot, in the text's color. (The SDS `Dot` passed here
     * draws the status dot: the older way to ask for it.) */
    iconStart?: IconComponent;
} | {
    /** Allow, Deny or Escalate. It sets the start icon (the filled circle check, cross or up
     * arrow, nested in the pill's round end) and the color (green, red or orange), so the badge
     * takes no `iconStart`, `dot` or `shape`, and no color but neutral. */
    decision: Decision;
    /** Neutral, for a decision that is context and not the verdict (a ruling's deterministic result). */
    color?: "neutral";
    shape?: never;
    dot?: never;
    iconStart?: never;
}) & {
    /** low (the default): the pale fill. high: a strong fill, for a number that must not be missed
     * (a count). Think twice before using high for anything else: a solid badge looks like a button. */
    emphasis?: BadgeEmphasis;
    size?: BadgeSize;
    /** A trailing glyph, e.g. an info icon that opens a tooltip, or a remove icon. */
    iconEnd?: IconComponent;
    /** Shown on hovering the whole badge, and to the keyboard (the badge then takes Tab): the text,
     * or the Tooltip's settings (`side`, `align`, `delay`…) with its text. A cut word then shows no
     * tooltip of its own, so there is one. */
    tooltip?: string | TooltipSettings;
    /** Narrower than its word, the badge cuts the word with "…" (the whole word in a tooltip) and
     * keeps its dot or icon: in a table column narrowed past its word. Unset, a word given as text
     * cuts where the surface says so (a table's cells, `BadgeCutProvider`); false, the badge is never
     * narrower than its word. `{ tooltip: false }` cuts with no tooltip, for a badge that has its own. */
    truncate?: boolean | {
        tooltip?: false;
    };
    children?: ReactNode;
};
declare function Badge({ decision, color: colorProp, emphasis, size: sizeProp, shape: shapeProp, dot: dotProp, iconStart: StartProp, iconEnd: End, truncate: truncateProp, tooltip, children, className, ...props }: BadgeProps): React.JSX.Element;

/** A dot's color: one of the Badge's, or yellow. Yellow is the dot's alone (no badge is yellow):
    a state that is neither the warning's orange nor an error, as Degraded. */
type StatusDotColor = BadgeColor | "yellow";
/** The center's diameter: sm 4px, md 6px, lg 8px, xl 10px. */
type StatusDotSize = "sm" | "md" | "lg" | "xl";
/** What is around the center. tint: a circle in the color's low badge fill. cutout: a gap cut from what the
    dot sits on (its children), so whatever is behind them shows through in every state. */
type StatusDotHalo = "none" | "tint" | "cutout";
/** Which corner of what it sits on the dot takes. */
type StatusDotPlacement = "top-right" | "bottom-right" | "bottom-left" | "top-left";
/** How far the halo reaches past the center, all round: sm 2px, md 3px, lg 4px, xl 6px. */
type StatusDotHaloSize = "sm" | "md" | "lg" | "xl";
declare const STATUS_DOT_SIZES: readonly StatusDotSize[];
declare const STATUS_DOT_HALO_SIZES: readonly StatusDotHaloSize[];
declare const STATUS_DOT_PLACEMENTS: readonly StatusDotPlacement[];
/** Each size in px, for what shows the number beside the name (the catalog). The tokens hold them. */
declare const STATUS_DOT_SIZE_PX: Record<StatusDotSize, number>;
declare const STATUS_DOT_HALO_SIZE_PX: Record<StatusDotHaloSize, number>;
/** Each color's fill, as a class: the dot's center, and whatever must be drawn in the same color as a
    dot beside it (the Activity chart's bars). */
declare const STATUS_DOT_FILL: Record<StatusDotColor, string>;
/** The center a host's icon box gives a dot that asks for no size: lg (8px) in a 16px box, md (6px)
    in a 14, 12 or 10px one. Half the box, the SDS Dot icon's size, is whole pixels at 16 and 12 only. */
declare function statusDotSizeIn(box: number): StatusDotSize;
/** The halo that box gives a dot that asks for no halo size: the widest that stays inside the box.
    Round a medium center that reaches the box's edge exactly: lg (4px) in a 14px box, md (3px) in
    12px, sm (2px) in 10px. Where none fits (a large center in a small box), sm. */
declare function statusDotHaloSizeIn(box: number, size?: StatusDotSize): StatusDotHaloSize;
/** The cut-out as a style, for a host that cannot be the dot's child (a sidebar's glyph tile,
    whose button clips what is inside it): the host takes this style, and the dot, placed by the
    host over the same corner, takes the same `size` and `haloSize`. `placement` and `round` say
    which corner, and whether the host is a circle, as the StatusDot's own do. */
declare function statusDotCutout(size?: StatusDotSize, haloSize?: StatusDotHaloSize, { placement, round }?: {
    placement?: StatusDotPlacement;
    round?: boolean;
}): {
    className: string;
    style: CSSProperties;
};
/** What a component with an icon slot takes as its `dot` (Button, ButtonGroupItem, Badge): every
    setting of the StatusDot that says what it shows. The host gives the box, its icon's size, and
    with it the defaults: the center the box sets, and the widest halo that stays inside it. A setting
    given here overrides its default; the box never grows, so one that does not fit reaches past
    it evenly and nothing beside the dot moves. */
type StatusDotSpec = {
    /** Neutral unless set; in a Badge, the badge's own color unless set. */
    color?: StatusDotColor;
    /** The center. Unset, the host's icon box sets it: md (6px), and lg (8px) in a 16px box. */
    size?: StatusDotSize;
    /** A halo in the color's tint. An icon's slot has nothing to cut out. */
    halo?: Exclude<StatusDotHalo, "cutout">;
    /** How far the halo reaches past the center. Unset, the widest that stays inside the icon's box. */
    haloSize?: StatusDotHaloSize;
    /** For something live: the halo breathes. */
    pulse?: boolean;
};
type StatusDotProps = Omit<ComponentProps<"span">, "color"> & {
    /** One of the Badge's colors (the center is the badge's dot, the halo its tint), or yellow. */
    color?: StatusDotColor;
    /** The center's diameter: sm 4px, md 6px, lg 8px, xl 10px. Unset: md, or what `box` sets. */
    size?: StatusDotSize;
    /** What is around the center: nothing, a circle in the color's tint, or a gap cut from the
        children the dot sits on. Without children there is nothing to cut, and cutout draws nothing. */
    halo?: StatusDotHalo;
    /** How far the halo reaches past the center: sm 2px, md 3px, lg 4px, xl 6px. Unset: a tint lg, a
        cut-out sm, and with `box` the widest that stays inside the box. */
    haloSize?: StatusDotHaloSize;
    /** For something live: a halo in the color's tint breathes around the center, fading and coming
        back at its full size. The center never moves or changes. Still under reduced motion. */
    pulse?: boolean;
    /** Another fill for the halo, where what holds the dot is too close to the color's tint for the
        halo to show (a filter's chip in dark). */
    haloClassName?: string;
    /** For a component that puts the dot in its icon slot: that slot's size in px (14 in a 28px
        button, 10 in a small badge), so a dot and an icon swap and nothing beside them moves. The
        box then gives the defaults: the center (lg in 16px, md in a smaller one) and the widest halo
        that stays inside it. A `size` or `haloSize` still wins, and the box does not grow for it:
        what does not fit reaches past the box evenly. Alone, the dot stands in 14px. */
    box?: number;
    /** What the dot sits on. It is then placed on one of their corners, and takes no box of its own. */
    children?: ReactNode;
    /** Which corner of its children the dot takes: top right unless set. */
    placement?: StatusDotPlacement;
    /** Its children are a circle (an avatar): the dot's center sits on the circle's edge, at 45
        degrees toward its corner, and not past a square's corner. */
    round?: boolean;
};
declare function StatusDot({ color, size, halo, haloSize, pulse, haloClassName, box, children, placement, round, className, style, "aria-label": name, "aria-labelledby": namedBy, ...props }: StatusDotProps): React.JSX.Element;

/** One series: its name in the tooltip. Its color is the design system's, by its place (SERIES_COLORS). */
type ActivityChartSeries = {
    label: string;
};
/** The precise window and counts represented by a selected bar. */
type ActivityChartBarClick = {
    start: number;
    end: number;
    values: readonly number[];
    /** True when this is the in-progress final bar of a live chart. */
    partial: boolean;
};
type ActivityChartProps = Omit<ComponentProps<"div">, "children"> & {
    /** What the bars count, said to a screen reader with the totals ("Tool calls evaluated"). */
    label: string;
    /** The series, bottom first: the first is the bar (the info blue), a second is capped on it (the error red). */
    series: readonly [ActivityChartSeries] | readonly [ActivityChartSeries, ActivityChartSeries];
    /** The counts, at any grain (a minute, an hour): each is added to the bar its time falls in. */
    data: readonly ActivityChartPoint[];
    /** How long the bars cover, ms. A day by default. */
    span?: number;
    /** When the span ends, ms; now by default, when the last label says "Now". */
    end?: number;
    /** The bucket sizes a bar may stand for, minutes. The chart takes the one whose bars, across its
        width, come nearest `barWidth.ideal` within its range: a wider chart has more bars, never wider. */
    steps?: readonly number[];
    /** A bar's width, px: the range the chart keeps its bars in, and the width it aims for. */
    barWidth?: ActivityChartBarWidth;
    /** The tooltip that follows the pointer over the bars. On by default. */
    tooltip?: boolean;
    /** Called when a reader selects a bar, such as to open the matching audit window. */
    onBarClick?: (bar: ActivityChartBarClick) => void;
    /** Changes when one complete dataset replaces another (for example, a selected time range). The
        incoming bars enter together instead of appearing at their final heights. */
    transitionKey?: string | number;
};
declare function ActivityChart({ label, series, data, span, end, steps, barWidth, tooltip, onBarClick, transitionKey, className, ...props }: ActivityChartProps): React.JSX.Element;

/** Where the chevron sits: at the row's end, or just after the row's text. */
type AccordionChevron = "end" | "after";
/** What reacts to the pointer: the whole row (`fill`), or only what it shows (`hug`). */
type AccordionHoverArea = "fill" | "hug";
/** Where a row's description goes: under the title, or on the title's line after the badge. */
type AccordionDescriptionPosition = "below" | "inline";
/** The lines: between rows; between rows and under an open row's trigger; or none. */
type AccordionSeparator = "between" | "both" | "none";
/** @deprecated The current Accordion is always surface-neutral; use `separator` to control its lines. */
type AccordionVariant = "card" | "plain";
type AccordionProps = Accordion$1.Root.Props & {
    /** The lines: between rows (the default); `both`, also under an open row's trigger, between it and
        its content; or `none`. Never a line inside the content. */
    separator?: AccordionSeparator;
    /** Where the rows' chevron sits, unless a row says otherwise (its trigger's `chevron`). */
    chevron?: AccordionChevron;
    /** What reacts to the pointer in every row, unless a row says otherwise: the whole row (`fill`, the
        default) or only what it shows (`hug`). */
    hoverArea?: AccordionHoverArea;
};
declare function Accordion({ className, separator, chevron, hoverArea, onKeyDown, ...props }: AccordionProps): React.JSX.Element;
type AccordionItemProps = Accordion$1.Item.Props;
declare function AccordionItem({ className, ...props }: AccordionItemProps): React.JSX.Element;
type AccordionTriggerProps = Accordion$1.Trigger.Props & {
    /** The title. */
    children: ReactNode;
    /** An SDS icon before the title, at 14px, in the title's color. */
    icon?: IconComponent;
    /** One or several ds Badges after the title. */
    badge?: ReactNode;
    /** body-2, in the row's color: under the title with no gap, as a Field's (it wraps), or inline. */
    description?: ReactNode;
    /** `below` (the default): a second line under the title. `inline`: on the title's line after the
        badge, cut first when the row is short, whole in a tooltip after 200ms ("Gateways [2] of 11
        available": the user, Dec 1). */
    descriptionPosition?: AccordionDescriptionPosition;
    /** This row's chevron, at its end or just after its text; the Accordion's `chevron` when unset. */
    chevron?: AccordionChevron;
    /** What reacts to the pointer (the user, Dec 1: "I want to be deciding"): `fill`, the whole row; `hug`,
        only what it shows (icon, title, badge, description, chevron), never the empty space. Unset: the
        Accordion's (`fill` by default). Keyboard focus is the whole row either way. */
    hoverArea?: AccordionHoverArea;
};
declare function AccordionTrigger({ className, children, icon: Icon, badge, description, descriptionPosition, chevron: own, hoverArea: ownArea, onPointerEnter, ...props }: AccordionTriggerProps): React.JSX.Element;
type AccordionContentProps = Accordion$1.Panel.Props;
declare function AccordionContent({ className, children, ...props }: AccordionContentProps): React.JSX.Element;

type ChromeSize = "md" | "sm" | "xs" | "xxs";

/** A button's color: the Badge's seven, so a button and the badge beside it name one color the same way. */
type ButtonColor = BadgeColor;
/** How loud it is: high the solid, low the soft one, ghost no chrome until hover, link text only. */
type ButtonEmphasis = "high" | "low" | "ghost" | "link";
/** Its corners: default, its size's own; round, fully round (a circle when it is an icon alone, a pill with a label). */
type ButtonShape = "default" | "round";
/** A button's label, cut where the button ends: each run of words and numbers in a ds Truncate,
    shown whole in a tooltip while it is cut (`tooltip` false: none). Icons and other elements stay
    as they are, and so does a run of spaces alone: a box around it would add a gap. */
declare function buttonLabel(children: ReactNode, tooltip?: boolean): ReactNode;
declare const buttonVariants: (props?: ({
    color?: "error" | "warning" | "fuchsia" | "neutral" | "primary" | "success" | "info" | null | undefined;
    emphasis?: "link" | "low" | "high" | "ghost" | null | undefined;
    size?: "md" | "sm" | "xs" | "xxs" | null | undefined;
    shape?: "round" | "default" | null | undefined;
    content?: "both" | "label" | "icon-left" | "icon-right" | "icon-only" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
/** A button's tooltip with its settings (TooltipSettings, in tooltip.tsx). */
type ButtonTooltip = TooltipSettings;
type ButtonOwnProps = Omit<ComponentProps<typeof Button$1>, "children"> & {
    /** neutral (the default), primary, success, warning, error, info or fuchsia. */
    color?: ButtonColor;
    /** high the solid, low the soft one (the default), ghost no chrome until hover, link text only. */
    emphasis?: ButtonEmphasis;
    size?: ChromeSize;
    /** default: its size's own corners. round: fully round, a circle when it is an icon alone, a pill with a label. */
    shape?: ButtonShape;
    /** Icon before the label. Alone, with no label, the button is a square; with no label it
     * needs an aria-label. */
    iconStart?: IconComponent;
    /** Icon after the label: what happens next (a menu opens, you go somewhere). */
    iconEnd?: IconComponent;
    /** A status dot in the start icon's place, in the icon's box: `dot={{ color: "success", pulse: true }}`.
     * Its `size` and `haloSize` default to what the icon's box gives. With a dot, `iconStart` is not drawn. */
    dot?: StatusDotSpec;
    /** Shown on hover and focus: the text, or the text with the tooltip's settings (`side`,
     * `align`, `delay`…). On a button with no label, text also becomes its aria-label unless
     * one is given. */
    tooltip?: string | ButtonTooltip;
    /** Its action is running: the Loader shows where `loadingPlacement` says. It doesn't fire while loading. */
    loading?: boolean;
    children?: ReactNode;
};
/** `loadingPlacement`, tied to the icons: which values a button takes depends on whether it has
    one (a status dot counts). A wrapper whose icons are only known at run time casts; a value the
    button cannot take counts as its default. */
type ButtonLoadingProps = {
    /** Where the Loader goes while loading. With an icon: `icon` (the default), in the icon's place,
     * or `replace`, in place of everything. With no icon: `replace` (the default), in place of the
     * label, or `before`, before it, and the button grows by the Loader and its gap. */
    loadingPlacement?: "replace";
} | {
    loadingPlacement: "before";
    iconStart?: undefined;
    iconEnd?: undefined;
    dot?: undefined;
} | ({
    loadingPlacement: "icon";
} & ({
    iconStart: IconComponent;
} | {
    iconEnd: IconComponent;
} | {
    dot: StatusDotSpec;
}));
type ButtonProps = ButtonOwnProps & ButtonLoadingProps;
/** A Button's own props as a component that holds one takes them, over its preset (a confirmation's
    yes and no): each optional, but `loadingPlacement` still tied to the icons. */
type ButtonPresetProps = Partial<ButtonOwnProps> & ButtonLoadingProps;
/** Omit for a wrapper's props: member by member, so `loadingPlacement` stays tied to the icons. */
type OmitButtonProps<K extends PropertyKey> = ButtonProps extends infer P ? (P extends unknown ? Omit<P, K> : never) : never;
declare function Button({ color, emphasis, size: asked, shape, iconStart: Start, iconEnd: End, dot, tooltip, loading, loadingPlacement, children, className, ...props }: ButtonProps): React.JSX.Element;

/** The Badge's seven colors, in their order. */
type AlertColor = "neutral" | "primary" | "success" | "warning" | "error" | "info" | "fuchsia";
/** md: 13px text. sm: 12px text. */
type AlertSize = "md" | "sm";
/** An action: one Button. What it leaves unset comes from the Alert (its color, the place's emphasis). */
type AlertActionElement = ReactElement<ButtonProps>;
type AlertProps = Omit<ComponentProps<"div">, "title" | "color" | "children"> & {
    /** What kind of message it is: its fill, its edge, its text colors and its icon. */
    color?: AlertColor;
    size?: AlertSize;
    /** Keeps the actions under the text at any width. Without it they sit at the right, and go under
        the text by themselves once the Alert is narrower than 480px. */
    stacked?: boolean;
    /** As wide as its words and 32px high, for a row of controls (a page header): 12px text on one line. */
    inline?: boolean;
    /** The icon before the text. Each color has its own; `null` shows none. */
    icon?: IconComponent | null;
    /** One short line above the paragraph. */
    title?: ReactNode;
    /** A badge after the title: in the Alert's color at high emphasis, unless it says otherwise. */
    badge?: BadgeSpec;
    /** The main action, a Button: solid, in the Alert's color, unless the Button says otherwise. */
    action?: AlertActionElement;
    /** A second, quieter action, a Button: a ghost, unless the Button says otherwise. Never solid: an
        Alert has one solid action at most, so a second one asked solid is drawn low. */
    secondaryAction?: AlertActionElement;
    /** Shows the close button, and is called when it is pressed. */
    onClose?: () => void;
    /** The paragraph. A TextLink in it is underlined, and keeps the paragraph's color. */
    children: ReactNode;
};
/** Each color's own icon: what an Alert shows when none is given. */
declare const ALERT_ICONS: Record<AlertColor, IconComponent>;
declare function Alert({ color, size: asked, stacked, inline, icon, title, badge, action, secondaryAction, onClose, children, className, style, ...props }: AlertProps): React.JSX.Element;

type AvatarSize = "lg" | "md" | "sm" | "xs" | "xxs" | "xxxs";
/** Largest first, as a size control lists them. */
declare const AVATAR_SIZES: readonly AvatarSize[];
/** The circle's diameter. md is the Button's md: an avatar is as tall as the button of its size. */
declare const AVATAR_SIZE_PX: Record<AvatarSize, number>;

type AvatarContent = {
    /** Whose it is. The initials and the color are read from it. */
    name: string;
    /** An optional circle color for a branded initials avatar. */
    color?: string;
    /** A picture. Until it has loaded, and if it fails, the initials, the icon or the logo show. */
    src?: string;
    /** The circle in the name's color (the default). Off, it is a neutral gray, its initials or icon
        in the secondary text color. A logo is always on the gray circle. */
    colored?: boolean;
} & ({
    /** An icon in place of the initials, stroke or fill: what a workspace or an organization shows by default. */
    icon?: IconComponent;
    logo?: never;
} | {
    /** A brand's logo (ds/logos) in place of the initials, in its own colors, always on the
        neutral circle so they are the only color. */
    logo?: LogoComponent;
    icon?: never;
});
/** The circle alone, filling the box it is given. For a host that sizes its own slot (a filter
    value's mark); a screen uses Avatar, which has the sizes. */
declare function AvatarFace({ name, color, src, icon: Icon, logo: Logo, colored, iconSize, className }: AvatarContent & {
    iconSize?: number;
    className?: string;
}): React.JSX.Element;
/** An avatar's tooltip: the Tooltip's settings (TooltipSettings, in tooltip.tsx), with the
    avatar's name for its text unless `children` gives another. */
type AvatarTooltip = Omit<TooltipSettings, "children"> & {
    children?: ReactNode;
};
type AvatarProps = Omit<ComponentProps<"span">, "children"> & AvatarContent & {
    /** lg 36, md 32 (the Button's md), sm 28, xs 24, xxs 20, xxxs 16. In a group, the group's. */
    size?: AvatarSize;
    /** A Status dot on the circle's edge, with a gap cut around it: every setting of the dot that
        says what it shows. Its size comes from the avatar's unless the dot names one. */
    dot?: Omit<StatusDotSpec, "halo">;
    /** The corner the dot sits toward. Top right unless set. */
    dotPlacement?: StatusDotPlacement;
    /** Shown on hover: on for the name, or the tooltip's settings (`side`, `delay`…), with
        `children` in place of the name. In a group with a tooltip, on unless set. */
    tooltip?: boolean | AvatarTooltip;
};
/** Decoration, hidden from a screen reader: the name written beside it carries the meaning. One
    that stands alone is named by its caller with `aria-label`, and is then an image. */
declare function Avatar({ name, color, src, icon, logo, colored, size, dot, dotPlacement, tooltip, className, style, "aria-label": spoken, "aria-labelledby": spokenBy, ...props }: AvatarProps): React.JSX.Element;
type AvatarGroupProps = Omit<ComponentProps<"span">, "children"> & {
    /** One size for every avatar in the group. With it come the overlap and the gap. */
    size?: AvatarSize;
    /** How many avatars are drawn before the count. Three unless set. */
    max?: number;
    /** How many there are in all, when the group is handed only the first few. The count says the rest. */
    total?: number;
    /** The avatars, each an Avatar (or an AvatarFace, for a host that hands faces in). */
    children?: ReactNode;
    /** On, each avatar shows its name on hover, and the count lists who it stands for. Or the
        tooltip's settings (`side`, `delay`…), the same for all of them. Moving along the stack, the
        tooltip slides from one to the next. */
    tooltip?: boolean | Omit<AvatarTooltip, "children">;
};
/** Avatars stacked, each over the one before it. The one behind is cut where the next sits, a
    little wider all round, with a mask: the gap is empty, so whatever fill is behind the group
    shows there (a card, a hovered row, a pressed button, dark). Its edge follows the cut, as
    strong as around the circle. After `max`, a count in a
    neutral circle the avatars' size says how many more. An avatar's Status dot stays whole in the
    stack: it is drawn over its neighbours, and they are cut around it as its own avatar is. Decoration like an Avatar: a group with no
    words beside it is named by its caller with `aria-label` ("Owners: Maya, Jonas and 3 more").
    Each avatar's place has the group's size, so a face a host hands in (AvatarFace, which fills
    its box: a filter value's marks) is stacked, cut and edged like an Avatar, and its place shows
    its name when the group has a tooltip. */
declare function AvatarGroup({ size, max, total, tooltip, children, className, style, "aria-label": spoken, "aria-labelledby": spokenBy, ...props }: AvatarGroupProps): React.JSX.Element;

type CopyButtonBase = Omit<ButtonProps, "iconStart" | "iconEnd" | "children" | "onClick" | "tooltip" | "loadingPlacement"> & {
    /** What is copied. */
    value: string;
    /** The button's name and tooltip until it is clicked, e.g. "Copy endpoint"; then "Copied". */
    label: string;
};
/** Draws it as a 20px square in the Inline code's fill, to sit beside an Inline code. It sets its own look and size, so it takes no `color`, `emphasis` or `size`. */
type Boxed = {
    boxed: true;
    color?: never;
    emphasis?: never;
    size?: never;
};
type CopyButtonProps = (CopyButtonBase & {
    boxed?: false;
}) | (Omit<CopyButtonBase, "color" | "emphasis" | "size"> & Boxed);
declare function CopyButton({ value, label: idleLabel, boxed, emphasis, size, className, ...props }: CopyButtonProps): React.JSX.Element;

type IconTooltipProps = Omit<ComponentProps<"span">, "children"> & {
    /** What the tooltip says: the text, or the text with the tooltip's settings (`side`,
     * `align`, `delay`, `variant`…). It shows at once unless `delay` says otherwise. */
    tooltip: string | TooltipSettings;
    /** The icon hovered. The info icon by default. */
    icon?: IconComponent;
    /** The icon's size in px. Inside a tab or button, the control sizes it. */
    size?: number;
    /** Names the icon and makes it reachable with the keyboard, for an icon that is not inside a control. */
    label?: string;
};
declare function IconTooltip({ tooltip, icon: Icon, size, label, className, onClick, ...props }: IconTooltipProps): React.JSX.Element;

type ChoiceSize = "md" | "sm";
type ChoiceTextProps = {
    /** The text after the control: its label. None for a control something else names. */
    children?: ReactNode;
    /** The label's weight: medium (the default) or regular, for long lists. */
    weight?: "medium" | "regular";
    /** A line of help under the label. */
    description?: ReactNode;
    /** After the label, on its line: a Badge (Preview, Recommended). */
    badge?: ReactNode;
    /** An info icon after the label: the text, or the tooltip's settings. */
    iconTooltip?: IconTooltipProps["tooltip"];
    /** The control's size and its text's: md (13px, the default) or sm (12px). Beside an sm
     * label, a badge is sm (16px); beside md, md (18px): the label's slot sets it. */
    size?: ChoiceSize;
};
type CheckboxProps = Omit<Checkbox$1.Root.Props, "children"> & ChoiceTextProps;
declare function Checkbox({ className, size, children, weight, description, badge, iconTooltip, indeterminate, ...props }: CheckboxProps): React.JSX.Element;
/** Two checkboxes or more, stacked 8px apart. Give each one a `value`; `allValues` and a
 * Checkbox with `parent` on top make a "Select all" that shows "some" when part is picked. */
declare function CheckboxGroup({ className, ...props }: CheckboxGroup$1.Props): React.JSX.Element;

type SwitchSize = "sm" | "md" | "lg";
type SwitchProps = Omit<Switch$1.Root.Props, "children"> & Omit<ChoiceTextProps, "size"> & {
    size?: SwitchSize;
};
declare function Switch({ className, size: asked, children, weight, description, badge, iconTooltip, ...props }: SwitchProps): React.JSX.Element;
/** Two switches or more, stacked 8px apart, as a CheckboxGroup stacks its boxes. Each switch is its
    own, md unless it names its size, even as a horizontal Field's control. */
declare function SwitchGroup({ className, children, ...props }: ComponentProps<"div">): React.JSX.Element;

type CardPadding = "none" | "xs" | "sm" | "md" | "lg" | "xl";
/** default: the white card. outline: the card's shape with no fill, only its 1px
    edge (in dark, the secondary neutral border). For a quiet container, like an empty state. */
type CardVariant = "default" | "outline";
/** The tones: success, destructive (the danger zone: a red edge, a red-tinted header and red text), and warning. */
type CardTone = "success" | "destructive" | "warning";
declare function Card({ className, variant, tone, clickable, render, ...props }: useRender.ComponentProps<"div"> & {
    variant?: CardVariant;
    tone?: CardTone;
    clickable?: boolean;
}): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
/** The header: its left slot is CardTitle (and CardDescription), its right slot CardAction.
    The action is centered against the title, or against the title and its description.
    The left slot takes what the action leaves, and long text wraps inside it. */
declare function CardHeader({ className, padding, children, ...props }: ComponentProps<"div"> & {
    padding?: CardPadding;
}): React.JSX.Element;
/** How many of something a card holds. The number alone (or its text, "1,000+") when the title
    names what is counted; text with its noun when the title doesn't ("5 events"), and for each of
    several counts beside one title ("3 agents", "2 identities"). As an object it also takes a
    `color` (neutral unless the tally is itself a warning: a count of denies), an `emphasis` (low
    unless the count must not be missed), a hover `title`, and a test id. */
type CardCount = number | string | {
    value: number | string;
    color?: BadgeColor;
    emphasis?: BadgeEmphasis;
    title?: string;
    "data-testid"?: string;
};
/** `icon` sits before the title; `count` (one tally or several) and `badges` (a status, a tag)
    after it. `switch` puts a switch before all of them, named by the title. `href` makes the title's
    words a link with its chevron (CardTitleLink); its count and badges then go to the header's right
    end, where the chevron never reaches them. `chevron` is for a card that is itself the link (a
    tile): the same chevron after the words, shown while the card is pointed or its link focused,
    and no link of its own, so the card stays one tab stop. */
declare function CardTitle({ className, icon: Icon, count, badges, switch: toggle, href, link, chevron, children, ...props }: ComponentProps<"div"> & {
    icon?: ComponentType<{
        className?: string;
    }>;
    count?: CardCounts;
    badges?: ReactNode;
    switch?: Omit<SwitchProps, "aria-label" | "aria-labelledby">;
    /** Where the title leads. */
    href?: string;
    /** The element that navigates there: the app's router link. An `<a>` by default. */
    link?: ElementType;
    /** The card itself is the link: the title shows the chevron and takes no link of its own. */
    chevron?: boolean;
}): React.JSX.Element;
/** The line under the title in the header; the text on the left of the footer.
    `icon` leads it: a legend's coin, a lock. */
declare function CardDescription({ className, icon: Icon, children, ...props }: ComponentProps<"div"> & {
    icon?: ComponentType<{
        className?: string;
    }>;
}): React.JSX.Element;
/** The right slot of the header or the footer: one control or several in a row. */
declare function CardAction({ className, ...props }: ComponentProps<"div">): React.JSX.Element;
/** A row of controls over the content: a search, filters, an action. Padded like the header (the
    card inset on all four sides), with the header's line under it and its 28px controls. */
declare function CardToolbar({ className, padding, children, ...props }: ComponentProps<"div"> & {
    padding?: CardPadding;
}): React.JSX.Element;
/** `scroll` puts the content in a scroll area: bound its height with a class (max-h-…). */
declare function CardContent({ className, padding, scroll, children, ...props }: ComponentProps<"div"> & {
    padding?: CardPadding;
    scroll?: boolean;
}): React.JSX.Element;
/** The footer: its left is text (CardDescription), its right CardAction. */
declare function CardFooter({ className, padding, children, ...props }: ComponentProps<"div"> & {
    padding?: CardPadding;
}): React.JSX.Element;

type CardCounts = CardCount | readonly CardCount[];

type ContentTableProps = ComponentProps<"table"> & {
    /** Applies the muted row-hover surface to every body row. */
    hoverRows?: boolean;
};
/** A native-flow table for read-only reference content. */
declare function ContentTable({ className, hoverRows, ...props }: ContentTableProps): React.JSX.Element;
declare function ContentTableHeader({ className, ...props }: ComponentProps<"thead">): React.JSX.Element;
declare function ContentTableBody({ className, ...props }: ComponentProps<"tbody">): React.JSX.Element;
declare function ContentTableRow({ className, ...props }: ComponentProps<"tr">): React.JSX.Element;
declare function ContentTableHead({ className, ...props }: ComponentProps<"th">): React.JSX.Element;
declare function ContentTableCell({ className, ...props }: ComponentProps<"td">): React.JSX.Element;

type CollapsibleProps = Collapsible$1.Root.Props;
declare function Collapsible(props: CollapsibleProps): React.JSX.Element;
type CollapsibleTriggerProps = Collapsible$1.Trigger.Props;
declare function CollapsibleTrigger(props: CollapsibleTriggerProps): React.JSX.Element;
type CollapsibleContentProps = Collapsible$1.Panel.Props;
declare function CollapsibleContent(props: CollapsibleContentProps): React.JSX.Element;

interface CodeLineMarks {
    highlightLines?: number[];
    addedLines?: number[];
    removedLines?: number[];
}
type CodeLineVariant = "default" | "added" | "removed" | "highlighted";
/** A standalone leading `$` is a terminal prompt; variables such as `$HOME` are not. */
declare function shellPromptIndex(line: string, language?: string): number;
/** Shell transcripts copy the first command without its prompt or output. */
declare function codeBlockCopyValue(source: string, language?: string): string;
/** A diff copies the resulting source rather than removed lines. */
declare function withoutRemovedLines(source: string, removedLines?: number[]): string;
/**
 * Keep read-only JSON legible without bringing an editor or a highlighter into
 * every CodeBlock consumer. The colors deliberately use the code token family
 * already shared by editable JSON and Cedar surfaces.
 */
declare function highlightJson(source: string): ReactNode;
type CodeBlockProps = ComponentProps<"div"> & {
    variant?: "default" | "destructive";
    size?: "default" | "sm";
};
declare function CodeBlock({ className, variant, size, ...props }: CodeBlockProps): React.JSX.Element;
declare function CodeBlockHeader({ className, ...props }: ComponentProps<"div">): React.JSX.Element;
declare function CodeBlockTitle({ className, ...props }: ComponentProps<"div">): React.JSX.Element;
declare function CodeBlockFilename({ className, children, ...props }: ComponentProps<"div">): React.JSX.Element;
declare function CodeBlockActions({ className, ...props }: ComponentProps<"div">): React.JSX.Element;
type CodeBlockContentProps = ComponentProps<"pre"> & CodeLineMarks & {
    language?: string;
    wrap?: boolean;
    lineNumbers?: boolean;
    startLine?: number;
    terminal?: boolean;
    maxHeight?: number;
};
declare function CodeBlockContent({ className, children, language, wrap, lineNumbers, startLine, terminal, maxHeight, highlightLines, addedLines, removedLines, style, ...props }: CodeBlockContentProps): React.JSX.Element;
declare function CodeBlockPrompt(): React.JSX.Element;
declare function CodeBlockLine({ className, variant, lineNumber, output, children, ...props }: ComponentProps<"span"> & {
    variant?: CodeLineVariant;
    lineNumber?: number;
    output?: boolean;
}): React.JSX.Element;
declare function CodeBlockFooter({ className, variant, ...props }: ComponentProps<"div"> & {
    variant?: "default" | "action";
}): React.JSX.Element;
type CodeBlockCopyButtonProps = Omit<Extract<CopyButtonProps, {
    boxed?: false;
}>, "value" | "label" | "boxed"> & {
    value: string;
    language?: string;
    label?: string;
};
declare function CodeBlockCopyButton({ value, language, label, ...props }: CodeBlockCopyButtonProps): React.JSX.Element;
declare function CodeBlockWrapButton({ wrap: wrapProp, defaultWrap, onWrapChange, onClick, className, ...props }: OmitButtonProps<"children" | "iconStart" | "iconEnd" | "loadingPlacement"> & {
    wrap?: boolean;
    defaultWrap?: boolean;
    onWrapChange?: (wrap: boolean) => void;
}): React.JSX.Element;
declare function CodeBlockFullScreenButton({ onClick, className, ...props }: OmitButtonProps<"children" | "iconStart" | "iconEnd" | "loadingPlacement">): React.JSX.Element | null;
declare function CodeBlockShowMoreButton({ hiddenLines, expanded, onExpandedChange, onClick, className, ...props }: OmitButtonProps<"iconStart" | "iconEnd" | "loadingPlacement"> & {
    hiddenLines: number;
    expanded: boolean;
    onExpandedChange: (expanded: boolean) => void;
}): React.JSX.Element;
interface CodeSnippetProps extends CodeLineMarks {
    code: string;
    language?: string;
    title?: string;
    icon?: ComponentType<{
        className?: string;
        size?: number;
    }>;
    filename?: string;
    children?: ReactNode;
    footer?: ReactNode;
    caption?: ReactNode;
    className?: string;
    variant?: "default" | "destructive";
    size?: "default" | "sm";
    wrap?: boolean;
    lineNumbers?: boolean;
    startLine?: number;
    header?: boolean;
    actions?: 0 | 1 | 2 | 3;
    /** When there is no header, reveal the action controls over the source on hover or focus. */
    floatingActions?: boolean;
    showMore?: boolean;
    maxHeight?: number;
    terminal?: boolean;
    /** The copy button's accessible name; name the snippet when a screen shows several. */
    copyLabel?: string;
    /** Lands on the outermost element, so a test can find the snippet. */
    "data-testid"?: string;
}
/** A ready-to-use code block. Use the compositional parts above when the header or actions differ. */
declare function CodeSnippet({ code, language, title, icon: Icon, filename, children, footer, caption, className, variant, size, wrap, lineNumbers, startLine, header, actions, floatingActions, showMore, maxHeight, terminal, highlightLines, addedLines, removedLines, copyLabel, "data-testid": testId, }: CodeSnippetProps): React.JSX.Element;

type PaginationProps = Omit<ComponentProps<"div">, "children"> & {
    /** The page shown, from 1. */
    page: number;
    pageSize: number;
    /** How many rows there are in all. Unknown for a list paged by cursor: leave it out and give `hasNext`. */
    total?: number;
    /** For a list with no `total`: whether there is a page after this one. Previous is on from page 2. */
    hasNext?: boolean;
    /** With it, the page and Previous / Next show, while there is more than one page. */
    onPageChange?: (page: number) => void;
    /** With it, the rows-per-page select shows, while some size on offer gives the list a second page. */
    onPageSizeChange?: (size: number) => void;
    /** The sizes the select offers: 25, 50 and 100 unless set. */
    pageSizes?: readonly number[];
    /** The count at the left ("40 total results"). */
    count?: boolean;
    /** What stands in the count's place while it has something more pressing to say (a table's
        "5 of 40 selected"). It is announced politely when it changes. */
    summary?: React.ReactNode;
    /** What follows the count, after a dot: a line about the list as a whole ("20 hidden by filters ·
        Clear filters"). Short of room it goes under the count. Drawn only while it renders something. */
    note?: React.ReactNode;
};
declare function Pagination({ page, pageSize, total, hasNext, onPageChange, onPageSizeChange, pageSizes, count: counted, summary, note, className, ...props }: PaginationProps): React.JSX.Element | null;

declare const PROGRESS_BAR_COLORS: readonly ["neutral", "primary", "success", "warning", "error", "info", "fuchsia"];
type ProgressBarColor = (typeof PROGRESS_BAR_COLORS)[number];
type ProgressBarSize = "sm" | "md" | "lg" | "xl";
type ProgressBarOrientation = "horizontal" | "vertical";
/** A part's color: the three the designer picked for parts. */
declare const PROGRESS_BAR_PART_COLORS: readonly ["success", "error", "info"];
type ProgressBarPartColor = (typeof PROGRESS_BAR_PART_COLORS)[number];
type ProgressBarPart = {
    value: number;
    color?: ProgressBarPartColor; /** Name in the optional parts tooltip. */
    label?: ReactNode;
};
/** Two or three parts. */
type ProgressBarParts = readonly [ProgressBarPart, ProgressBarPart] | readonly [ProgressBarPart, ProgressBarPart, ProgressBarPart];
type ProgressBarBase = Omit<Progress.Root.Props, "value" | "max" | "min" | "children"> & {
    size?: ProgressBarSize;
    /** Vertical fills from the bottom up. */
    orientation?: ProgressBarOrientation;
    /** A visible label before the bar. A value bar with no aria name is named from it. */
    label?: ReactNode;
    /** A visible value, aligned with the label at the bar's far edge (for example, "56%"). */
    valueLabel?: ReactNode;
    /** On a bar of parts, show a summary of every part and its value when the bar is hovered. */
    partTooltips?: boolean;
};
type ProgressBarProps = (ProgressBarBase & {
    /** One value, over a track of its color. */
    value: number;
    /** The value's color, and its track's. */
    color?: ProgressBarColor;
    /** What the value is out of. By default the value itself, so it fills the bar. */
    max?: number;
    parts?: never;
}) | (ProgressBarBase & {
    /** Two or three parts, side by side in order; they always fill the bar. */
    parts: ProgressBarParts;
    value?: never;
    color?: never;
    max?: never;
});
declare function ProgressBar({ value, color, parts, max, size, orientation, label, valueLabel, partTooltips, className, ...props }: ProgressBarProps): string | number | bigint | boolean | React.JSX.Element | Iterable<ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined;

type ProgressRingSize = "sm" | "md" | "lg";
/** Each size's diameter and stroke, px: the designer's (2026-11-18). */
declare const PROGRESS_RING_SIZES: Record<ProgressRingSize, {
    diameter: number;
    stroke: number;
}>;
/** The space between two parts, px along the ring's middle: the designer's (2026-11-18). */
declare const PROGRESS_RING_GAP = 1;
type ProgressRingBase = Omit<Progress.Root.Props, "value" | "max" | "min" | "children"> & {
    size?: ProgressRingSize;
};
type ProgressRingProps = (ProgressRingBase & {
    /** One value, over a track of its color. */
    value: number;
    /** The value's color, and its track's. */
    color?: ProgressBarColor;
    /** What the value is out of. By default the value itself, so it fills the ring. */
    max?: number;
    parts?: never;
}) | (ProgressRingBase & {
    /** Two or three parts, clockwise from the top in order; they always fill the ring. */
    parts: ProgressBarParts;
    value?: never;
    color?: never;
    max?: never;
});
declare function ProgressRing({ value, color, parts, max, size, className, style, ...props }: ProgressRingProps): React.JSX.Element;

declare function RadioGroup({ className, ...props }: RadioGroup$1.Props): React.JSX.Element;
type RadioProps = Omit<Radio$1.Root.Props, "children"> & ChoiceTextProps;
declare function Radio({ className, size, children, weight, description, badge, iconTooltip, ...props }: RadioProps): React.JSX.Element;

declare function Command({ className, ...props }: React.ComponentProps<typeof Command$1>): React.JSX.Element;
declare function CommandInput({ className, onClear, ...props }: React.ComponentProps<typeof Command$1.Input> & {
    /** Shows the Input's clear button while there is a search; the caller empties it. */
    onClear?: () => void;
}): React.JSX.Element;
declare function CommandList({ className, ...props }: React.ComponentProps<typeof Command$1.List>): React.JSX.Element;
declare function CommandEmpty({ className, ...props }: React.ComponentProps<typeof Command$1.Empty>): React.JSX.Element;
declare function CommandGroup({ className, ...props }: React.ComponentProps<typeof Command$1.Group>): React.JSX.Element;
declare function CommandSeparator({ className, ...props }: React.ComponentProps<typeof Command$1.Separator>): React.JSX.Element;
declare function CommandItem({ className, children, ...props }: React.ComponentProps<typeof Command$1.Item>): React.JSX.Element;
declare function CommandShortcut({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;

declare function Popover({ ...props }: Popover$1.Root.Props): React.JSX.Element;
declare function PopoverTrigger({ ...props }: Popover$1.Trigger.Props): React.JSX.Element;
declare function PopoverContent({ className, align, alignOffset, side, sideOffset, ...props }: Popover$1.Popup.Props & Pick<Popover$1.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">): React.JSX.Element;
declare function PopoverHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function PopoverTitle({ className, ...props }: Popover$1.Title.Props): React.JSX.Element;
declare function PopoverDescription({ className, ...props }: Popover$1.Description.Props): React.JSX.Element;

/** The trigger of a searchable picker (a Popover holding a Command). It wears the Select's
    trigger, chevron included, so a picker and a Select side by side are one control.
    role=combobox takes no name from its content: pass an aria-label, or an id a <label>
    points at. */
declare function ComboboxTrigger({ open, size: asked, className, children, ...props }: Omit<ComponentProps<typeof PopoverTrigger>, "className"> & {
    open: boolean;
    /** The Select trigger's sizes: md 32, sm 28, xs 24, xxs 20. */
    size?: ChromeSize;
    className?: string;
}): React.JSX.Element;

/** The icon's box the Loader sits in, in px. 14 is the product's icon size; 10 is the dots' own window. */
type LoaderSize = 10 | 12 | 14 | 16;
/** The Loader, for work in progress with no known end: three columns of two 2px dots in a 10px
    window, rising and dropping one column after another. It needs nothing passed. It sits in an
    icon's box (14px unless `size` says another), so it can take an icon's place and nothing beside
    it moves; the dots themselves are one size. It draws in the color of the text around it
    (`currentColor`). It says "Loading" by itself (`role="status"`); inside a control that already
    says so, pass `aria-hidden`. */
declare function Loader({ size, className, ...props }: Omit<ComponentProps<"span">, "children"> & {
    size?: LoaderSize;
}): React.JSX.Element;

/** A value at a moment: when its bucket starts (ms), and one value per series. null: nothing was
    measured there, which is not zero; the line stops and starts again. */
type MetricCardPoint = {
    at: number;
    values: readonly (number | null | undefined)[];
};

/** One line: its name in the legend and the tooltip; its color, one of the design system's named
    colors (the Status dot's), and that color's strength in percent (100 unless given: the color
    mixed with the card's fill, a lighter line of the same hue); and its own amount, written under
    its name in the legend. A series that names no color takes the info blue at 100, 70, 45, 20 by
    its place. `valueHint` is the whole form of a `value` the screen shortened itself. */
type MetricCardSeries = {
    label: string;
    color?: StatusDotColor;
    strength?: number;
    value?: number | string;
    valueHint?: string;
};
type MetricCardOwnProps = {
    /** What the number counts ("Tool calls"). One line; cut with its whole text in a tooltip. */
    title: string;
    /** What the title means, in a sentence: said by a small (i) after the title, with its own
        tooltip and its own tab stop. Never a hint on the title itself, which may be a link, and
        never part of that link. */
    titleHint?: string;
    /** The page that breaks the number down: the title is then a link to it, its word and its
        chevron. The chevron shows only while the card is pointed or the title holds the keyboard's
        focus (always where nothing hovers), between the word and the (i), which slides aside for it. */
    titleHref?: string;
    /** What renders the title's link, given its `href`: an "a" unless set. The dashboard passes its
        scoped link, as the Table takes one in `rowLink`. */
    titleLink?: ElementType;
    /** The number. A number is written by the card: whole under 100,000, compact from there ("4.8M")
        with the whole one in a Hint. Text is shown as the screen wrote it ("~$38.20"). */
    value: number | string;
    /** The whole form of a `value` the screen shortened itself: the value is then a Hint. */
    valueHint?: string;
    /** The lines, one to four. Left out: one line, named by the title, in the info blue. */
    series?: readonly MetricCardSeries[];
    /** The points, oldest first: when each one's bucket starts (ms) and one value per series. null
        is a value nobody measured; the line stops there. */
    data: readonly MetricCardPoint[];
    /** How values are written, Intl's (a currency, a percent, a unit): the card's number, the scale
        and the tooltip. */
    format?: Intl.NumberFormatOptions;
    /** How a value is written where Intl's options cannot say it (an estimate's "~"): in the
        tooltip, and on the scale. There it stands in for `format`. */
    write?: MetricCardWrite;
    /** The scale: its values at the right, each on its line. On unless set. */
    yAxis?: boolean;
    /** The numbers shown are a range's that is being replaced: the number, the legend's amounts and
        the plot dim until the new ones arrive. The title stays. */
    pending?: boolean;
    /** Nothing has arrived yet (the first read): the card looks as it does with nothing measured (no
        number, no legend, the wave), and the pill at its middle says "Loading data" after the Loader.
        The card keeps its size. */
    loading?: boolean;
};
type MetricCardWrite = {
    value: (value: number) => string;
    scale: (value: number) => string;
};
type MetricCardProps = Omit<ComponentProps<"div">, "children" | "title"> & MetricCardOwnProps;
declare function MetricCard({ title, titleHint, titleHref, titleLink: TitleLink, value, valueHint, series, data, format, write, yAxis: axis, pending, loading, className, ...props }: MetricCardProps): React.JSX.Element;

/** Any icon that takes a class: an SDS icon, or one of the dashboard's resource icons. */
type EmptyStateIcon = ComponentType<{
    className?: string;
    "aria-hidden"?: boolean | "true" | "false";
}>;
/** One of the state's buttons. It is the ds Button at the state's size (sm, 28px), and takes the
    Button's own props for what it shows, and a `variant` of its own (primary or secondary: never a link), an icon
    at either end, a tooltip, `disabled`. What it does is one of three: it runs `onClick` (`loading`
    while that work is in progress); with `href` it is a link out of the dashboard (the docs),
    opened in a new tab, with no icon unless it names one; with `render`
    it is a link to another page of the dashboard: the element is the link (a ScopedLink), so it stays an anchor. */
type EmptyStateAction = {
    label: string;
    /** The first button is primary and the second secondary unless one says otherwise. */
    variant?: "primary" | "secondary";
} & Pick<ButtonProps, "iconStart" | "iconEnd" | "tooltip" | "disabled"> & ({
    onClick: () => void;
    loading?: boolean;
    href?: never;
    render?: never;
} | {
    href: string;
    onClick?: never;
    loading?: never;
    render?: never;
} | {
    render: ReactElement;
    onClick?: never;
    loading?: never;
    href?: never;
});
type EmptyStateProps = {
    /** Drawn at 20px in the muted text color. */
    icon?: EmptyStateIcon;
    /** The state's name. Shown unless `showHeading` is false; hidden, a screen reader still reads it. */
    heading: string;
    /** False hides the heading from sight and keeps it as the state's name: the description is then
        the one line, over the buttons. */
    showHeading?: boolean;
    description?: ReactNode;
    /** The first button: primary unless it says `variant="secondary"`. */
    action?: EmptyStateAction;
    /** The second button: secondary unless it says otherwise. Alone, the state's one quiet action. */
    secondaryAction?: EmptyStateAction;
    /** Takes the height its container leaves and centers itself in it. The container is a flex column. */
    fill?: boolean;
    className?: string;
};
declare function EmptyState({ icon: Icon, heading, showHeading, description, action, secondaryAction, fill, className }: EmptyStateProps): React.JSX.Element;

type FieldProps = Omit<ComponentProps<typeof Field$1.Root>, "title" | "children"> & {
    /** vertical: the title over the control. horizontal: the title beside the control; under
     * 416px wide it stacks like vertical. Inside a FieldGroup, the group's. */
    orientation?: "vertical" | "horizontal";
    /** How much of a horizontal field the control takes: half, or two thirds. */
    valueColumn?: "half" | "two-thirds";
    /** Names the control. */
    title: ReactNode;
    /** A line of help under the title. */
    description?: ReactNode;
    /** An info icon after the title that explains it on hover or focus (IconTooltip): the
     * text, or TooltipContent's props. */
    iconTooltip?: IconTooltipProps["tooltip"];
    /** Marks the field as one that can be left empty: an Optional badge beside the title. */
    optional?: boolean;
    /** Beside the title, after the Optional badge: a Badge of the field's own (Required, a
     * scope, Preview). */
    badge?: ReactNode;
    /** What is wrong, under the control. While set, the control is marked invalid. */
    error?: ReactNode;
    /** The id the title is a label for, or null when it names no control. Leave it out for a
     * single Input, Textarea or Select: the field finds it. Given, the field is plain markup:
     * nothing is named, described or marked invalid for you. */
    htmlFor?: string | null;
    /** The control: an Input, a Textarea, a Select, or checkboxes, switches or radios with their
     * own text. Beside the title when horizontal, under the description when vertical. */
    children?: ReactNode;
};
declare function Field({ orientation: asked, valueColumn, title, description, iconTooltip, optional, badge, error, htmlFor, children, className, ...props }: FieldProps): React.JSX.Element;

type FieldGroupProps = Omit<ComponentProps<"div">, "title" | "children"> & {
    /** vertical: the Fields stacked under the title. horizontal: setting rows, each Field's
     * title beside its control, a rule between them. */
    orientation?: "vertical" | "horizontal";
    /** Names the group. Omit it when the surrounding form already provides the context. */
    title?: ReactNode;
    /** A line of help under the title. */
    description?: ReactNode;
    /** An info icon after the title that explains the group on hover or focus: the text, or
     * TooltipContent's props. */
    iconTooltip?: IconTooltipProps["tooltip"];
    /** After the title, on its line: one Badge or several. */
    badge?: ReactNode;
    /** A switch before the title that turns the group on or off, named by the title. md
     * unless it names its size. */
    switch?: Omit<SwitchProps, "aria-label" | "aria-labelledby">;
    /** While the switch is off, the Fields dim and can't be used (disable), or hide. */
    off?: "disable" | "hide";
    /** The Fields. None for a group that is its title and switch alone while it has nothing to show. */
    children?: ReactNode;
};
declare function FieldGroup({ orientation, title, description, iconTooltip, badge, switch: toggle, off, children, className, ...props }: FieldGroupProps): React.JSX.Element;

/** The context needed to insert a node into a particular connection. */
type FlowStepTarget = {
    id: string;
    source: string;
    target: string;
    sourceHandle: string | null | undefined;
    targetHandle: string | null | undefined;
};
/** Data for `FlowAddStepEdge`; the consuming surface owns the actual node and edge mutation. */
type FlowAddStepEdgeData = {
    label?: string;
    disabled?: boolean;
    onAddStep?: (target: FlowStepTarget) => void;
};
type FlowAddStepEdgeType = Edge<FlowAddStepEdgeData, "flow-add-step">;
type FlowProps<NodeType extends Node = Node, EdgeType extends Edge = Edge> = Omit<ReactFlowProps<NodeType, EdgeType>, "children" | "className"> & {
    children?: ReactNode;
    className?: string;
    /** Viewport controls are visible by default; pass false when a surface owns them. */
    toolbar?: boolean;
    /** A quiet dot grid is on by default; pass false when the surface supplies its own background. */
    background?: boolean;
    /** Off by default because a small, linear escalation is already fully legible. */
    minimap?: boolean;
    /** Reapply the consuming surface's deterministic node layout. */
    onRearrange?: () => void;
};
/**
 * Dome's shared React Flow canvas. Domain surfaces supply their own nodes, edges,
 * persistence, and inspector; this component supplies the consistent canvas chrome,
 * pan-first interaction defaults, viewport controls, and token-aware graph treatment.
 */
declare function Flow<NodeType extends Node = Node, EdgeType extends Edge = Edge>(props: FlowProps<NodeType, EdgeType>): React.JSX.Element;
/** A crisp, zoom-aware routed edge adapted from ReUI Flow 3's canvas treatment. */
declare function FlowEdge({ data, id, markerEnd, sourcePosition, sourceX, sourceY, selected, style, targetPosition, targetX, targetY, interactionWidth, }: EdgeProps): React.JSX.Element;
/** A compact, token-aware card that custom React Flow node renderers can compose. */
declare function FlowNode({ icon: Icon, eyebrow, title, description, meta, action, selected, selectionTone, children, className, style, ...props }: Omit<ComponentProps<typeof Card>, "children" | "title"> & {
    icon?: IconComponent;
    eyebrow?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    meta?: ReactNode;
    action?: ReactNode;
    selected?: boolean;
    /** The selection edge follows the domain outcome when one is meaningful. */
    selectionTone?: "primary" | "success" | "error";
    children?: ReactNode;
}): React.JSX.Element;
/**
 * A connector affordance inspired by ReUI's Flow blocks. It never invents a
 * domain step: the caller receives the exact connection and decides what to add.
 */
declare function FlowAddStepEdge({ id, source, target, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, sourceHandleId, targetHandleId, markerEnd, style, interactionWidth, data, }: EdgeProps<FlowAddStepEdgeType>): React.JSX.Element;

/** A color in OKLCH: lightness 0 to 1, chroma from 0 (about 0.37 at most in P3), hue in degrees. */
type Oklch = {
    l: number;
    c: number;
    h: number;
};

/** A token, its opacity, and, once moved in the Picker, the color it was moved to. */
type TokenColor = {
    /** The token, as the tokens name it: a stop of the scales ("green-800") or a semantic token ("link"). */
    token: string;
    /** Opacity, 0 to 100. 100 unless set. */
    opacity?: number;
    /** Moved in the Picker: its lightness and chroma, its hue kept (the token's, or a typed hex's own).
        Absent, the token itself. */
    custom?: Oklch;
};
type ColorPickerProps = {
    /** The color. With `onValueChange`, the picker is controlled. */
    value?: TokenColor;
    /** The color it starts on when it holds its own. */
    defaultValue?: TokenColor;
    onValueChange?: (value: TokenColor) => void;
    /** The trigger's edge the popover lines up with: its start (the default), or its end for a trigger
        at a row's right end (the Tune panel's), whose end stays put when a longer name widens it. */
    align?: "start" | "end";
    className?: string;
};
/** The color as CSS, its opacity included: the token itself while it is the token. */
declare function tokenColorCss(value: TokenColor): string;
declare function ColorPicker({ value: controlled, defaultValue, onValueChange, align, className }: ColorPickerProps): React.JSX.Element;

type AnimatedIcon = ComponentType<{
    className?: string;
}>;
/** An icon's name ("ArrowRight", "ArrowRightFill"), or "none". */
type IconPickerValue = "none" | (string & {});
/** The icon for a name from any of the picker's sets: a stroke or fill icon, a brand's logo, or an
    animated icon (as an icon, `animatedIcon`), so whatever takes an icon takes any of them. Undefined
    for "none" or an unknown name. */
declare const iconByName: (name: IconPickerValue) => IconComponent | undefined;
/** The animated icon for an export name ("AnimatedRobot"), or undefined for any other name. */
declare const animatedIconByName: (name: IconPickerValue) => AnimatedIcon | undefined;
/** The brand logo for an export name ("AnthropicLogo"), or undefined for any other name. */
declare const logoByName: (name: IconPickerValue) => LogoComponent | undefined;
/** The sizes the grid draws its icons at. */
declare const ICON_PICKER_ICON_SIZES: readonly [14, 16, 24];
type IconPickerIconSize = (typeof ICON_PICKER_ICON_SIZES)[number];
type IconPickerProps = {
    value: IconPickerValue;
    onValueChange: (name: IconPickerValue) => void;
    /** Names the trigger for screen readers. */
    "aria-label": string;
    /** The trigger's size, as the Select's. */
    size?: ChromeSize;
    /** The trigger shows the icon and the chevron, not the name. */
    iconOnly?: boolean;
    /** Offers the brand logos too (ds/logos), as the last set. */
    logos?: boolean;
    /** Offers the animated icons too, as their own set after Fill. */
    animated?: boolean;
    /** The size the grid opens at, 16 unless set; the person can change it with the size's tabs,
        and their choice holds for as long as the picker is on the page. */
    defaultIconSize?: IconPickerIconSize;
    side?: ComponentProps<typeof PopoverContent>["side"];
    align?: ComponentProps<typeof PopoverContent>["align"];
    className?: string;
};
declare function IconPicker({ value, onValueChange, size, iconOnly, logos, animated, defaultIconSize, side, align, className, ...props }: IconPickerProps): React.JSX.Element;

type InlineCodeProps = ComponentProps<"code"> & {
    /** One line in the Kbd's 20px box, cut with "…" where its room ends; the whole value in a tooltip only when it is cut. */
    truncate?: boolean;
    /** The value in the secondary text color (--neutral-fg-secondary), the color of a table's values:
        for a code inside a table cell. Off, the full text color. */
    secondary?: boolean;
    /** Off, the box holds text that is not code (a figure, a name in a sentence): the typeface, the
        size and the weight of the text around it, in a `<span>`. On unless set. */
    mono?: boolean;
};
declare function InlineCode({ className, truncate, secondary, mono, children, style, ...props }: InlineCodeProps): React.JSX.Element;

type InputSize = "lg" | ChromeSize;
type InputProps = Omit<ComponentProps<typeof Input$1>, "size"> & {
    /** The control height: lg 36, then the Button's md 32 (the default), sm 28, xs 24, xxs 20. */
    size?: InputSize;
    /** An icon before the text: a search field's magnifier. */
    iconStart?: IconComponent;
    /** A word before the text, inside the box: Priority, Value. */
    textStart?: string;
    /** A word after the text, inside the box: a unit (seconds, turns, minutes). */
    textEnd?: string;
    /** Shows a button that empties the field while it holds a value. */
    onClear?: () => void;
    /** The clear button's own props, over its default: a gray link, the X, no label.
     * Its icons keep the size the input gives them whatever its `size`. */
    clearButton?: Partial<Omit<ButtonProps, "loadingPlacement">>;
    /** For a secret: an eye, a gray link, that shows and hides the value. A toggle: pressed while shown. */
    revealable?: boolean;
    /** Shows a button that copies the value; it turns into a check for a moment once copied.
     * It works on a disabled field too, the way a value shown to be copied is given. */
    copyable?: boolean;
    /** What the value is called, in the eye's and the copy button's names: "token" makes
     * "Show token" and "Copy token". Without it they are "Show value" and "Copy". */
    valueName?: string;
};
declare function Input({ className, type, size: asked, iconStart: Start, textStart, textEnd, onClear, clearButton, revealable, copyable, valueName, ...props }: InputProps): React.JSX.Element;

/** A key or a shortcut (⌘K, ESC): the sidebar's search, the command palette's hints, a menu row's
    shortcut. Its look is its own, so every one of them is the same Kbd. md is 20px tall at 11px;
    sm, for a small menu's rows, 16px at 10px. */
declare function Kbd({ size, className, ...props }: React.ComponentProps<"kbd"> & {
    size?: "md" | "sm";
}): React.JSX.Element;
/** Several keys of one shortcut, each in its own Kbd: a combination (⌘ ⇧ P) or a sequence
    (G then P), with any word between them ("then", "or") as plain text in the group. The keys
    sit 4px apart. It is a <kbd> around <kbd>s, which is how HTML writes a shortcut made of keys. */
declare function KbdGroup({ className, ...props }: React.ComponentProps<"kbd">): React.JSX.Element;

/** The shape of a ScrollArea's fade from the edge in, by how much it hides: soft (linear) brings the
    content in evenly, so the most of it shows; strong (cubic-in, the default) keeps it faint near the
    edge and brings it in fast; medium (sine-in) sits between the two. */
type ScrollAreaFadeCurve = "soft" | "medium" | "strong";

type ScrollAreaScrollbar = "always" | "hover";
/** The thumb's thickness: sm (3px), menus, the Select and sidebars; lg (6px), a page's main content. */
type ScrollAreaScrollSize = "sm" | "lg";
/** The fades' length, on its own axis: a named size, xs (20px), menus and the Select; sm (30px),
    sidebars; md (40px); lg (60px, the default), a page's main content; or a length in px. */
type ScrollAreaFadeSize = "xs" | "sm" | "md" | "lg" | number;
/** How far the thumb sits in from the edge it runs along and from its ends: sm (2px, the default),
    menus, the Select and sidebars; md (4px), a modal's body; lg (6px), at a window's edge and a
    page's main content. */
type ScrollAreaInset = "sm" | "md" | "lg";
type ScrollAreaOrientation = "vertical" | "horizontal" | "both";
/** What a component holding a ScrollArea passes on to it, as its `scrollArea` prop (a table's
    rows): the thumb's thickness and inset, the fades' length, curve and blur, and when the thumb
    shows. Each is the ScrollArea's prop of that name. */
type ScrollAreaSettings = {
    scrollSize?: ScrollAreaScrollSize;
    inset?: ScrollAreaInset;
    /** The fades at the edges, on or off. */
    fade?: boolean;
    /** Which edges fade, where it differs from `orientation`: a box that scrolls both ways can fade
        only its sideways edges (`horizontal`), as a table that scrolls sideways does. */
    fadeOrientation?: ScrollAreaOrientation;
    fadeSize?: ScrollAreaFadeSize;
    fadeCurve?: ScrollAreaFadeCurve;
    /** How much the fade hides at the very edge, 0 to 1: 1 (the default) hides it all; less leaves
        that much of the content showing there, so what runs on still reads as there. */
    fadeCover?: number;
    fadeBlur?: boolean;
    scrollbar?: ScrollAreaScrollbar;
    /** true, a storage key, or false to turn off a reveal the component has by default. */
    revealUntilScrolled?: boolean | string;
};
/** A scrolling box whose scrollbars float over its edges and take no room. Its look is the
    scroll-area tokens (the thumb's color and its hover color, its thickness at each `scrollSize`,
    its inset at each `inset`, the fades' length at each `fadeSize` and their shape, its radius), so
    every menu, Select and list scrolls alike.
    - `scrollSize`: the thumb's thickness, sm (3px) or lg (6px). `inset`, on its own axis: how far in
      the thumb sits, sm (2px, the default), md (4px) or lg (6px). Sidebars are sm × sm, a right-hand
      bar at the window's edge sm × lg, a page's main content lg × lg, a modal's body lg × md; menus
      and the Select keep the defaults.
    - `orientation`: a scrollbar on the right (vertical), along the bottom (horizontal), or both,
      each set in by `inset` from its edge.
    - `scrollbar`: a thumb whenever the box overflows (always), or only under the pointer and while
      scrolling (hover). Under the pointer the thumb takes its hover color; it keeps its width.
    - `revealUntilScrolled`: the thumb shows whenever the box overflows until it is scrolled, so
      nobody misses that there is more; after that, as `hover`. true: until this box is scrolled,
      and again each time it is shown (a new visit, a reload). A storage key: until this browser
      has scrolled a box under that key, once and for good. It decides in place of `scrollbar`;
      false is off (`scrollbar` decides).
    - `fade`: the content fades toward an edge with more beyond it, top and bottom or left and right;
      `fadeSize`, independent of the thumb, how far: xs (20px), sm (30px), md (40px), lg (60px, the
      default) or a length in px. `fadeCurve`, its shape from the edge in, by how much it hides: soft
      (linear), in evenly, so the most of the content shows; strong (cubic-in, the default), faint
      near the edge then in fast; medium (sine-in), between the two. `fadeCover`, how much it hides
      at the very edge: all of it (1, the default), or less, so what runs on still reads as there.
    - `fadeBlur`: the fades also blur what they cover, in bands that follow the fade's curve: the
      most at the edge (`--scroll-area-fade-blur`), none where the content shows in full. Off by
      default: each band is a backdrop filter, redrawn on every scroll frame.
    - `cutMidRow`: a list that overflows is trimmed so two thirds of its last visible row show
      (`SCROLL_AREA_CUT_SHARE`), enough to read through the cover; `cutMidRowFallback` (px) holds
      until the rows can be measured. `cutShare` is how much of that row shows where it is another
      share, and `cutRows` what a row is, as a selector, where the rows are not a menu's.
    - `viewport`: another part is the scrolling element (a menu's or a Select's list), so its own
      scrolling keeps working: the Select lines the picked row up with the trigger, and both scroll
      a row the keyboard reaches into view. The list moves its highlight with the keys, so the box
      takes no focus.
    - Pinned content: mark anything that stays put while the content scrolls (a sticky bar, a
      floating control) with `data-scroll-area-pin`. The fades and the blur leave its box uncovered,
      wherever it sits, so it always reads above them. A full-width bar pinned at an edge becomes
      that edge's cover; a control floating over the content is cut out alone. A header row the
      rows scroll under is `data-scroll-area-pin="header"` (a pinned last row, `"footer"`): the top
      (bottom) fade starts after it, at its full length, over the rows only.
    - `focusable`: the box takes the keyboard's focus while it overflows, with a ring, so its
      content scrolls with the keys even when nothing in it takes focus (a modal's text). Off by
      default: a menu moves its highlight with the keys, and a table's rows are reached one by one.
    - `viewportClassName` styles the scrolling element; `contentClassName` the box around the
      children, which lays them out. Base UI measures the overflow again whenever that box changes
      size, so new content (a page swapped in under a layout's column) never keeps the old thumb
      and fades. */
declare function ScrollArea({ className, viewport, viewportClassName, contentClassName, scrollSize, inset, orientation, scrollbar, fade, fadeOrientation, fadeSize, fadeCurve, fadeCover, fadeBlur, cutMidRow, cutMidRowFallback, cutShare, cutRows, revealUntilScrolled: reveal, scrollbarX, focusable, style, children, ...props }: ScrollArea$1.Root.Props & {
    viewport?: React.ReactElement;
    viewportClassName?: string;
    contentClassName?: string;
    scrollSize?: ScrollAreaScrollSize;
    inset?: ScrollAreaInset;
    orientation?: ScrollAreaOrientation;
    scrollbar?: ScrollAreaScrollbar;
    fade?: boolean;
    fadeOrientation?: ScrollAreaOrientation;
    fadeSize?: ScrollAreaFadeSize;
    fadeCurve?: ScrollAreaFadeCurve;
    fadeCover?: number;
    fadeBlur?: boolean;
    cutMidRow?: boolean;
    cutMidRowFallback?: number;
    cutShare?: number;
    cutRows?: string;
    revealUntilScrolled?: boolean | string;
    /** The sideways thumb's own rule, where it differs from the other's: a box whose content already
        says there is more that way (a table ending inside a column) shows it under the pointer only. */
    scrollbarX?: ScrollAreaScrollbar;
    focusable?: boolean;
}): React.JSX.Element;
/** The Scroll area's named setups, for a component that holds one: what it passes, by name. */
declare const SCROLL_AREA_PRESETS: {
    /** The cover over rows that run on past an edge, a table's and a menu's or a Select's list alike:
        the short fade (20px), linear, hiding 80% at the very edge, so a cut column, the cut last row
        and the rows past them still read as there. */
    readonly cover: {
        readonly fadeSize: "xs";
        readonly fadeCurve: "soft";
        readonly fadeCover: 0.8;
    };
};

type ModalSize = "sm" | "md" | "lg";
/** Draws the modals inside it in place, in `container`: open, with no cover, taking no focus. For a
    picture of a modal beside the page (the catalog's). */
declare function ModalPreview({ container, children }: {
    container: HTMLElement | null;
    children: ReactNode;
}): React.JSX.Element;
declare function Modal(props: Dialog.Root.Props): React.JSX.Element;
declare function ModalTrigger(props: Dialog.Trigger.Props): React.JSX.Element;
/** Closes the modal: `render` a Button to make it the footer's neutral button. */
declare function ModalClose(props: Dialog.Close.Props): React.JSX.Element;
/** The modal's box, over the cover. `size` is its width; `close` adds the ghost X over the header's
    top right corner. */
declare function ModalContent({ className, size, close, children, ref, ...props }: Dialog.Popup.Props & {
    size?: ModalSize;
    close?: boolean;
    ref?: Ref<HTMLDivElement>;
}): React.JSX.Element;
/** The Card's header: `ModalTitle`, and `ModalDescription` under it. Beside the modal's X it keeps
    its text clear of it. */
declare function ModalHeader({ className, ...props }: ComponentProps<typeof CardHeader>): React.JSX.Element;
/** The Card's title, as the modal's name: an `icon` before it, `badges` after it. */
declare function ModalTitle({ children, ...props }: Omit<ComponentProps<typeof CardTitle>, "switch" | "count">): React.JSX.Element;
/** The Card's description, under the title: what the modal is for. */
declare function ModalDescription({ id, ...props }: ComponentProps<typeof CardDescription>): React.JSX.Element;
/** The body's scroll area, where its `scrollArea` doesn't say otherwise: the wide thumb 4px in,
    shown under the pointer or while it scrolls, and the Scroll area's cover (linear, hiding 80% at
    the very edge) over each edge the content runs on past, 30px long where a table's is 20. An
    edge shows it only while there is content beyond it: the sides of a body that does not scroll
    sideways never do. */
declare const MODAL_SCROLL_AREA: {
    readonly fadeSize: "sm";
    readonly fadeBlur: false;
    readonly scrollbar: "hover";
    readonly revealUntilScrolled: false;
    readonly fadeCurve: "soft";
    readonly fadeCover: 0.8;
    readonly scrollSize: "lg";
    readonly inset: "md";
    readonly fade: true;
    readonly fadeOrientation: "both";
};
/** How much of the last row in view shows where a body overflows: the share every cut list takes
    (two thirds), so a body and a menu are cut alike. */
declare const MODAL_CUT_SHARE: number;
/** What the modal holds, in sections. It pads nothing: a section pads itself, and content that
    brings its own padding (a table, setting rows) goes in as it is. When the content is taller
    than the modal's height (the window's, or its max height), or wider than the modal, the body scrolls in the ds
    ScrollArea: `scrollArea` sets that area's look over the Modal's own (`MODAL_SCROLL_AREA`).
    `cutRow` is how much of the last row in view shows where the body overflows, a fraction from 0
    to 1 (two thirds; a Field's parts and a table's rows are rows, running text is not), or false
    to end where it ends. Its other props go to the content, not to the box that scrolls. */
declare function ModalBody({ scrollArea, cutRow, orientation, className, ...props }: Omit<ComponentProps<typeof CardContent>, "scroll" | "padding"> & {
    scrollArea?: ScrollAreaSettings;
    cutRow?: number | false;
    /** Text and forms can opt out of the body's horizontal scrollbar. */
    orientation?: "vertical" | "both";
}): React.JSX.Element;
/** What a section ends with: a control (an input, a button, anything with a box of its own) or text. */
type ModalSectionEnd = "control" | "text";
/** The line under a section: from edge to edge, or 16px in from each side. */
type ModalSectionLine = "full" | "inset";
/** One group of what a modal holds: a `title` (label-1, a step over a field's title), a
    `description`, then what it holds, 16px apart: fields, any number of Field groups, a paragraph
    or an alert between two of them. It pads itself by what it holds, with nothing to set: above,
    12px over text and 16px (the card inset, its sides') over a box; under, 12px after text and
    16px after anything else. `ends` forces the bottom where it guesses wrong.
    `line` draws a line under it, before the next section: `full` or `inset`. The last section
    draws none, whatever it is told: the footer has its own. */
declare function ModalSection({ title, description, ends, line, className, children, ...props }: Omit<ComponentProps<"section">, "title"> & {
    title?: ReactNode;
    description?: ReactNode;
    ends?: ModalSectionEnd;
    line?: ModalSectionLine;
}): React.JSX.Element;
/** The Card's footer, for three buttons at most: the last two at the right (the neutral button,
    then the main one), and a third, written first, at the left. Too narrow for them, its buttons
    narrow and cut their labels. */
declare function ModalFooter({ className, ...props }: ComponentProps<typeof CardFooter>): React.JSX.Element;
type ModalConfirmationProps = {
    open: boolean;
    /** Called when it asks to close: the no, the Escape key. Its second argument says which (Base UI's). */
    onOpenChange: NonNullable<AlertDialog.Root.Props["onOpenChange"]>;
    /** The question. */
    title: ReactNode;
    /** What a yes does, in a sentence. */
    description?: ReactNode;
    /** A preset for the yes: it destroys something, so it is the error color. */
    destructive?: boolean;
    /** The yes. "Confirm" unless it says otherwise. */
    confirmLabel?: string;
    /** The no. "Cancel" unless it says otherwise. It closes the confirmation. */
    cancelLabel?: string;
    /** The yes is a Button: its own props, over the preset. An icon, another emphasis, `loading`
        while its request runs. */
    confirmButton?: ButtonPresetProps;
    /** The no is a Button too: its own props, over the preset. `disabled` while the yes is at work. */
    cancelButton?: ButtonPresetProps;
    /** Runs on a yes. The confirmation stays open: the screen closes it when the work is done. */
    onConfirm: () => void;
    /** A form the answer needs (a choice, a picker, what to copy; 2 or 3 fields at most, else a Modal),
        between the sentence and the buttons. With it the confirmation takes the Modal's frame: a line
        under the header, the form as one section of the body, a line over the buttons. */
    children?: ReactNode;
    /** false: no Cancel, the yes alone and full width (a result: Done). */
    cancel?: boolean;
};
/** A question with a yes and a no: a title, a description and two buttons that share the width.
    The no comes first, so the focus lands on it. Both are Buttons: `destructive` and the two labels
    are presets, and `confirmButton` and `cancelButton` pass the Button's own props over them. The
    confirmation has no state of its own for a yes at work: that is the Button's `loading`.
    With `children` (a form) it draws the Modal's frame around them, lines on; without, no line. */
declare function ModalConfirmation({ title, description, destructive, confirmLabel, cancelLabel, confirmButton, cancelButton, onConfirm, children, cancel: withCancel, ...props }: ModalConfirmationProps): React.JSX.Element;

type DropdownMenuItemSize = "md" | "sm";
/** A menu fits its longest row unless it sets one of these: 240 for lists of
    names that vary in length, 320 for rows with long descriptions. */
type DropdownMenuWidth = 240 | 320;
/** The heights past which a long menu's rows scroll: 160 for a short list, 320 for a long one. The
    rows are trimmed under it so two thirds of the last one show. */
type DropdownMenuMaxHeight = 160 | 320;
/** A menu this long or longer gets a search: `search={rows.length >= DROPDOWN_MENU_SEARCH_MIN}`.
    The menu can't decide alone, because the search moves focus into its field
    before any row has mounted. */
declare const DROPDOWN_MENU_SEARCH_MIN = 8;
/** What the field at a `search` menu's top is told beyond its placeholder: the input's own props
    (`inputMode`, a key handler). For a menu whose field is where a value is typed, not a search. */
type DropdownMenuSearchInput = Omit<React.ComponentProps<typeof Menu.Input>, "placeholder" | "aria-label" | "className">;
/** What a search can be told: its query (`value`, `onValueChange`), whether the first match is
    highlighted as one types (`autoHighlight`), its own `filter`. Base UI's, passed through. */
type DropdownMenuSearchOptions = Omit<Menu.FilterProvider.Props, "children">;
declare function DropdownMenu({ search, searchPlaceholder, searchOptions, searchIcon, searchInput, searchPlacement, ...props }: Menu.Root.Props & {
    /** An input at the top of the menu that filters the rows by their text. */
    search?: boolean;
    searchPlaceholder?: string;
    searchOptions?: DropdownMenuSearchOptions;
    /** The field's icon: the magnifying glass, or null for none (a field a value is typed in:
        `searchOptions.filter` null then keeps every row, and `searchInput` sets the input). */
    searchIcon?: IconComponent | null;
    searchInput?: DropdownMenuSearchInput;
    /** Where the field sits: on the menu's top edge (start), or on its bottom edge, under the
        rows (end): for a value typed after a choice made in the rows above it. */
    searchPlacement?: "start" | "end";
}): React.JSX.Element;
declare function DropdownMenuTrigger({ ...props }: Menu.Trigger.Props): React.JSX.Element;
declare function DropdownMenuContent({ align, alignOffset, side, sideOffset, size: sizeProp, width, maxHeight, container, collisionAvoidance, anchor, className, style, children, ...props }: Menu.Popup.Props & 
/** `collisionAvoidance`: what the menu does when it doesn't fit beside its trigger; by default it
    flips to the other side. `{ side: "none", align: "none" }` keeps it where it was asked.
    `anchor`: what it is placed against instead of its trigger (a submenu beside its whole menu). */
Pick<Menu.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "collisionAvoidance" | "anchor"> & {
    /** md: rows 28 tall at 13px. sm: 24 at 12px. A submenu takes its menu's. */
    size?: DropdownMenuItemSize;
    /** A fixed width in px (240 or 320); by default the menu is as wide as its longest row. */
    width?: DropdownMenuWidth;
    /** The tallest the menu grows before its rows scroll (160 or 320); never past the room on screen.
        Past it the rows scroll, trimmed so two thirds of the last row in view show. */
    maxHeight?: DropdownMenuMaxHeight;
    /** Where the popup renders; by default the end of the page's body. Its submenus render there too. */
    container?: Menu.Portal.Props["container"];
}): React.JSX.Element;
/** A line under a group, between it and the next one. */
type GroupSeparatorProps = {
    separator?: boolean;
};
declare function DropdownMenuGroup({ separator, className, ...props }: Menu.Group.Props & GroupSeparatorProps): React.JSX.Element;
/** A group's name, a tier under its rows. It must sit inside a DropdownMenuGroup or a
    DropdownMenuRadioGroup: outside one, Base UI throws when the menu opens. */
declare function DropdownMenuLabel({ className, ...props }: Menu.GroupLabel.Props): React.JSX.Element;
declare function DropdownMenuSeparator({ className, ...props }: Menu.Separator.Props): React.JSX.Element;
/** Rows with a `value` inside it are its choices; the chosen one shows its check. */
declare function DropdownMenuRadioGroup({ separator, className, ...props }: Menu.RadioGroup.Props & GroupSeparatorProps): React.JSX.Element;
/** A small ds Badge at the row's end, on its first line: a status, such as an integration's.
    The Badge's own shape (BadgeSpec): label, color, emphasis, dot, icons, title. */
type DropdownMenuItemBadge = BadgeSpec;
type DropdownMenuItemEndAction = {
    icon: IconComponent;
    /** The button's accessible name, e.g. "Delete conversation". */
    label: string;
    onClick: () => void;
};
/** What a row shows, whichever kind of row it is. */
type DropdownMenuRowProps = {
    /** md: 28 tall, 13px. sm: 24 tall, 12px. Icons are 14px at both. A menu's rows take its DropdownMenuContent's. */
    size?: DropdownMenuItemSize;
    /** destructive: an action that deletes, revokes or removes. Red text and icon; under the pointer the usual fill and a stronger red. */
    variant?: "default" | "destructive";
    /** An icon before the label. */
    iconStart?: IconComponent;
    /** A status's dot before the label, in the icon's place and its 14px box: the StatusDot's own
        settings. With a dot, `iconStart` is not drawn. */
    dot?: StatusDotSpec;
    /** A second line under the label, in the muted text; the row grows to hold it. */
    description?: React.ReactNode;
    /** A badge at the row's end, on its first line; the row keeps its height. */
    badge?: DropdownMenuItemBadge;
    /** Where the badge sits: at the row's end (the default), or right after the text, for a row
        whose end is taken by its check or its chevron. */
    badgePlacement?: "end" | "after";
    /** The row's keyboard shortcut at its end, as the ds Kbd (⌘C). */
    shortcut?: string;
    /** A small icon button at the far right, shown while the row is under the
        pointer or the keyboard (a conversation's delete). Delete on
        the row runs it too: the arrow keys move between rows, so the button
        itself takes no focus. */
    endAction?: DropdownMenuItemEndAction;
};
type DropdownMenuItemProps = DropdownMenuRowProps & Omit<Menu.CheckboxItem.Props, "className" | "checked" | "onCheckedChange" | "children"> & {
    className?: string;
    children?: React.ReactNode;
    /** A checked state: the row toggles it, and shows it as `indicator` says. */
    checked?: boolean;
    onCheckedChange?: Menu.CheckboxItem.Props["onCheckedChange"];
    /** Inside a DropdownMenuRadioGroup: the value this row picks. */
    value?: unknown;
    /** How a checked state shows: the small check at the end (the Select's), a checkbox before the
        label, or a switch at the end (a setting the menu turns on and off). */
    indicator?: "check" | "checkbox" | "switch";
    /** The rows of a submenu that opens beside this one. */
    submenu?: React.ReactNode;
};
/** The row's look, for any list that shows rows like a menu's. A Kbd, a badge or an end action that
    ends the row sits as far from its end as from its top and bottom. */
declare const dropdownMenuRowClassName = "group/dropdown-menu-item relative flex w-full min-w-0 cursor-default items-center rounded-[6px] text-(--dropdown-menu-item-default-foreground-text) outline-hidden select-none data-highlighted:hover:bg-(--dropdown-menu-item-hover-background) data-highlighted:hover:text-(--dropdown-menu-item-hover-foreground-text) data-highlighted:focus-visible:bg-(--dropdown-menu-item-hover-background) data-highlighted:focus-visible:text-(--dropdown-menu-item-hover-foreground-text) data-popup-open:bg-(--dropdown-menu-item-hover-background) data-popup-open:text-(--dropdown-menu-item-hover-foreground-text) data-[variant=destructive]:text-(--dropdown-menu-item-error-foreground-text) data-[variant=destructive]:data-highlighted:hover:text-(--dropdown-menu-item-error-hover-foreground-text) data-[variant=destructive]:data-highlighted:focus-visible:text-(--dropdown-menu-item-error-hover-foreground-text) data-[variant=destructive]:data-popup-open:text-(--dropdown-menu-item-error-hover-foreground-text) data-disabled:pointer-events-none data-disabled:opacity-50 data-[size=md]:h-7 data-[size=md]:gap-2 data-[size=md]:px-2 data-[size=md]:text-body-2 data-[size=sm]:h-6 data-[size=sm]:gap-1.5 data-[size=sm]:px-1.5 data-[size=sm]:text-body-3 data-description:h-auto! data-description:items-start data-[size=md]:data-description:py-1 data-[size=sm]:data-description:py-0.5 has-[>[data-slot=dropdown-menu-item-shortcut]:last-child]:pe-1 has-[>[data-slot=dropdown-menu-item-badge]:not([data-placement=after]):last-child]:pe-1 data-[size=md]:has-[>[data-slot=dropdown-menu-item-action]:last-child]:pe-[7px] data-[size=sm]:has-[>[data-slot=dropdown-menu-item-action]:last-child]:pe-[5px] [&_svg]:pointer-events-none [&_svg]:shrink-0";
/** The inside of a row: the checkbox or icon, the label with its description,
    then at the end the text, the check (or a submenu's chevron) and the end
    action, each kept to the label's first line. */
declare function DropdownMenuRow({ size, iconStart: Start, dot, description, badge, badgePlacement, shortcut, endAction, checkbox, end, children, }: DropdownMenuRowProps & {
    /** A checkbox before everything, in this state. */
    checkbox?: boolean;
    /** The check or the chevron, in the slot before the end action. */
    end?: React.ReactNode;
    children?: React.ReactNode;
}): React.JSX.Element;
declare function DropdownMenuItem({ className, size: sizeProp, variant, iconStart, dot, description, badge, badgePlacement, shortcut, endAction, checked, onCheckedChange, value, indicator, submenu, onKeyDown, children, ...props }: DropdownMenuItemProps): React.JSX.Element;
/** A submenu. With `search` it has its own field on top, as a menu does, filtering its own rows:
    for a long list of values (DROPDOWN_MENU_SEARCH_MIN rows or more). `searchIcon` and `searchInput` are
    the Dropdown menu's. */
declare function DropdownMenuSub({ search, searchPlaceholder, searchOptions, searchIcon, searchInput, searchPlacement, ...props }: Menu.SubmenuRoot.Props & {
    search?: boolean;
    searchPlaceholder?: string;
    searchOptions?: DropdownMenuSearchOptions;
    searchIcon?: IconComponent | null;
    searchInput?: DropdownMenuSearchInput;
    searchPlacement?: "start" | "end";
}): React.JSX.Element;
/** A submenu's trigger on its own (DropdownMenuItem's `submenu` builds one): the row, with the chevron at its end. */
declare function DropdownMenuSubTrigger({ className, size: sizeProp, variant, iconStart, dot, description, badge, badgePlacement, shortcut, children, ...props }: Menu.SubmenuTrigger.Props & Omit<DropdownMenuRowProps, "endAction">): React.JSX.Element;
/** A submenu opens beside its trigger, its first row level with the trigger's
    (the menu's 4px padding above it), its edge at the parent menu's edge. */
declare function DropdownMenuSubContent({ align, alignOffset, side, sideOffset, ...props }: React.ComponentProps<typeof DropdownMenuContent>): React.JSX.Element;

type NativeSelectProps = Omit<ComponentProps<"select">, "size"> & {
    /** The button's sizes: md 32, sm 28, xs 24, xxs 20. */
    size?: "md" | "sm" | "xs" | "xxs";
    variant?: "default" | "ghost";
    /** hug: as wide as its value. fixed: the width it is given (its container's). */
    width?: "hug" | "fixed";
};
declare function NativeSelect({ className, size, variant, width, onPointerDown, onKeyDown, onBlur, ...props }: NativeSelectProps): React.JSX.Element;
declare function NativeSelectOption(props: ComponentProps<"option">): React.JSX.Element;
declare function NativeSelectOptGroup(props: ComponentProps<"optgroup">): React.JSX.Element;

type SelectTriggerSize = "md" | "sm" | "xs" | "xxs";
type SelectTriggerVariant = "default" | "link-1" | "link-2";
declare function Select<Value, Multiple extends boolean | undefined = false>({ children, items, ...props }: Select$1.Root.Props<Value, Multiple>): React.JSX.Element;
declare function SelectGroup({ className, ...props }: Select$1.Group.Props): React.JSX.Element;
declare function SelectValue({ className, ...props }: Select$1.Value.Props): React.JSX.Element;
/** The trigger's look, exported for any control that opens a picker the way a
    select does (the catalog's icon picker): put it on the button with a
    data-size (md, sm, xs, xxs) and end the button with the chevron below. */
declare const selectTriggerClassName = "flex w-fit data-[width=fixed]:w-full items-center justify-between select-none group/select-trigger bg-(--select-trigger-default-background) whitespace-nowrap text-(--select-trigger-default-foreground-text) shadow-(--select-trigger-default-shadow) transition-[background,box-shadow] duration-150 ease-out motion-reduce:transition-none outline-none hover:[background:var(--select-trigger-hover-background)] focus-visible:shadow-(--input-focus-shadow) disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:shadow-(--input-invalid-shadow) aria-invalid:focus-visible:shadow-(--input-invalid-focus-shadow) data-placeholder:text-neutral-fg-muted data-[size=md]:h-8 data-[size=md]:gap-2 data-[size=md]:rounded-[8px] data-[size=md]:pr-2.5 data-[size=md]:pl-3 data-[size=md]:has-[[data-slot=select-value]>svg]:pl-2.5 data-[size=md]:has-[>[data-slot=select-trigger-icon]]:pl-2.5 data-[size=md]:has-[[data-slot=select-value]>[data-slot=ds-status-dot]]:pl-2.5 data-[size=md]:text-label-2 data-[size=sm]:h-7 data-[size=sm]:gap-1.5 data-[size=sm]:rounded-[8px] data-[size=sm]:pr-2 data-[size=sm]:pl-2.5 data-[size=sm]:has-[[data-slot=select-value]>svg]:pl-2 data-[size=sm]:has-[>[data-slot=select-trigger-icon]]:pl-2 data-[size=sm]:has-[[data-slot=select-value]>[data-slot=ds-status-dot]]:pl-2 data-[size=sm]:text-label-2 data-[size=xs]:h-6 data-[size=xs]:gap-1 data-[size=xs]:rounded-[6px] data-[size=xs]:pr-1.5 data-[size=xs]:pl-2 data-[size=xs]:has-[[data-slot=select-value]>svg]:pl-1.5 data-[size=xs]:has-[>[data-slot=select-trigger-icon]]:pl-1.5 data-[size=xs]:has-[[data-slot=select-value]>[data-slot=ds-status-dot]]:pl-1.5 data-[size=xs]:text-label-3 data-[size=xxs]:h-5 data-[size=xxs]:gap-0.5 data-[size=xxs]:rounded-[5px] data-[size=xxs]:pr-1 data-[size=xxs]:pl-1.5 data-[size=xxs]:has-[[data-slot=select-value]>svg]:pl-1 data-[size=xxs]:has-[>[data-slot=select-trigger-icon]]:pl-1 data-[size=xxs]:has-[[data-slot=select-value]>[data-slot=ds-status-dot]]:pl-1 data-[size=xxs]:text-label-4 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-[inherit] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5 data-[size=xs]:[&_svg:not([class*='size-'])]:size-3 data-[size=xxs]:[&_svg:not([class*='size-'])]:size-2.5";
/** The trigger's chevron, sized by the trigger's data-size. */
declare const selectTriggerIconClassName = "pointer-events-none size-3.5 text-(--select-trigger-default-foreground-icon) group-data-[size=xs]/select-trigger:size-3 group-data-[size=xxs]/select-trigger:size-2.5";
declare function SelectTrigger({ className, variant, size: asked, width, label, iconStart: Start, children, ref, ...props }: Select$1.Trigger.Props & {
    /** What the select is about, said in the trigger before its value and a colon ("Type: All"),
     * in the secondary text color: for a select with no field label beside it (a filter on a
     * toolbar), where a bare "All" says nothing. It is also the trigger's name for assistive
     * tech (a combobox takes no name from its content), unless an `aria-label` says otherwise. */
    label?: string;
    /** default: the secondary button's box. link-1 (the brand's color) and link-2 (gray): the
     * link buttons, text and a chevron with no box. */
    variant?: SelectTriggerVariant;
    /** The button's sizes: md 32, sm 28, xs 24, xxs 20. On a link: its type, icon and gap. */
    size?: SelectTriggerSize;
    /** hug: as wide as its value. fixed: the width it is given (its container's). A link always hugs. */
    width?: "hug" | "fixed";
    /** An icon before the value, at the trigger's icon size (14px; 12 at xs, 10 at xxs): any icon, a
     * logo or an animated one. It shows while the chosen item has no icon or dot of its own, which
     * the trigger shows in its place. */
    iconStart?: IconComponent;
}): React.JSX.Element;
declare function SelectContent({ className, children, side, sideOffset, align, alignOffset, alignItemWithTrigger: asked, ...props }: Select$1.Popup.Props & Pick<Select$1.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger">): React.JSX.Element;
declare function SelectLabel({ className, ...props }: Select$1.GroupLabel.Props): React.JSX.Element;
/** An item's badge: the Badge's own shape (BadgeSpec): label, color, emphasis, icons, title. */
type SelectItemBadge = BadgeSpec;
declare function SelectItem({ className, size, iconStart: Start, dot, badge, description, children, ...props }: Select$1.Item.Props & {
    /** md: 28 tall, 13px. sm: 24 tall, 12px. */
    size?: "md" | "sm";
    /** An icon before the label. */
    iconStart?: IconComponent;
    /** A status's dot before the label, in the icon's place and its box (14px, 12px in an sm item):
     * the StatusDot's own settings. The trigger shows it with the chosen item's label. With a dot,
     * `iconStart` is not drawn. */
    dot?: StatusDotSpec;
    /** A badge at the row's end, before the check's place (a "Preview" mark), as a menu row's:
     * the md Badge in an md item, the sm in an sm one. It stays in the menu: the trigger shows
     * the label alone. */
    badge?: SelectItemBadge;
    /** Supporting copy under the item's label. It stays in the menu; set `label` to keep the
     * trigger's chosen value concise. */
    description?: React.ReactNode;
}): React.JSX.Element;
declare function SelectSeparator({ className, ...props }: Select$1.Separator.Props): React.JSX.Element;
declare function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof Select$1.ScrollUpArrow>): React.JSX.Element;
declare function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof Select$1.ScrollDownArrow>): React.JSX.Element;

/** secondary: the buttons fused under one ring, a 1px line between them. ghost: one container with
    the secondary button's surface and ring, ghost items inside it. */
type ButtonGroupVariant = "secondary" | "ghost";

type ButtonGroupOrientation = "horizontal" | "vertical";

type ButtonGroupProps = ComponentProps<"div"> & {
    /** secondary: fused buttons under one ring, a line between them. ghost: ghost items in one
        container with the secondary button's surface. */
    variant?: ButtonGroupVariant;
    /** The group's height, and its items': md 32, sm 28, xs 24, xxs 20. */
    size?: ChromeSize;
    orientation?: ButtonGroupOrientation;
};
/** Buttons that act on one thing, as one control. role="group"; give it an aria-label. Its items
    are ButtonGroupItems, which take the group's `variant` and `size`. */
declare function ButtonGroup({ className, variant, size: asked, orientation, style, ...props }: ButtonGroupProps): React.JSX.Element;
/** A small ds Badge after the item's label: a count, a status. The Badge's own shape (BadgeSpec),
    as DropdownMenuItem's `badge`: label, color, emphasis, dot, icons, title. */
type ButtonGroupItemBadge = BadgeSpec;
type ButtonGroupItemProps = OmitButtonProps<"color" | "emphasis" | "size"> & {
    /** A badge after the label, before `iconEnd`. Neutral and low unless it says otherwise. */
    badge?: ButtonGroupItemBadge;
};
/** One button of a ButtonGroup: the ds Button in the group's `variant` and `size`, so it takes the
    Button's `iconStart`, `iconEnd`, `dot`, label (children), `tooltip`, `loading`, `loadingPlacement`, `disabled`, `onClick`
    and `render` (a link, a menu's trigger), plus a `badge`. With no label it is icon-only and needs
    a name: an `aria-label`, or its `tooltip`'s text. */
declare function ButtonGroupItem({ badge, children, className, ...props }: ButtonGroupItemProps): React.JSX.Element;
/** A label or value inside the group (the secondary fill, quiet text). `render` makes it another
 *  element, e.g. a button that opens a popover. */
declare function ButtonGroupText({ className, render, ...props }: useRender.ComponentProps<"div">): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;

declare function Separator({ className, orientation, ...props }: Separator$1.Props): React.JSX.Element;

type SidebarContextProps = {
    state: "expanded" | "collapsed";
    open: boolean;
    setOpen: (open: boolean) => void;
    openMobile: boolean;
    setOpenMobile: (open: boolean) => void;
    isMobile: boolean;
    toggleSidebar: () => void;
};
declare function useSidebar(): SidebarContextProps;
declare function SidebarProvider({ defaultOpen, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }: React.ComponentProps<"div"> & {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}): React.JSX.Element;
declare function Sidebar({ side, variant, collapsible, className, children, dir, ...props }: React.ComponentProps<"div"> & {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
}): React.JSX.Element;
/** Its own icon is always there, so the Loader goes in the icon's place (`icon`) or over everything
    (`replace`), never `before`. */
declare function SidebarTrigger({ className, onClick, loadingPlacement, ...props }: OmitButtonProps<"children" | "iconStart" | "iconEnd" | "dot" | "loadingPlacement"> & {
    loadingPlacement?: "icon" | "replace";
}): React.JSX.Element;
declare function SidebarRail({ className, ...props }: React.ComponentProps<"button">): React.JSX.Element;
declare function SidebarInset({ className, ...props }: React.ComponentProps<"main">): React.JSX.Element;
declare function SidebarInput({ className, ...props }: InputProps): React.JSX.Element;
declare function SidebarHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SidebarFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SidebarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>): React.JSX.Element;
/** The sidebar's scrolling middle: the ds ScrollArea, a thumb only on hover or while scrolling
    when rows overflow, and
    the rows fading out toward an end with more beyond it. The fade masks the rows, so it is
    always the sidebar's own background showing through, whatever that token is. The thumb shows
    only under the pointer and while scrolling. The thin thumb, 2px in from the rows beside it
    (inset sm), and a 30px soft fade (fadeSize sm,
    fadeCurve soft, linear): a row shows sooner than under the strong default. */
declare function SidebarContent({ className, children }: {
    className?: string;
    children?: React.ReactNode;
}): React.JSX.Element;
declare function SidebarGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/** A group's title in the sidebar (Build, Connect, …): the group label, gone in the collapsed rail. */
declare function SidebarTitle(props: React.ComponentProps<typeof SidebarGroupLabel>): React.JSX.Element;
declare function SidebarGroupLabel({ className, render, ...props }: useRender.ComponentProps<"div"> & React.ComponentProps<"div">): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
declare function SidebarGroupAction({ className, render, ...props }: useRender.ComponentProps<"button"> & React.ComponentProps<"button">): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
declare function SidebarGroupContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">): React.JSX.Element;
declare function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare const sidebarMenuButtonVariants: (props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "lg" | "sm" | "default" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
/** A footer row's start (the signed-in user's avatar, Collapse's icon), centered in the 20px lane
    the nav's tiles take, without the tile: the footer lines up with the nav above it. */
declare function SidebarMenuSlot({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function SidebarMenuButton({ render, isActive, variant, size, tooltip, className, ...props }: useRender.ComponentProps<"button"> & React.ComponentProps<"button"> & {
    isActive?: boolean;
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
} & VariantProps<typeof sidebarMenuButtonVariants>): React.JSX.Element;
/** A sidebar row's Status dot: the StatusDot's settings that fit a dot on a corner. */
type SidebarItemDot = Pick<StatusDotSpec, "color" | "size" | "pulse"> & {
    /** cutout (the default): the tile is cut away round the dot. none: the dot sits on the tile. */
    halo?: "none" | "cutout";
    /** The gap's width: sm (2px) unless set. */
    haloSize?: StatusDotHaloSize;
};
/** One sidebar row, the only kind the nav has: its glyph in the gray tile, the label, and what ends
    the row (`end`: the Search row's Kbd, a Preview badge). `glyph` is a slot for any icon element,
    so an animated icon fits as well as an SDS one; the row is its trigger (data-icon-trigger), so
    it plays while the row is hovered or focused, and a disabled row's stays still. `dot` puts a
    Status dot on the glyph tile's top right corner, in the count badge's red unless it names a
    color, with the tile cut away round it so the row's own fill shows in the gap; it shows whether
    the rail is open or collapsed. `count` is a red count (the Dome Assistant's pending items), the
    ds Badge at high emphasis: unlike `end` it stays when the rail collapses, as that dot with no
    digits (open, the count itself says it, so the dot is not drawn), and `dot` then sets how the
    count's dot looks. Everything else is the row button's own: `active` for the current page,
    `disabled`, a collapsed-rail `tooltip`, and `render` to make the row a link. */
declare function SidebarItem({ glyph, label, end, count, dot, active, ...props }: Omit<React.ComponentProps<typeof SidebarMenuButton>, "children" | "isActive"> & {
    glyph: React.ReactNode;
    label: React.ReactNode;
    end?: React.ReactNode;
    count?: string;
    dot?: boolean | SidebarItemDot;
    active?: boolean;
}): React.JSX.Element;
declare function SidebarMenuAction({ className, render, showOnHover, ...props }: useRender.ComponentProps<"button"> & React.ComponentProps<"button"> & {
    showOnHover?: boolean;
}): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
declare function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">): React.JSX.Element;
declare function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare function SidebarMenuSubButton({ render, size, isActive, className, ...props }: useRender.ComponentProps<"a"> & React.ComponentProps<"a"> & {
    size?: "sm" | "md";
    isActive?: boolean;
}): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;

type TextareaProps = ComponentProps<"textarea"> & {
    /** Shows the browser's resize handle at the bottom right, to drag it taller. */
    resizable?: boolean;
    /** Its text's role: body-2 (13px, the default), or body-1 (15px) for a box that stands large on a page. */
    textRole?: "body-1" | "body-2";
};
declare function Textarea({ className, resizable, textRole, ...props }: TextareaProps): React.JSX.Element;

type TableViewOverflow = "responsive" | "scroll";
/** The hint that columns move and resize (Responsive off): "show" until the person has used it
    once, then "done" for good; "unknown" while the store has not heard yet, which shows nothing. */
type TableArrangeHint = "unknown" | "show" | "done";
/** Where the person's choice is kept. `readOverflow` answers the same value until it changes
    (React reads it on every render), and `subscribe` calls back when it does. The hint is
    optional: a store without it never shows it. */
type TableViewStore = {
    readOverflow: () => TableViewOverflow;
    writeOverflow: (overflow: TableViewOverflow) => void;
    subscribe: (listener: () => void) => () => void;
    readArrangeHint?: () => TableArrangeHint;
    /** The person took an edge or moved a column: the hint is done, for good. */
    endArrangeHint?: () => void;
};

type TableSortDirection = "asc" | "desc";
type TableSort = {
    column: string;
    direction: TableSortDirection;
};
/** The sort triangles' drawing, in px: each one's width and height, the corner radius, and the
    space between the two. One place: they are drawn from these numbers, so they can't be CSS tokens. */
type TableHeaderPlacement = "inside" | "outside";
/** What the columns do once none can get narrower: scroll sideways, or go on fitting the table
    (a value joins another cell, then goes behind the "+N"). */
type TableOverflow = TableViewOverflow;
type TableColumn<T> = {
    id: string;
    header: React.ReactNode;
    /** The column's name where the header can't say it: its row in the columns menu, its icon's
        tooltip, its line behind a row's "+N". The header itself when that is text. */
    label?: string;
    /** The header's icon, the label in its tooltip: it stands in for the word in the column's icon
        form, with Responsive on, once the word cut to `headerLetters` has no room. With Responsive
        off a header keeps its word. */
    icon?: IconComponent;
    /** The cell. `form` is the index of the width the column is at: 0 where there is room. */
    cell: (row: T, form: number) => React.ReactNode;
    /** The value's shortest whole form, as text (1.3K, 11/12/26): never cut, so the column is never
        narrower than it. The Table's own number, date and time columns give it. */
    least?: (row: T) => string | null;
    /** The cell as plain text: its line in the "+N" tooltip while the column has no room. A cell
        that is already plain text needs none; any other column that can leave says it here, or its
        value is gone from the row once the column gives way. */
    text?: (row: T) => string | null;
    sortable?: boolean;
    /** What an `inMemory` table sorts the column by. A server-sorted table never calls it. */
    sortValue?: (row: T) => string | number | Date | null;
    /** end: numbers, set against the column's right edge. */
    align?: "start" | "end";
    /** The column's width in px, or its width at each form, widest first. 120 unless set. */
    width?: number | readonly number[];
    /** What the column means, in a sentence: an (i) after the header's word, and its tooltip. */
    help?: string;
    /** Where this column's value goes, for a column whose cell is a link. While the column isn't
        showing (no room for it, or switched off in the columns menu), a table with row actions adds
        "Go to <column>" to that row's actions instead of listing the value behind the "+N". `label`
        words it otherwise, for a link that does something else than go to a page ("Open in Stripe"). */
    link?: (row: T) => {
        href: string;
        label?: string;
    } | undefined;
    /** The narrowest this column gets, px, its padding included: past it, it goes behind the "+N"
        instead of narrowing further (an address that must keep a readable start). The Table's own
        layout only: it does not stop a person resizing the column (`resizeMinWidth`). */
    minWidth?: number;
    /** Px a cell always draws beside its value's text (a bar), counted into the value's floor. */
    beside?: number;
    /** The narrowest a person may drag this column, px, when it must stay wider than its header's
        smallest form (its padding, icon, sort marks and dots), which is where every other column
        stops. */
    resizeMinWidth?: number;
    /** Takes the room the others leave. One column, usually the first. */
    grow?: boolean;
    /** The row's primary value: it receives the row link or panel action and
        the primary text treatment. Defaults to the growing column, then the
        first shown column. This lets another field grow without changing what a
        row click means. */
    primary?: boolean;
    /** 1 is the most important. The least important takes each kind of step first; by default a
        column is as important as it is early. */
    priority?: number;
    /** Numbers this column's steps on the table's ladder outright, one per step after its widest
        form: each narrower form, then merging, then going behind the "+N". Lower goes first. */
    ladder?: readonly number[];
    /** false: always shown, and absent from the columns menu's choices. */
    hideable?: boolean;
    /** A checkbox per row that isn't the table's selection (a pick to compare): the column is as
        narrow as the selection's, 8px from the next, always shown, never sorted, never narrowed. */
    checkbox?: boolean;
    /** Starts hidden, until the columns menu turns it on. */
    defaultHidden?: boolean;
    /** For a value worth keeping in sight when the column gives up its place: `into` is the id of
        the column whose cell takes it as a guest, `width` the room it needs there in px, and `cell`
        what it shows as (a badge beside a name). `order` places it among that cell's guests, lowest
        first (a status comes right after the name); guests without one follow, in the columns' order. */
    merge?: {
        into: string;
        width: number;
        cell: (row: T) => React.ReactNode;
        order?: number;
    };
    className?: string;
};
/** Something a row can do: its name (the button's tooltip, or its row in the menu), its icon, and
    what runs. `labelled`: as a row's one action it shows its word, not its icon, for an action
    that must say what it does (a destructive one then reads in red). It is the table's: once one
    row's action is labelled, every row's one action shows its word. */
type TableRowAction = {
    label: string;
    icon: IconComponent;
    onClick: () => void;
    variant?: "default" | "destructive";
    disabled?: boolean;
    /** Why a disabled action can't be used now ("This agent is the last one on the webhook"): the
        tooltip of the row's one button, with the not-allowed cursor, or the line under its item in the
        menu. Read only while `disabled`. */
    reason?: string;
    labelled?: boolean;
    /** Runs as the action comes within reach: its row's menu opens, or its one button is pointed or
        focused. For work the action will need that can start early: a delete dialog's read of what
        depends on the row, so the dialog opens with it. Never the action itself. */
    prepare?: () => void;
};
/** The ds EmptyState's props, as its catalog page sets them. The state has no box of its own: the
    table's card is around it (`emptyCard`). */
type TableEmptyState = Omit<EmptyStateProps, "className">;
/** The footer's pager. From a server: the `page` shown (from 1), its `pageSize`, the `total` the
    server counted, and the callbacks that ask for another page. `inMemory`: all optional, the
    table keeps the page itself and counts its rows. A list paged by cursor knows no total: it gives
    `hasNext` and no `total`, and the footer has no count and no page of pages: Previous and Next
    (`onPageChange` with the page before or after), and the rows-per-page select while it pages. */
/** Rows a person drags into a new order: the Table adds the drag column, first, and hands the page
    the rows' keys in their new order. The page keeps the order and saves it. A table whose rows
    are reordered sorts by nothing, and shows all its rows: no pages. */
type TableReorder = {
    onOrderChange: (keys: string[]) => void;
    /** Why the rows can't be moved now ("Clear search and filters to reorder pools"): the grips stay,
        disabled, and say it under the pointer (the not-allowed cursor and a tooltip) and to a screen
        reader. Unset, they move. */
    disabled?: string;
    /** What the order does, in a sentence: the (i) in the drag column's header. */
    help?: string;
};
type TablePagination = {
    page?: number;
    pageSize?: number;
    total?: number;
    /** For a list paged by cursor, with no `total`: whether there is a page after this one. */
    hasNext?: boolean;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (size: number) => void;
    pageSizes?: readonly number[];
};

/** The grid. Its tracks are its `style.gridTemplateColumns` (tableTemplate). */
declare function Table({ className, ...props }: React.ComponentProps<"table">): React.JSX.Element;
/** The header row. It stays at the top of the scroll area while the rows scroll under it; the
    area's top fade starts under it, and its side fades leave it uncovered (data-scroll-area-pin). */
declare function TableHeader({ className, ...props }: React.ComponentProps<"thead">): React.JSX.Element;
declare function TableBody({ className, ...props }: React.ComponentProps<"tbody">): React.JSX.Element;
declare function TableRow({ className, active, selected, ...props }: React.ComponentProps<"tr"> & {
    active?: boolean;
    selected?: boolean;
}): React.JSX.Element;
type CellProps = {
    align?: "start" | "end";
    /** A checkbox column's cell (`TableColumn.checkbox`). */
    check?: boolean;
    collapsed?: boolean;
    /** The column's id, so a hover anywhere on the column finds its header. */
    column?: string;
};
declare function TableHead({ className, align, check, collapsed, column, ...props }: Omit<React.ComponentProps<"th">, "align"> & CellProps): React.JSX.Element;
declare function TableCell({ className, align, check, collapsed, column, ...props }: Omit<React.ComponentProps<"td">, "align"> & CellProps): React.JSX.Element;

/** inside: the title, the search and the filters are the card's top, above the rows. outside: they
    sit over the card, on one line, the search at its left, the tabs and the filters at its right; the card is rows only. */
declare function TableSortHeader({ children, direction, onSort, align, gap: asked, }: {
    children: React.ReactNode;
    /** The direction this column is sorted in, if it is the sorted one. */
    direction?: TableSortDirection;
    onSort: (direction: TableSortDirection) => void;
    align?: "start" | "end";
    /** From the label (a word, an icon, an (i)) to the marks' frame, px or a CSS length; the header's own by default. */
    gap?: number | string;
}): React.JSX.Element;

/** Another link in a row, above the row's target so its click is its own. Only for a value that
    goes somewhere in the product (a gateway, a model); an email or another contact value is plain
    text, and may take a TableCopyButton. At rest it is label-2 in neutral-fg, like the
    row's name; while its row is under the pointer it takes the link color (LINK_TEXT), and the
    link's own hover color under the pointer itself. `as` swaps the element for a router's link. */
declare function TableLink({ as: Component, className, children, ...props }: React.ComponentProps<"a"> & {
    as?: React.ElementType;
}): React.JSX.Element;
/** A copy button in a row, the same in every cell that has one: the ds CopyButton as a link, so
    it is its icon alone (12px, the secondary gray, the full text color under its pointer, no fill
    at any time) with a 24px target; above the row's target, and shown only while the row is under
    the pointer or holds focus. A screen says what is copied and its name, nothing of its look. */
declare function TableCopyButton({ className, ...props }: Omit<Extract<CopyButtonProps, {
    boxed?: false;
}>, "emphasis" | "size" | "color">): React.JSX.Element;
/** A code in a row (an endpoint, an id): the ds InlineCode on one line, cut to its cell, and above a
    row's target like every other cell piece, so a click in it is its own. Its value is in the
    secondary text color, as every value in a cell is; its fill still sets it apart (table rule T1).
    It sets `secondary` itself, so a screen never has to. */
declare function TableInlineCode({ className, ...props }: InlineCodeProps): React.JSX.Element;
/** A value to paste in a row: its children are a `TableInlineCode` and a `TableCopyButton`, side
    by side 6px apart (the button's 24px target then ends where the code does, never over it),
    above the row's target. It only places them. The button shows with its row,
    as every copy button in a row does, and keeps its place while it does not, so the code is cut
    to what the button leaves and never moves when the pointer comes. Where that would leave the
    code less than one character and its "…" (under 42px of room: a column a person narrowed by
    hand), the button goes and the code takes the room. */
declare function TableCodeCopy({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
/** The StatusDot's own settings for a table's status, over what the table draws. The color is the
    status's (`color`). */
type TableStatusDotSpec = Omit<StatusDotSpec, "color">;
/** A status in a cell: a dot in the badge's color, then its name as text. `dotOnly` keeps the dot
    alone, for a narrow column, and says the name in a tooltip. The dot is the StatusDot, medium
    (6px) with no halo unless `dot` says otherwise; it keeps a 6px place, so its word never moves. */
declare function TableStatus({ color, dot: spec, dotOnly, children }: {
    color?: StatusDotColor;
    dot?: TableStatusDotSpec;
    dotOnly?: boolean;
    children: React.ReactNode;
}): React.JSX.Element;
/** A status with no room for its word, as when its column folds into the name cell: its dot
    alone, 6px, with 4px of its badge's tint around it (a 14px circle, an icon's size), and the ds tooltip saying
    what it is (`label`: "Status: Active"). The color alone says nothing, so it is named for a
    screen reader and reachable with Tab; its hover area is 20px, wider than what is drawn. The
    one plain value in a row with a tooltip: its label is gone. Folding and unfolding, the
    labelled badge shrinks into it and grows back (lib/table-motion.ts, by `data-flip-core`). */
declare function TableStatusDot({ color, dot, label }: {
    color?: StatusDotColor; /** The StatusDot's own settings, over the 6px center in its 4px halo. */
    dot?: TableStatusDotSpec;
    label: string;
}): React.JSX.Element;
/** A status column: the status as a Badge with its dot, in the status's color. As the table
    narrows it joins the name's cell (`into`, the name column's id) as the dot alone, first after
    the name, its word in a tooltip. A table with no status of its own gives the role to the one
    state it has (a model that is unreachable): a row that has nothing to say answers null and
    shows the dash, and no dot. */
/** Nothing to show in a cell: the short dash, in the muted text color. */
declare function TableNone(): React.JSX.Element;
/** A value in a shortened form (123K): what is read aloud and what the tooltip says is `full`. */
declare function TableShort({ full, children }: {
    full: React.ReactNode;
    children: React.ReactNode;
}): string | React.JSX.Element;
/** What a row has in the columns that have no room, behind a "+N" badge that ends its main cell:
    N is how many values, and the tooltip lists them. A row with none shows no badge. */
/** A bar in a table cell, px: one width for every table (the designer, Nov 20), and its gap after a
    number it stands beside (`numberColumn`'s `bar`). */
declare const TABLE_BAR_WIDTH = 48;
declare const TABLE_BAR_GAP = 8;
/** A Progress bar in a table cell: sm, at the one table width, never shrinking. One value out of
    `max` in a color, or two or three `parts`, as the Progress bar takes them. */
declare function TableBar(props: Omit<ProgressBarProps, "size" | "orientation" | "className" | "style">): React.JSX.Element;

declare function statusColumn<T>({ status, into, ...column }: Partial<Omit<TableColumn<T>, "cell" | "merge" | "text">> & {
    /** A row's status: its word and color, a `tooltip` for what the word can't hold (why a
        request was denied: "Permission denied"), and `pulse` for something live (a run that is
        running): its dot's halo breathes, still under reduced motion. null: nothing to say, the dash. */
    status: (row: T) => {
        label: string;
        color: BadgeColor;
        tooltip?: string;
        pulse?: boolean;
    } | null | undefined;
    into: string;
}): TableColumn<T>;
/** What a column helper takes: the column's own facts, less what the helper writes. */
type HelperColumn<T> = Pick<TableColumn<T>, "id" | "header"> & Partial<Omit<TableColumn<T>, "id" | "header" | "cell" | "text">>;
/** A date column. A screen says which date; the Table writes it and shortens it as the column
    narrows (November 12th, 2026 → Nov 12, 26 → 11/12/26) before the column gives way. `none` is
    what a row with no date says ("Never"); the short dash otherwise. */
declare function dateColumn<T>({ date, none, ...column }: HelperColumn<T> & {
    date: (row: T) => Date | null | undefined;
    none?: string;
}): TableColumn<T>;
/** How long ago something happened. A screen says when; the Table writes it and shortens it as
    the column narrows (3 hours ago → 3h ago → 3h). `words` keeps it in words, never shortened, with
    "Just now" under a minute (the column then leaves whole rather than shorten). `tooltip` puts the
    value's hint on it, given the date and how many hours ago it was (the written value's own count);
    a value it answers null for has none. `future`: a time ahead reads "in 2 minutes" (hoursAgo is
    then negative), where a list holds times still to come; without it, it reads as now. Counted
    from when the columns were built. */
declare function agoColumn<T>({ date, none, tooltip, words, future, ...column }: HelperColumn<T> & {
    date: (row: T) => Date | null | undefined;
    none?: string;
    tooltip?: (date: Date, hoursAgo: number) => React.ReactNode | null;
    words?: boolean;
    future?: boolean;
}): TableColumn<T>;
/** A count. A screen says the number; the Table writes it whole where there is room and compact
    as the column narrows (123,456 → 123.5K), the whole number alone then under the pointer
    ("123,456": the header already says what it counts). Zero is 0; only a row with no number
    (null or undefined) is the short dash.
    `format` is Intl's (a percent). It sits
    against the column's right edge wherever the column is: a number is always right-aligned. */
declare function numberColumn<T>({ value, format, color, bar, ...given }: HelperColumn<T> & {
    value: (row: T) => number | null | undefined;
    format?: Intl.NumberFormatOptions;
    /** A count that means trouble (denies): the number in the error text color. A zero is no trouble
        and keeps the cell's own color; no number is still the dash. */
    color?: "error";
    /** The value's share of `max` (1, for a fraction) as a bar after the number: the Table's bar
        (TableBar, 48px), 8px after it, in the bar's `color`. The number stays right-aligned before it. */
    bar?: {
        max?: number;
        color?: ProgressBarColor;
    };
}): TableColumn<T>;

/** A split of the list (All / Managed / External), at the bar's right before the Filter button:
    the simple tabs. It filters like any filter but has no chip, and clearing the filters leaves it alone. */
type TableTabs = {
    value: string;
    onValueChange: (value: string) => void;
    /** `badge` ends a tab in a Badge (a "Preview" mark): the TabsTrigger's `badge`. It is
        decoration: not in the tab's name, and the select the tabs fold into shows the label alone. */
    items: readonly {
        value: string;
        label: string;
        badge?: BadgeSpec;
    }[];
    /** What the split is, for assistive tech. */
    label: string;
};
/** An exposed filter: a filter shown on the bar itself, as a select before the Filter button,
    instead of behind that button or as tabs. One choice at a time, and its trigger says what it
    is about ("Type: All"). Like the tabs it has no chip, and clearing the filters leaves it alone;
    the page answers it (a server-paged list asks its server). */
type TableExposedFilter = {
    id: string;
    /** What it filters on, said in the trigger before the value: "Type". */
    label: string;
    value: string;
    onValueChange: (value: string) => void;
    /** The choices, the one that clears it first ("All"). `badge` ends a choice's row in the menu
        (a "Preview" mark); the trigger shows the label alone. */
    options: readonly {
        value: string;
        label: string;
        iconStart?: IconComponent;
        badge?: BadgeSpec;
    }[];
};
/** The look of the bar's own buttons (the columns control, the folded search). What a page puts on
    the bar takes the same one: no mix. */
type TableToolbarVariant = "secondary" | "ghost";

type FitStepKind = 
/** The column shows as a column, `width` wide. */
"column"
/** The column is gone; its value sits in another column's cell and takes `width` there. */
 | "merged"
/** The column is gone; its value is behind the "+N". Takes no room of its own. */
 | "more";
type LadderStep = {
    id: string;
    step: number;
    kind: FitStepKind;
    rank: number; /** The table's width once this step is taken. */
    width: number;
};

type TableFloors = {
    /** Letters a header's word may be cut down to before it becomes its icon (or, where headers keep
        their words, before its column stops narrowing). */
    headerLetters: number;
    /** The Table may turn a header into its icon. */
    headerIcons: boolean;
    /** Characters a text value keeps before its "…": a name, an owner, an endpoint's code. */
    text: number;
    /** Characters a badge's word keeps before its "…". */
    badge: number;
    /** A status narrows to its dot. */
    statusDot: boolean;
};

/** A table's tracks as its grid-template-columns: an edge track, the columns', an edge track.
    `fillEnd`: the last edge takes what the columns leave, so the rows still reach the table's side
    in a table whose widths a person holds and where no column grows. */
declare function tableTemplate(tracks: readonly string[], fillEnd?: boolean): string;
declare function tableLadder<T>(columns: TableColumn<T>[]): {
    full: number;
    steps: LadderStep[];
};
/** An address column's least width, px: about 20 characters of 12px mono (7.2px each), the code
    box's padding and its Copy button, and the cell's padding. */
declare const TABLE_ADDRESS_MIN = 200;

/** The drag column's width: the cell's left padding, the grip's room (`TableGrip`), and what the
    grip's gap leaves after the next cell's own 12px. */
declare const TABLE_DRAG_WIDTH: number;
/** A checkbox column's width: the cell's left padding, the 14px box and 8px after it. The name after
    it pads 8px on its left, so 16px sit between the box and the name: as much as from the table's
    edge to the box. The box's ring needs the room on its right too: a cell clips what overflows it. */
declare const TABLE_SELECT_WIDTH: number;
type TableGroup<T> = {
    /** The group a row belongs to. Nothing (null or undefined): the row stays loose, under no band
        and not stepped in. A group's rows gather where its first row falls in the table's order. */
    id: (row: T) => string | null | undefined;
    /** The band's title, in words; the id itself when left out. `rows` are its rows on this page. */
    label?: (id: string, rows: T[]) => React.ReactNode;
    /** The count after the title: the screen's own number, as the screen knows it (a fan-out of 12
        runs says 12, though 5 of them are on the page). Left out, or nothing returned: no count. */
    count?: (id: string, rows: T[]) => number | null | undefined;
    /** What the group's rows add up to, in words ("7 succeeded · 2 failed · 1 running"), in the
        count's own type and muted color, after the count and a "·" when there is one. Left out, or
        nothing returned: none. */
    summary?: (id: string, rows: T[]) => string | null | undefined;
    /** Whether the band opens and closes (its chevron; the band is pressed as a whole). True when
        left out. False: no chevron, the group is always open, and the band is not pressed. */
    collapsible?: boolean | ((id: string) => boolean);
};

type TableSelection = {
    mode: "rows";
    keys: readonly string[];
} | {
    mode: "all";
};

type TableBulkAction = {
    label: string;
    icon: IconComponent;
    onClick: (selection: TableSelection) => void;
    variant?: "default" | "destructive";
    disabled?: boolean;
};
/** How the bulk actions show. menu: all of them behind one "Actions" button. exposed: the first
    two as buttons of their own, and any others behind a "More" button. */
type TableBulkDisplay = "menu" | "exposed";
/** The Actions column's width as the table will take it: one icon button, or room for `word`. For
    a page that needs it before the table has drawn (the catalog's ladder). */
declare function tableActionsWidth(word?: string): number;

declare const TableViewProvider: React.Provider<TableViewStore | null>;
declare const TableFloorsProvider: React.Provider<Partial<Record<TableViewOverflow, Partial<TableFloors>>> | null>;

/** How long a column takes to go, in ms, and how far the "+N" grows as it takes a value in (0.22 = 22%). */
type TableMotion = {
    duration?: number;
    spring?: number;
};

/** A table's scroll area, where its `scrollArea` doesn't say otherwise: the wide thumb 6px in, shown
    only while the pointer is over the rows' area or it scrolls. The Scroll area's cover
    (`SCROLL_AREA_PRESETS.cover`) is over every edge the rows run on past, so what runs on reads as
    more to scroll: the bottom (the top once scrolled, under the header) in either mode, and the
    sides with Responsive off. A responsive table has no sideways fade: it never scrolls that way. */
declare const TABLE_SCROLL_AREA: {
    readonly fadeBlur: false;
    readonly scrollbar: "hover";
    readonly revealUntilScrolled: false;
    readonly fadeSize: "xs";
    readonly fadeCurve: "soft";
    readonly fadeCover: 0.8;
    readonly scrollSize: "lg";
    readonly inset: "lg";
    readonly fade: true;
    readonly fadeOrientation: "both";
};
type DataTableProps<T> = {
    columns: TableColumn<T>[];
    /** The rows: the page the server answered with, or with `inMemory` the whole list. */
    data: T[];
    getRowKey: (row: T) => string;
    /** The table sorts and pages `data` itself, in the browser. For a short list that arrives whole;
        a list that can grow is sorted, filtered and paged by its server. */
    inMemory?: boolean;
    /** Where the title, the search and the filters sit. */
    header?: TableHeaderPlacement;
    /** The table's title: its words, nothing else. The Table draws them as the Card draws its title
        (label-2 in neutral-fg); a screen passes no element and no class of its own. */
    title?: string;
    /** Badges after the title, as on the Card's and the Modal's titles: one, two or three real
        Badges, passed through as they are. How many the list holds is the first of them, when the
        screen knows the number. */
    titleBadges?: React.ReactNode;
    /** What the list is, in a sentence: an (i) right after the title's words (the IconTooltip, as a
        column's `help`), before its badges and the search. */
    titleHelp?: string;
    /** Where the title leads: its words become a link with its chevron, as the Card's title with
        `href` (card.tsx, CardTitleLink). Its (i) and badges then follow the chevron's room. */
    titleHref?: string;
    /** The title link's element, for a router's link (it is given `href`); a plain `a` otherwise. */
    titleLink?: React.ElementType;
    /** A split of the list, as the simple tabs at the bar's right, before the Filter button: a
        filter with no chip. Short of room they become one select. */
    tabs?: TableTabs;
    /** Filters shown on the bar itself, a select each, before the Filter button: for the one or two
        splits of a list worth a click less than the Filter button (Agents by type). */
    exposedFilters?: readonly TableExposedFilter[];
    /** The search field, always at the bar's left: first, or right after the title. Its width is the
        bar's to give: it narrows to 144px, then folds to an icon button. */
    search?: React.ReactNode;
    /** The Filter button, at the bar's right with the columns control: the table's own controls,
        after the page's buttons. */
    filters?: React.ReactNode;
    /** The page's own buttons for the list, at the bar's right, before the table's own controls
        (the Filter, then the columns control, last in the corner). */
    actions?: React.ReactNode;
    /** The look of the bar's own buttons (the columns control, the folded search): "secondary" (the
        default) or "ghost". Give what you put in `filters` and `actions` the same one: a bar never
        mixes the two. */
    toolbarVariant?: TableToolbarVariant;
    /** What the columns do when they outgrow the table. Either way they take their narrower forms
        first. Then responsive: the least important go behind the "+N" (a status joins the name), and
        the table never scrolls sideways. scroll: nothing leaves, and what does not fit at the
        narrowest forms scrolls sideways. Unset, the table keeps it itself, starting responsive, and
        its columns menu has a Responsive switch. Set, it is the page's: the switch shows only with
        `onOverflowChange`. */
    overflow?: TableOverflow;
    onOverflowChange?: (overflow: TableOverflow) => void;
    /** A table that scrolls sideways ends inside a column, this share of its widest value in view
        (two thirds unless set), under the cover, so its edge never falls in the gap between two
        columns and it is plain there is more. The columns before the cut one grow by a few px each to place it, with the table's own
        motion, whenever the table arrives in that state (the Responsive switch, a column shown or
        hidden). While its width is changing the cut is off; it is placed once the width has rested.
        Its sideways thumb shows under the pointer only. A header cell
        says what its column took (`data-cut-give`), and which one is cut (`data-cut-column`).
        false: the edge falls where it falls. */
    cutColumn?: number | false;
    /** The columns menu, at the end of the search's line. */
    columnsMenu?: boolean;
    /** A small table, one that shares its row with another card: the bar keeps its title, its (i) and
        the page's own buttons (`actions`, `tabs`), and drops the table's own controls (the search,
        the Filter, its chips, the columns menu). It is always responsive, whatever the person chose.
        The page's columns, search and filters stay as they are: turning it off brings them back. */
    small?: boolean;
    /** Which columns are on, by id; a column not named follows its `defaultHidden`. Unset, the table
        keeps this itself. */
    columnVisibility?: Record<string, boolean>;
    onColumnVisibilityChange?: (visibility: Record<string, boolean>) => void;
    /** What a row can do. The table shows them in an Actions column at the end, always in view: a
        row's one action as its icon button (its word when `labelled`); two or more as a "more"
        button alone, whose menu holds them all. In a table that scrolls sideways, the hovered row's
        button also floats at its right edge until the column scrolls into view. */
    rowActions?: (row: T) => TableRowAction[];
    /** What the list is sorted by: the sorted column's header carries the mark. A table always
        opens sorted by something: a list of things by its name, A to Z; a log newest first. From a
        server, `sort` is what the page asked for. */
    sort?: TableSort;
    onSortChange?: (sort: TableSort) => void;
    /** Where an `inMemory` table starts, when the page does not hold the sort itself. Unset, it
        starts on its first sortable column, ascending. */
    defaultSort?: TableSort;
    /** The scroll area the rows scroll in: its thumb's `scrollSize` and `inset`, its fades'
        `fadeSize`, `fadeCurve` and `fadeBlur`, and when the thumb shows (`revealUntilScrolled`:
        true, a storage key or false; `scrollbar`, always or hover, once that is false). Unset, the
        table's own (TABLE_SCROLL_AREA): the cover, Responsive off, and the thumb under the pointer
        only. */
    scrollArea?: ScrollAreaSettings;
    /** The rows' area's height, header row included: a number of px, or "fill" for all its parent
        leaves (the parent then needs a height). Short of rows, empty ruled rows fill it: whole
        ones, each a row's height, with what is left over as plain space under the last line
        (lib/table-fill.ts). Unset, the area hugs its rows. */
    height?: number | "fill";
    /** Hugging its rows, the tallest the area grows, in px; past it the rows scroll under the header row. */
    maxHeight?: number;
    /** With `height="fill"`: the fewest rows the table keeps room for. Its parent shorter than that,
        the table stops shrinking and overflows it, so the page scrolls instead of the rows' area
        closing to nothing (a page with something tall above its table). */
    minRows?: number;
    /** The footer and its pager: the count, the page size and Previous / Next. A list too short for
        a second page at any size on offer keeps the count alone. Left out, the table has no footer
        (a table that will never be long). With no rows there is no footer either way. */
    pagination?: TablePagination;
    /** How a step of the responsive ladder moves: how long a column takes to go into the "+N", in ms
        (760), and how far the "+N" grows as it takes it in (0.32). */
    motion?: TableMotion;
    loading?: boolean;
    /** Shown in place of the table when there are no rows: the ds EmptyState (an `icon`, a
        `heading`, a `description`, an `action` and a `secondaryAction`). `fill` gives it all the
        height its parent leaves (a table with a `height` keeps that height anyway). With rows, none
        of it applies. */
    emptyState?: TableEmptyState;
    /** How the empty state is drawn. "state" (the default): the EmptyState. "line": its heading
        alone on one 32px line, for an empty table that shares its page with a table that has rows
        (`tablePair`), so the other takes the height. */
    emptyDisplay?: "state" | "line";
    /** The table's card while the empty state is in it, as the Card's variant: "outline" (the
        default) keeps the card's border and drops its fill; "default" leaves the white card. */
    emptyCard?: CardVariant;
    /** Shown in one row under the headers when there are no rows. */
    emptyMessage?: string;
    /** Whether a search or filter the Table cannot read narrows the list (a search that is not a ds
        Input). Unset, the Table reads its own controls. With no rows and nothing narrowing the list,
        the bar shows only its title and the page's own buttons: no search, tabs, Filter or columns
        control until a row arrives. */
    filtered?: boolean;
    /** The filters in effect, as chips: a row under the toolbar, on the table's inset, wrapping. The
        row is drawn only while this renders something. */
    filterChips?: React.ReactNode;
    /** A line about the list as a whole ("14 hidden by filters · Clear filters"): in the footer, after
        the count. A table with a note and no `pagination` still has a footer, with the count and the
        note. Drawn only while this renders something. */
    note?: React.ReactNode;
    /** The card's own block above the header row, after its bar, on the card inset: what the reader
        needs before the columns, as a figure the rows break down (a total and its bar) or an alert about
        the list. A line across the whole card rules it off from the header row, as the bar is. It shows
        with no rows too, over the empty state: a page with nothing to show leaves it out. The mirror of
        `footer`. */
    above?: React.ReactNode;
    /** The card's own footer, under the rows (and under the pager when there is one), on the card
        inset: what a short list says or offers as a whole, as its "Show all (12)" and a legend. A list
        that pages has the pager for that, so this is for a list shown whole or a few rows of it. */
    footer?: React.ReactNode;
    /** Where a row goes: its name (the main cell) becomes a real link, so it opens in a new tab and
        Enter follows it. Nothing returned: that row has no link. */
    rowHref?: (row: T) => string | undefined;
    /** The link's element, for a router's link (it is given `href`); a plain `a` otherwise. */
    rowLink?: React.ElementType;
    /** What a row opens instead of a page (a panel): its name becomes a button. `isRowActive` says
        which row's panel is open. */
    onRowOpen?: (row: T) => void;
    /** Which rows `onRowOpen` is for; unset, all of them. */
    canRowOpen?: (row: T) => boolean;
    /** One badge beside a row's name, for what marks that one row of the list (the default, the
        current one): its word, and a tooltip that says what it means. Anything that varies across
        rows is a column. The Table draws it after the name and its status dot, before the "+N",
        small; the name is cut first, down to a few letters, then the badge's word. Nothing
        returned: no badge. */
    rowBadge?: (row: T) => {
        label: string;
        tooltip: string;
        color?: BadgeColor;
    } | null | undefined;
    /** A parent row's count: one neutral badge right after its name ("Anthropic 12"), for how many
        it holds. The page says the number, since only it knows what is counted (the models under a
        provider, a scope's active files); unset or null, no badge. */
    parentCount?: (row: T) => number | null | undefined;
    /** One avatar before a row's name: who or what the row is (a model's provider, by its `logo`; a
        person, by their face). One, never a stack. The Table places it 8px before the name, beside
        both lines of a row with a description, at xs (24px) unless it names one of the Avatar's
        sizes (`size`). On a row that opens it comes after the chevron, 8px on, and that row's child
        rows start under it. A row that opens from its name (no link, no panel) draws it on the
        name's line only: give such a row no `rowDescription` or `rowMeta`. Nothing returned: no avatar. */
    rowAvatar?: (row: T) => AvatarProps | null | undefined;
    /** A second line under the row's name, in the name's cell: read, never pressed (body-2 in
        neutral-fg-secondary), cut with an ellipsis. What joins the name as the table narrows (the
        status dot, the "+N") stays on the name's line. A table with a description on any row, at
        any depth of `getSubRows`, is large: every row 56px, the md row's 8px above and below two 20px lines, so a row with none
        keeps its name alone, centered, and still lines up. */
    rowDescription?: (row: T) => string | null | undefined;
    /** Interactive metadata under the row's name (for example, linked resource badges). It takes
        the description's second line when present, so use either `rowMeta` or `rowDescription` for
        a row. As with a description, any row with metadata makes this a two-line table. */
    rowMeta?: (row: T) => React.ReactNode;
    /** The row's name for assistive tech. It names the link or the button when the main cell's
        text isn't a name (a log's first cell: a time, an id): say what opens. It also names the
        row's checkbox ("Select <name>") and its "more" button ("Actions for <name>"). */
    rowLabel?: (row: T) => string;
    /** The row a panel is showing: it stays marked. */
    isRowActive?: (row: T) => boolean;
    /** Decorates a rendered data row. Use for integrations that must attach a ref or transform to
        the table's own row element, such as drag-and-drop; the returned element must preserve it. */
    rowDecorator?: (row: T, element: React.ReactElement) => React.ReactElement;
    /** A row's child rows: the row then opens to show them, one step in (under its avatar, when it
        has one), in the same columns. Their keys (`getRowKey`) are unique across the whole table. */
    getSubRows?: (row: T) => T[] | undefined;
    /** A row's panel, across the table: the row then opens to show it. Nothing returned: that row
        doesn't open. */
    rowDetail?: (row: T) => React.ReactNode;
    /** Puts rows under header bands, one per group, each open until closed (or always open, with
        `collapsible: false`). A row with no group stays loose. */
    group?: TableGroup<T>;
    /** Rows can be selected: a checkbox on every row and in the header. */
    selectable?: boolean;
    /** The rows that need someone's attention: a red status dot on each row it names, its words the
        dot's tooltip ("Needs your attention"); nothing on the others. The dot has its own column, the
        table's own like the checkbox's: first of all, with no header, never sorted, resized, moved or
        dropped. */
    attention?: (row: T) => string | null | undefined;
    /** Rows a person drags into a new order: a drag column, first (before the selection), a grip on
        every row. The table then sorts by nothing and shows all its rows. */
    reorder?: TableReorder;
    /** What is selected: some rows of the page shown, or everything matching ("all"). Unset, the
        table keeps it. It is per page: the table clears it on a new page, sort, page size or total,
        and on a new `selectionScope`. */
    selection?: TableSelection;
    onSelectionChange?: (selection: TableSelection) => void;
    /** What the list is filtered by, as one string (the search and the filters, serialized). The
        table can't see them, and "all" means everything matching them: a new value clears the
        selection, so "all" never carries to another set of results that has the same count. A
        list with a search or filters and `selectable` must set it. */
    selectionScope?: string;
    /** What can be done with the selected rows, as data. While something is selected the toolbar
        is replaced by the selection's line: the count, these, and Clear. */
    bulkActions?: TableBulkAction[];
    /** menu (the default): one "Actions" button holds them all. exposed: the first two are buttons,
        the rest sit behind "More". */
    bulkActionsDisplay?: TableBulkDisplay;
    /** What is open: a row's key (open when true), and `group:<id>` for a group (open unless false).
        Unset, the table keeps it itself, starting from `defaultExpanded`. */
    expanded?: Record<string, boolean>;
    onExpandedChange?: (expanded: Record<string, boolean>) => void;
    defaultExpanded?: Record<string, boolean>;
    className?: string;
};
declare function DataTable<T extends RowData>({ columns: ownColumns, data, getRowKey, inMemory, header, title, titleBadges, titleHelp, titleHref, titleLink, tabs, exposedFilters: exposedFiltersProp, search: searchProp, filters: filtersProp, actions, toolbarVariant, overflow: overflowProp, onOverflowChange, cutColumn: cutShareProp, columnsMenu: columnsMenuProp, small, columnVisibility, onColumnVisibilityChange, rowActions, sort, onSortChange, defaultSort, scrollArea, height, maxHeight, minRows, pagination: givenPagination, motion, loading, emptyState, emptyDisplay, emptyCard, emptyMessage, filtered, filterChips: filterChipsProp, note, footer, above, rowHref, rowLink: RowLink, onRowOpen, canRowOpen, rowDescription, rowMeta, rowBadge, parentCount, rowAvatar, rowLabel, isRowActive, rowDecorator, selectable, attention, reorder, selection: selectionProp, onSelectionChange, selectionScope, bulkActions, bulkActionsDisplay, getSubRows, rowDetail, group, expanded, onExpandedChange, defaultExpanded, className, }: DataTableProps<T>): React.JSX.Element;

/** What stands before a chip's value: a status's dot in its Badge color (`dot`: the StatusDot's own
    settings, over the chip's medium center in a small halo), a person's avatar (drawn by the
    caller: it fills the 16px round box it is given), or an icon, gray or in a `color`. */
type FilterChipMark = {
    status: BadgeColor;
    dot?: Omit<StatusDotSpec, "color">;
} | {
    avatar: ReactNode;
} | {
    icon: IconComponent;
    color?: BadgeColor;
};
/** How a value's avatars are stacked: the Avatar group's own settings, under its own names. The
    chip hands them and every avatar to the group and does nothing of its own to them. Left out,
    they are the group's own: three avatars, then its count for the rest ("+2"), at the chip's
    16px, with no tooltip. `max` is the group's: how many are drawn before the count. `size` is
    any of the group's: 16 and 20px fit a 24px chip (4px and 2px above and below), 24px touches
    its edge, and a larger one sticks out of it. */
type FilterChipAvatarGroup = Pick<AvatarGroupProps, "max" | "size" | "tooltip">;
type FilterChipProps = Omit<ComponentProps<"div">, "children"> & {
    /** 3: label, condition, value. 1: the value alone, with its marks. Both end with the x. */
    parts?: 1 | 3;
    /** The first part's words: what is filtered. A one-part chip does not draw it, and is still
        named by it (the chip's and its x's accessible names). */
    label: string;
    /** The first part's icon, before the label. */
    icon?: IconComponent;
    /** The middle part's words: "is", "is any of", "contains". */
    condition?: string;
    /** The last part's words. */
    value: string;
    /** What stands before the value's words: status dots, avatars or icons. Three dots or icons
        are drawn at most; avatars all go to the Avatar group, which draws three and counts the
        rest unless `avatarGroup` gives it another `max`. */
    marks?: readonly FilterChipMark[];
    /** The Avatar group's own `max`, `size` and `tooltip`, for a value whose marks are avatars.
        Left out: three then the count, 16px, no tooltip. */
    avatarGroup?: FilterChipAvatarGroup;
    /** With it the condition is a button. Without, it is said like the label and does nothing. */
    onConditionClick?: () => void;
    onValueClick?: () => void;
    /** The x. */
    onRemove?: () => void;
};
/** One applied filter as a chip, by what it draws: in one Button group at xs, the label with its
    icon, the condition, the value with its marks, and the x. A one-part chip (`parts` 1) is its
    value and the x. It keeps its full width. The Filters' row (FilterChips) draws each of its
    filters through this chip, and gives its condition and its value their menus. */
declare function FilterChip(props: FilterChipProps): React.JSX.Element;

/** list: a row holds one of its values. multi: a row holds several. The rest have no list. */
/** toggle: an on/off filter. Its `label` names its row in the menu (“Show violations”); its one
    option is what being on means: the value the filter holds, and what its chip says, mark and
    words (“Violations only”). Two strings, since a row says what to do and a chip what is done. */
type FilterFieldType = "list" | "multi" | "text" | "number" | "date" | "toggle";
type FilterOption = {
    value: string;
    label: string;
    /** Its color, by the Badge's names: alone it is a status's dot; with an `icon` it is that
        icon's color (the intent's text color, as an icon beside text). */
    color?: BadgeColor;
    /** A status's dot (a `color` alone), its own settings: the StatusDot's, over the Filters' medium
        (6px) center in a small (2px) halo. */
    dot?: Omit<StatusDotSpec, "color">;
    /** Its own mark, drawn by the page: a person's avatar, as an `AvatarFace`. It fills the place
        the Avatar group gives it (20px in a menu's row, 16px in a chip). */
    mark?: ReactNode;
    /** Its own icon, before its name: gray like the chip's other icons, or in its `color`. */
    icon?: IconComponent;
    /** How many rows hold it, with every other filter applied (`filterCounts`). */
    count?: number;
    /** A badge after its name in the menu (a "Preview" mark). The chip shows the name alone. */
    badge?: BadgeSpec;
};
/** What a row holds for a field: a list's value or values, the text, the number, or the date. */
type FilterFieldValue = string | readonly string[] | number | Date | null | undefined;
type FilterField<Row = never> = {
    id: string;
    label: string;
    /** Several of its values, as a chip says them: "3 statuses". */
    plural: string;
    /** Says the field's kind: a pulse for a status, Aa for text, a clock for a date, # for a number. */
    icon: IconComponent;
    type: FilterFieldType;
    /** A badge after the field's name on its row in the Filter menu (a "Preview" mark). */
    badge?: BadgeSpec;
    /** A list's values. */
    options?: readonly FilterOption[];
    /** A list that takes one value at a time: a single choice, with no "is not" and no "is any of".
        None is chosen until one is picked; picking the chosen one again clears it. For a list whose
        source answers one value (a server that takes one status). */
    single?: boolean;
    /** The conditions it offers, by id, when it offers fewer than its kind ("is" alone, for a list
        whose source can't exclude). Unset, every condition its kind has. The menu, a new filter and
        an address keep to them. */
    conditions?: readonly string[];
    /** A line above this field in the menu: where a new group starts. */
    separator?: boolean;
    /** What a row holds for it. Only `applyFilters` and `filterCounts` read it. */
    get?: (row: Row) => FilterFieldValue;
};
/** One applied filter: a field, a condition, and what the condition asks for. One per field. */
type Filter = {
    field: string;
    condition: string;
    values: string[];
};

/** What every piece takes: the fields, what is applied, and how to change it. */
type FiltersProps = {
    fields: readonly FilterField[];
    filters: readonly Filter[];
    onFiltersChange: (next: Filter[]) => void;
    /** How many rows hold each value, by field id then value (`filterCounts`). Without it no count
        shows and no value is folded away. */
    counts?: Record<string, Record<string, number>>;
    /** This list's name among a page's filtered lists. The button and the chips are separate pieces
        that find each other on the page (a field picked in the menu opens its chip's input; focus
        returns to the button when the row empties); with two lists on one page, give each its own
        `scope`, the same on its button and its chips, so they never answer for the other. */
    scope?: string;
    /** The field at the top of the Filter menu, which finds a field or a value by its name. Unset,
        it is there once the menu lists DROPDOWN_MENU_SEARCH_MIN (8) fields or more, as any menu's search:
        a few rows need none. */
    search?: boolean;
};
type FilterButtonProps = FiltersProps & {
    /** The word beside the icon, where there is room. Off by default: on a bar it is an icon. */
    label?: boolean;
    /** The word itself: "Filter" unless said otherwise. */
    children?: ReactNode;
    /** The button's size: sm (28) in a table's toolbar. */
    size?: ChromeSize;
    /** The Button's look, the same as everything else on its bar: secondary, or ghost. Never a mix. */
    variant?: "secondary" | "ghost";
    /** In place of the Filter icon. */
    icon?: IconComponent;
    /** An icon after the word, as on any Button (a medium chevron, say). None by default. */
    iconEnd?: IconComponent;
};
/** The one Filter button: the Filter icon, and its word ("Filter") where `label` asks for it. No
    count. The icon takes the brand color while any filter is on. It never moves. */
declare function FilterButton({ children, icon, label, size, variant, iconEnd, ...props }: FilterButtonProps): React.JSX.Element;
/** The applied filters as chips, then "+" to add one and "Clear". Renders nothing while no filter
    is on. It draws no row of its own: its parent lays the chips out (a wrapping flex row with a
    gap). While everything fits whole, "Clear" ends the row at its right. The row is tight from the
    moment a value would have to be cut to keep it there: "Clear" then follows "+", and only while
    more than one filter is on (one chip's own x clears it). A tight row stays on one line as long
    as it can: chips give up their values' width first, and it wraps only when even their least
    widths don't fit. The last chip, "+" and "Clear" are one piece, so neither sits on a line alone
    (but under a row too narrow for the three, where they go under the chip rather than out of it).
    `overflow` scroll keeps the chips whole on one line that scrolls sideways (the ScrollArea: its
    fades, its thumb only under the pointer), with "+" and "Clear" outside it, always in reach. */
declare function FilterChips({ overflow, icon, ...props }: FiltersProps & {
    overflow?: "wrap" | "scroll"; /** Each chip's field icon, before its name. Shown unless said otherwise. */
    icon?: boolean;
}): React.JSX.Element | null;
/** "14 hidden by filters · Clear filters", for under the last row. Nothing while nothing is hidden. */
declare function FilterHiddenNote({ hidden, onClear, children }: {
    hidden: number;
    onClear: () => void; /** In place of "hidden by filters". */
    children?: ReactNode;
}): React.JSX.Element | null;

declare function Tabs({ className, orientation, ...props }: Tabs$1.Root.Props): React.JSX.Element;
declare const tabsListVariants: (props?: ({
    variant?: "line" | "simple" | "segment" | null | undefined;
    width?: "fill" | "hug" | null | undefined;
    size?: "md" | "sm" | "xs" | "xxs" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type TabsMotion = "auto" | "slide" | "fade" | "none";
type TabsFillProps = {
    /** How the selected fill moves to a newly chosen tab: slide (sliding and
     * resizing), fade (out on the old tab, in on the new), auto (slide when the
     * tabs are within slideDistance, fade when farther), or none (a jump). */
    motion?: TabsMotion;
    /** For motion="auto": the farthest apart, in px between tab centers, the fill slides. */
    slideDistance?: number;
};
/** The selected tab's fill, as the first child of a tab list: the ds TabsList,
 * the dashboard's, and the link tabs (components/layout/segmented-tab-nav.tsx),
 * whose list is data-slot="tabs-list" and whose tabs are data-slot="tabs-trigger",
 * the selected one data-active. For line, it is the 2px underline. */
declare function TabsFill({ motion, slideDistance }: TabsFillProps): React.JSX.Element | null;
declare function TabsList({ className, variant, width, size: asked, motion, slideDistance, children, ...props }: Tabs$1.List.Props & VariantProps<typeof tabsListVariants> & TabsFillProps): React.JSX.Element;
/** An icon-only tab's tooltip, whose text is the tab's label: TooltipContent's
 * props (`side`, `align`…), the Tooltip's `variant`, `anchor` and `glide`, and `delay`. */
type TabsTriggerTooltip = Omit<TooltipSettings, "children">;
type TabsTriggerVariant = "default" | "destructive";
/** A tab's badge: the Badge's own shape (BadgeSpec): label, color, emphasis, icons, title. */
type TabsTriggerBadge = BadgeSpec;
type TabsTriggerProps = Tabs$1.Tab.Props & {
    /** Icon before the label. */
    iconStart?: IconComponent;
    /** A status dot before the label, in the icon's place. */
    dot?: StatusDotSpec;
    /** With iconStart: the icon alone, the label in a tooltip and still the tab's
     * name. true, or the tooltip's settings; like a Button's tooltip, it shows at
     * once and centered, above the tab, or to its right in vertical tabs. */
    iconOnly?: boolean | TabsTriggerTooltip;
    /** An info icon after the label that explains the tab on hover (IconTooltip):
     * the text, or TooltipContent's props. Not on an icon-only tab. */
    iconTooltip?: IconTooltipProps["tooltip"];
    /** A count at the end of the tab, plain text a size under the label, after it (or an icon-only
     * tab's icon): 6px beside a 13px or 12px label, 5px beside an 11px one. A number is grouped
     * for the reader's locale (1,204); a string is shown as it is, for a capped count ("99+"). */
    count?: number | string;
    /** The count's color: neutral (muted, secondary on the selected tab), or a status's text color
     * (a red count of denials). */
    countColor?: BadgeColor;
    /** A badge at the end of the tab (a "Preview" mark), in the Badge's own shape as DropdownMenuItem and
     * ButtonGroupItem take it. The tab sizes it: the md Badge in a tab 28px tall or more, the sm
     * under that. It is decoration: not in the tab's name, which stays its label. */
    badge?: TabsTriggerBadge;
    /** destructive: a tab that leads to something dangerous (a Danger zone), in red. */
    variant?: TabsTriggerVariant;
};
declare function TabsTrigger({ className, iconStart: Start, dot, iconOnly, iconTooltip, count, countColor, badge, variant, children, ...props }: TabsTriggerProps): React.JSX.Element;
declare function TabsContent({ className, ...props }: Tabs$1.Panel.Props): React.JSX.Element;

/** The Badge's seven colors, and primary-underline: every value but primary is underlined. */
type TextLinkColor = "neutral" | "primary" | "primary-underline" | "success" | "warning" | "error" | "info" | "fuchsia";
/** The props of an `<a>`, and its style. `render` makes it another element: the app's own link. */
type TextLinkProps = useRender.ComponentProps<"a"> & {
    color?: TextLinkColor;
};
declare function TextLink({ color, className, style, render, ...props }: TextLinkProps): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;

type ToggleGroupProps<Value extends string> = ToggleGroup$1.Props<Value> & {
    size?: ChromeSize;
};
declare function ToggleGroup<Value extends string>({ size, className, ...props }: ToggleGroupProps<Value>): React.JSX.Element;
type ToggleGroupItemProps<Value extends string> = Omit<Toggle.Props<Value>, "children"> & {
    icon?: IconComponent;
    children?: ReactNode;
};
declare function ToggleGroupItem<Value extends string>({ icon: Icon, children, className, ...props }: ToggleGroupItemProps<Value>): React.JSX.Element;

/** How long a tooltip that shows cut text waits, in ms (the designer, Nov 18). */
declare const CUT_TEXT_TOOLTIP_DELAY = 200;
type TruncateProps = Omit<ComponentProps<"span">, "children"> & {
    children: ReactNode;
    /** What the tooltip says once the text is cut: the text itself unless set. `false` shows none. */
    tooltip?: ReactNode | false;
    /** The widest the text may be, in px or any CSS width. Without it, its container's width. */
    maxWidth?: number | string;
    /** Which side of the text the tooltip opens on. */
    side?: ComponentProps<typeof TooltipContent>["side"];
};
declare function Truncate({ children, tooltip, maxWidth, side, className, style, ...props }: TruncateProps): React.JSX.Element;

/** The dotted line alone, for an element that already has its own tooltip. `--hint-line` (1 by
    default) is its opacity: a place that shows the line only at a certain moment sets it to 0 and
    back (a table's row, under the pointer). */
declare const hintClassName: string;
type HintProps = Omit<ComponentProps<"span">, "children"> & {
    children: ReactNode;
    /** What the tooltip says: the fuller value, or what the value means. */
    tooltip: ReactNode;
    /** Which side of the text the tooltip opens on. */
    side?: ComponentProps<typeof TooltipContent>["side"];
    /** A tab stop, so the keyboard reaches the tooltip (the default). Off where the same words
        are already in the page for a screen reader and a stop per value would be too many: a
        table's cells. */
    focusable?: boolean;
    /** How long the pointer rests before the tooltip shows, ms; at once by default. A shortened
        number's waits as cut text does (CUT_TEXT_TOOLTIP_DELAY). */
    delay?: number;
};
declare function Hint({ children, tooltip, side, focusable, delay, className, ...props }: HintProps): React.JSX.Element;

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type HeadingProps = ComponentPropsWithoutRef<"h1"> & {
    /** Semantic heading level. The matching reader type scale is applied automatically. */
    as?: HeadingLevel;
    /** An optional control, such as a copy-link action for an anchored heading. */
    action?: ReactNode;
};
/** A semantic heading with the matching design-system type role. */
declare function Heading({ as, action, children, className, id, ...props }: HeadingProps): React.JSX.Element;

declare const bubbleVariants: (props?: ({
    variant?: "default" | "ghost" | "outline" | "destructive" | "secondary" | "muted" | "tinted" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function AIBubble({ variant, align, className, ...props }: React.ComponentProps<"div"> & VariantProps<typeof bubbleVariants> & {
    align?: "start" | "end";
}): React.JSX.Element;
declare function AIBubbleContent({ className, render, ...props }: useRender.ComponentProps<"div">): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
declare function AIMessage({ className, align, ...props }: React.ComponentProps<"div"> & {
    align?: "start" | "end";
}): React.JSX.Element;
declare function AIMessageContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AIMessageScrollerProvider(props: React.ComponentProps<typeof MessageScroller.Provider>): React.JSX.Element;
declare function AIMessageScroller({ className, ...props }: React.ComponentProps<typeof MessageScroller.Root>): React.JSX.Element;
declare function AIMessageScrollerViewport({ className, ...props }: React.ComponentProps<typeof MessageScroller.Viewport>): React.JSX.Element;
declare function AIMessageScrollerContent({ className, ...props }: React.ComponentProps<typeof MessageScroller.Content>): React.JSX.Element;
declare function AIMessageScrollerItem({ className, scrollAnchor, ...props }: React.ComponentProps<typeof MessageScroller.Item>): React.JSX.Element;
declare function AIMessageScrollerButton({ className, ...props }: React.ComponentProps<typeof MessageScroller.Button>): React.JSX.Element;
/** default: room to write over a row of controls, for a chat. compact: one line of text over the
    row of controls, 76px tall at rest, for a box that stands on a page. Its controls are 24px (its
    buttons take `size="xs"`) and sit 8px from the box's edges, at the sides and under them alike.
    It grows with what is typed. */
type AIComposerSize = "default" | "compact";
/** The frame a composer stands in on a page (tokens/ai-composer.css). Its padding and its radius are
    the two numbers: the composer's corner is the radius less the padding. While the composer has
    focus the tray is the focus band, at the size it has at rest, so no second box appears in it. */
declare function AIComposerTray({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AIComposer({ className, size, onMouseDown, ...props }: React.ComponentProps<"div"> & {
    size?: AIComposerSize;
}): React.JSX.Element;
declare function AIComposerTextarea({ className, ...props }: React.ComponentProps<typeof Textarea>): React.JSX.Element;
declare function AIComposerFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/** The composer's send, the box's one primary control: round, an up arrow, its size the composer's
    (24px in compact, 28px otherwise). Its target is larger than it looks: 40px with a mouse, 44 on
    touch, where it grows toward the inside of a compact box so it never leaves the box. Name it
    with `aria-label`. */
declare function AIComposerSend({ className, ...props }: OmitButtonProps<"color" | "emphasis" | "size" | "shape" | "iconStart" | "iconEnd" | "dot" | "children" | "loadingPlacement">): React.JSX.Element;
declare function AITrace({ className, ...props }: React.ComponentProps<"details">): React.JSX.Element;
declare function AITraceSummary({ className, ...props }: React.ComponentProps<"summary">): React.JSX.Element;
declare function AITraceLine({ className, ...props }: React.ComponentProps<"span"> & {
    status?: "running" | "error" | "pending";
}): React.JSX.Element;
declare function AITraceIcon({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function AITraceTitle({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function AITraceDescription({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function AITraceContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AIReasoning({ className, isStreaming, defaultOpen, open, ...props }: React.ComponentProps<"details"> & {
    isStreaming?: boolean;
    defaultOpen?: boolean;
}): React.JSX.Element;
declare function AIReasoningTrigger({ className, children, ...props }: React.ComponentProps<"summary">): React.JSX.Element;
declare function AIReasoningContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AISources({ className, ...props }: React.ComponentProps<"details">): React.JSX.Element;
declare function AISourcesTrigger({ className, count, children, ...props }: React.ComponentProps<"summary"> & {
    count: number;
}): React.JSX.Element;
declare function AISourcesContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AISource({ className, children, ...props }: React.ComponentProps<"a">): React.JSX.Element;
type AISuggestionsLineProps = {
    /** With `wrap={false}`: the first buttons that always show. The ones after are extras: each shows
     * only while the row keeps SUGGESTION_SPARE_ROOM free on each side, and the last goes first.
     * Unset, every button always shows. */
    atLeast?: number;
    /** With `wrap={false}`: how many buttons show, told when it changes, so a screen can offer the
     * ones put away somewhere else (a menu). */
    onShownChange?: (shown: number) => void;
};
type AISuggestionsProps = React.ComponentProps<"div"> & AISuggestionsLineProps & {
    /** `false` keeps the buttons on one line, whatever the room. As it narrows: the extras go (`atLeast`),
     * the buttons lose their start icons, then their labels are cut, the longest first, each whole in
     * its tooltip. Its children are AISuggestions. */
    wrap?: boolean;
};
declare function AISuggestions({ wrap, atLeast, onShownChange, className, ...props }: AISuggestionsProps): React.JSX.Element;
declare function AISuggestion({ suggestion, onSuggestion, children, className, ...props }: OmitButtonProps<"children" | "onClick"> & {
    suggestion: string;
    onSuggestion?: (suggestion: string) => void;
    children?: React.ReactNode;
}): React.JSX.Element;
declare function AIConfirmation({ className, ...props }: React.ComponentProps<typeof Card>): React.JSX.Element;
declare function AIConfirmationTitle({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function AIConfirmationActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AIPlan({ className, ...props }: React.ComponentProps<typeof Card>): React.JSX.Element;
declare function AIPlanHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AIPlanTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AIPlanDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function AIPlanContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AITask({ className, defaultOpen, open, ...props }: React.ComponentProps<"details"> & {
    defaultOpen?: boolean;
}): React.JSX.Element;
declare function AITaskTrigger({ title, className, children, ...props }: React.ComponentProps<"summary"> & {
    title?: React.ReactNode;
}): React.JSX.Element;
declare function AITaskContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AITaskItem({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AIContext({ usedTokens, maxTokens, className, ...props }: React.ComponentProps<"div"> & {
    usedTokens: number;
    maxTokens: number;
}): React.JSX.Element;
declare function AICodeBlock({ className, ...props }: React.ComponentProps<"pre">): React.JSX.Element;
declare const AITool: typeof AITrace;
declare const AIToolHeader: typeof AITraceSummary;
declare const AIToolContent: typeof AITraceContent;

/** The illustration behind an icon flow. `dots` is the Studio treatment. */
type IconFlowCardBackground = "dots" | "wash" | "plain";
/** The Badge palette, used to paint the illustration surface. */
type IconFlowCardColor = BadgeColor;
/** @deprecated Use `IconFlowCardColor`; retained for callers using `dotColor`. */
type IconFlowCardDotColor = IconFlowCardColor;
/** The shape used by every icon tile in the flow. */
type IconFlowCardShape = BadgeShape;
type IconFlowCardIconSize = "sm" | "md" | "lg";
/** One tile in an IconFlowCard. Supply any icon, logo, or other React node. */
type IconFlowCardIcon = {
    icon: ReactNode;
    /** `md` is the default; use `lg` for the focal icon in a flow. */
    size?: IconFlowCardIconSize;
    /** Announces an otherwise decorative icon to assistive technology. */
    label?: string;
};
type IconFlowCardProps = {
    title: ReactNode;
    description?: ReactNode;
    /** One or more icons. Connectors are added automatically between adjacent items. */
    icons: readonly IconFlowCardIcon[];
    /** The illustration surface behind the icon tiles. */
    background?: IconFlowCardBackground;
    /** The color used by dot and wash backgrounds. */
    color?: IconFlowCardColor;
    /** @deprecated Use `color`; retained for callers using the original dots-only API. */
    dotColor?: IconFlowCardDotColor;
    /** The shape used by every icon tile in the flow. */
    shape?: IconFlowCardShape;
    /** An optional right-aligned element next to the title, such as a Badge. */
    badge?: ReactNode;
    /** A small detail that is revealed when the card is hovered or focused. */
    hoverDetail?: ReactNode;
    clickable?: boolean;
    className?: string;
};
/**
 * A selectable Card with an icon-flow illustration, as used by Studio's
 * patterns and demos. It deliberately composes the current DS Card rather
 * than adding a second card primitive.
 */
declare function IconFlowCard({ title, description, icons, background, color, dotColor, shape, badge, hoverDetail, clickable, className, }: IconFlowCardProps): React.JSX.Element;

export { AVATAR_SIZE_PX as $, AIBubble as A, AIReasoning as B, AIReasoningContent as C, AIReasoningTrigger as D, AISource as E, AISources as F, AISourcesContent as G, AISourcesTrigger as H, AISuggestion as I, AISuggestions as J, AITask as K, type LogoComponent as L, AITaskContent as M, AITaskItem as N, AITaskTrigger as O, AITool as P, AIToolContent as Q, AIToolHeader as R, AITrace as S, AITraceContent as T, AITraceDescription as U, AITraceIcon as V, AITraceLine as W, AITraceSummary as X, AITraceTitle as Y, ALERT_ICONS as Z, AVATAR_SIZES as _, type LogoProps as a, CardToolbar as a$, Accordion as a0, type AccordionChevron as a1, AccordionContent as a2, type AccordionContentProps as a3, type AccordionDescriptionPosition as a4, type AccordionHoverArea as a5, AccordionItem as a6, type AccordionItemProps as a7, type AccordionProps as a8, type AccordionSeparator as a9, Button as aA, type ButtonColor as aB, type ButtonEmphasis as aC, ButtonGroup as aD, ButtonGroupItem as aE, type ButtonGroupItemBadge as aF, type ButtonGroupItemProps as aG, type ButtonGroupOrientation as aH, type ButtonGroupProps as aI, ButtonGroupText as aJ, type ButtonGroupVariant as aK, type ButtonPresetProps as aL, type ButtonProps as aM, type ButtonShape as aN, type ButtonTooltip as aO, CUT_TEXT_TOOLTIP_DELAY as aP, Card as aQ, CardAction as aR, CardContent as aS, type CardCount as aT, type CardCounts as aU, CardDescription as aV, CardFooter as aW, CardHeader as aX, type CardPadding as aY, CardTitle as aZ, type CardTone as a_, AccordionTrigger as aa, type AccordionTriggerProps as ab, type AccordionVariant as ac, ActivityChart as ad, type ActivityChartProps as ae, type ActivityChartSeries as af, Alert as ag, type AlertActionElement as ah, type AlertColor as ai, type AlertProps as aj, type AlertSize as ak, Avatar as al, AvatarFace as am, AvatarGroup as an, type AvatarGroupProps as ao, type AvatarProps as ap, type AvatarSize as aq, type AvatarTooltip as ar, BADGE_ICON_SIZE as as, Badge as at, type BadgeColor as au, type BadgeEmphasis as av, type BadgeProps as aw, type BadgeShape as ax, type BadgeSize as ay, type BadgeSpec as az, AIBubbleContent as b, type DropdownMenuMaxHeight as b$, type CardVariant as b0, Checkbox as b1, CheckboxGroup as b2, type CheckboxProps as b3, type ChoiceSize as b4, CodeBlock as b5, CodeBlockActions as b6, CodeBlockContent as b7, type CodeBlockContentProps as b8, CodeBlockCopyButton as b9, CommandInput as bA, CommandItem as bB, CommandList as bC, CommandSeparator as bD, CommandShortcut as bE, ContentTable as bF, ContentTableBody as bG, ContentTableCell as bH, ContentTableHead as bI, ContentTableHeader as bJ, type ContentTableProps as bK, ContentTableRow as bL, CopyButton as bM, type CopyButtonProps as bN, DECISION_ICON as bO, DROPDOWN_MENU_SEARCH_MIN as bP, DataTable as bQ, type DataTableProps as bR, type Decision as bS, DropdownMenu as bT, DropdownMenuContent as bU, DropdownMenuGroup as bV, DropdownMenuItem as bW, type DropdownMenuItemBadge as bX, type DropdownMenuItemEndAction as bY, type DropdownMenuItemProps as bZ, DropdownMenuLabel as b_, CodeBlockFilename as ba, CodeBlockFooter as bb, CodeBlockFullScreenButton as bc, CodeBlockHeader as bd, CodeBlockLine as be, CodeBlockPrompt as bf, type CodeBlockProps as bg, CodeBlockShowMoreButton as bh, CodeBlockTitle as bi, CodeBlockWrapButton as bj, type CodeLineMarks as bk, type CodeLineVariant as bl, CodeSnippet as bm, type CodeSnippetProps as bn, Collapsible as bo, CollapsibleContent as bp, type CollapsibleContentProps as bq, type CollapsibleProps as br, CollapsibleTrigger as bs, type CollapsibleTriggerProps as bt, ColorPicker as bu, type ColorPickerProps as bv, ComboboxTrigger as bw, Command as bx, CommandEmpty as by, CommandGroup as bz, createLogo as c, MetricCard as c$, DropdownMenuRadioGroup as c0, DropdownMenuRow as c1, DropdownMenuSeparator as c2, DropdownMenuSub as c3, DropdownMenuSubContent as c4, DropdownMenuSubTrigger as c5, DropdownMenuTrigger as c6, type DropdownMenuWidth as c7, EmptyState as c8, type EmptyStateAction as c9, Hint as cA, type HintProps as cB, ICON_PICKER_ICON_SIZES as cC, IconFlowCard as cD, type IconFlowCardBackground as cE, type IconFlowCardColor as cF, type IconFlowCardDotColor as cG, type IconFlowCardIcon as cH, type IconFlowCardIconSize as cI, type IconFlowCardProps as cJ, type IconFlowCardShape as cK, IconPicker as cL, type IconPickerIconSize as cM, type IconPickerProps as cN, type IconPickerValue as cO, IconTooltip as cP, type IconTooltipProps as cQ, InlineCode as cR, type InlineCodeProps as cS, Input as cT, type InputProps as cU, Kbd as cV, KbdGroup as cW, Loader as cX, type LoaderSize as cY, MODAL_CUT_SHARE as cZ, MODAL_SCROLL_AREA as c_, type EmptyStateIcon as ca, type EmptyStateProps as cb, Field as cc, FieldGroup as cd, type FieldGroupProps as ce, type FieldProps as cf, FilterButton as cg, type FilterButtonProps as ch, FilterChip as ci, type FilterChipAvatarGroup as cj, type FilterChipMark as ck, type FilterChipProps as cl, FilterChips as cm, FilterHiddenNote as cn, type FiltersProps as co, Flow as cp, FlowAddStepEdge as cq, type FlowAddStepEdgeData as cr, type FlowAddStepEdgeType as cs, FlowEdge as ct, FlowNode as cu, type FlowProps as cv, type FlowStepTarget as cw, Heading as cx, type HeadingLevel as cy, type HeadingProps as cz, AICodeBlock as d, type ScrollAreaScrollbar as d$, type MetricCardProps as d0, type MetricCardSeries as d1, type MetricCardWrite as d2, Modal as d3, ModalBody as d4, ModalClose as d5, ModalConfirmation as d6, type ModalConfirmationProps as d7, ModalContent as d8, ModalDescription as d9, ProgressBar as dA, type ProgressBarColor as dB, type ProgressBarOrientation as dC, type ProgressBarPart as dD, type ProgressBarPartColor as dE, type ProgressBarParts as dF, type ProgressBarProps as dG, type ProgressBarSize as dH, ProgressRing as dI, type ProgressRingProps as dJ, type ProgressRingSize as dK, Radio as dL, RadioGroup as dM, type RadioProps as dN, SCROLL_AREA_PRESETS as dO, STATUS_DOT_FILL as dP, STATUS_DOT_HALO_SIZES as dQ, STATUS_DOT_HALO_SIZE_PX as dR, STATUS_DOT_PLACEMENTS as dS, STATUS_DOT_SIZES as dT, STATUS_DOT_SIZE_PX as dU, ScrollArea as dV, type ScrollAreaFadeCurve as dW, type ScrollAreaFadeSize as dX, type ScrollAreaInset as dY, type ScrollAreaOrientation as dZ, type ScrollAreaScrollSize as d_, ModalFooter as da, ModalHeader as db, ModalPreview as dc, ModalSection as dd, type ModalSectionEnd as de, type ModalSectionLine as df, type ModalSize as dg, ModalTitle as dh, ModalTrigger as di, NativeSelect as dj, NativeSelectOptGroup as dk, NativeSelectOption as dl, type NativeSelectProps as dm, PROGRESS_BAR_COLORS as dn, PROGRESS_BAR_PART_COLORS as dp, PROGRESS_RING_GAP as dq, PROGRESS_RING_SIZES as dr, Pagination as ds, type PaginationProps as dt, Popover as du, PopoverContent as dv, PopoverDescription as dw, PopoverHeader as dx, PopoverTitle as dy, PopoverTrigger as dz, AIComposer as e, type TableEmptyState as e$, type ScrollAreaSettings as e0, Select as e1, SelectContent as e2, SelectGroup as e3, SelectItem as e4, SelectLabel as e5, SelectScrollDownButton as e6, SelectScrollUpButton as e7, SelectSeparator as e8, SelectTrigger as e9, StatusDot as eA, type StatusDotColor as eB, type StatusDotHalo as eC, type StatusDotHaloSize as eD, type StatusDotPlacement as eE, type StatusDotProps as eF, type StatusDotSize as eG, type StatusDotSpec as eH, Switch as eI, SwitchGroup as eJ, type SwitchProps as eK, type SwitchSize as eL, TABLE_ADDRESS_MIN as eM, TABLE_BAR_GAP as eN, TABLE_BAR_WIDTH as eO, TABLE_DRAG_WIDTH as eP, TABLE_SCROLL_AREA as eQ, TABLE_SELECT_WIDTH as eR, Table as eS, TableBar as eT, TableBody as eU, type TableBulkAction as eV, type TableBulkDisplay as eW, TableCell as eX, TableCodeCopy as eY, type TableColumn as eZ, TableCopyButton as e_, SelectValue as ea, Sidebar as eb, SidebarContent as ec, SidebarFooter as ed, SidebarGroup as ee, SidebarGroupAction as ef, SidebarGroupContent as eg, SidebarGroupLabel as eh, SidebarHeader as ei, SidebarInput as ej, SidebarInset as ek, SidebarItem as el, SidebarMenu as em, SidebarMenuAction as en, SidebarMenuBadge as eo, SidebarMenuButton as ep, SidebarMenuItem as eq, SidebarMenuSlot as er, SidebarMenuSub as es, SidebarMenuSubButton as et, SidebarMenuSubItem as eu, SidebarProvider as ev, SidebarRail as ew, SidebarSeparator as ex, SidebarTitle as ey, SidebarTrigger as ez, AIComposerFooter as f, shellPromptIndex as f$, type TableExposedFilter as f0, TableFloorsProvider as f1, type TableGroup as f2, TableHead as f3, TableHeader as f4, type TableHeaderPlacement as f5, TableInlineCode as f6, TableLink as f7, type TableMotion as f8, TableNone as f9, type TextareaProps as fA, ToggleGroup as fB, ToggleGroupItem as fC, type ToggleGroupItemProps as fD, type ToggleGroupProps as fE, type TokenColor as fF, Tooltip as fG, TooltipContent as fH, TooltipProvider as fI, TooltipTrigger as fJ, Truncate as fK, type TruncateProps as fL, agoColumn as fM, animatedIconByName as fN, badgeVariants as fO, buttonLabel as fP, buttonVariants as fQ, codeBlockCopyValue as fR, dateColumn as fS, dropdownMenuRowClassName as fT, highlightJson as fU, hintClassName as fV, iconByName as fW, logoByName as fX, numberColumn as fY, selectTriggerClassName as fZ, selectTriggerIconClassName as f_, type TableOverflow as fa, type TablePagination as fb, type TableReorder as fc, TableRow as fd, type TableRowAction as fe, TableShort as ff, type TableSort as fg, type TableSortDirection as fh, TableSortHeader as fi, TableStatus as fj, TableStatusDot as fk, type TableTabs as fl, type TableToolbarVariant as fm, TableViewProvider as fn, Tabs as fo, TabsContent as fp, TabsFill as fq, TabsList as fr, type TabsMotion as fs, TabsTrigger as ft, type TabsTriggerTooltip as fu, type TabsTriggerVariant as fv, TextLink as fw, type TextLinkColor as fx, type TextLinkProps as fy, Textarea as fz, AIComposerSend as g, statusColumn as g0, statusDotCutout as g1, statusDotHaloSizeIn as g2, statusDotSizeIn as g3, tableActionsWidth as g4, tableLadder as g5, tableTemplate as g6, tabsListVariants as g7, tokenColorCss as g8, useSidebar as g9, withoutRemovedLines as ga, AIComposerTextarea as h, AIComposerTray as i, AIConfirmation as j, AIConfirmationActions as k, AIConfirmationTitle as l, AIContext as m, AIMessage as n, AIMessageContent as o, AIMessageScroller as p, AIMessageScrollerButton as q, AIMessageScrollerContent as r, AIMessageScrollerItem as s, AIMessageScrollerProvider as t, AIMessageScrollerViewport as u, AIPlan as v, AIPlanContent as w, AIPlanDescription as x, AIPlanHeader as y, AIPlanTitle as z };
