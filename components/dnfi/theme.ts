/**
 * Brand palette, sampled directly from the live perla-food.com by measuring
 * each colour's painted area on the page. The real site is blue + yellow +
 * white only — it carries no cream, brown, maroon or tan, so those tones
 * (inherited from the DNFI template this site was ported from) are retired.
 *
 * Tailwind arbitrary values can't read TS constants, so class strings still
 * spell the hex literally (e.g. bg-[#00538B]). These constants are the
 * reference for those literals — keep the two in step.
 */

/** Dominant page background on the real site, by a wide margin. */
export const BLUE = "#00538B";

/** Deep navy — the wave bands and the darkest surfaces. */
export const NAVY = "#0C3057";

/** Brand yellow, as used for CTAs and surfaces. */
export const YELLOW = "#F9B418";

/** Slightly warmer yellow the real site uses for text and icons. */
export const YELLOW_TEXT = "#FFB71B";

/** Light surface. The real site's light panels are effectively white. */
export const WHITE = "#FFFFFF";

/** Faint blue-tinted wash, for a light section that needs to differ from WHITE. */
export const MIST = "#F2F7FA";
