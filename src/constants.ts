import type { Props } from "astro";
import IconGitHub from "@/assets/icons/IconGitHub.svg";
import IconBrandX from "@/assets/icons/IconBrandX.svg";
import IconLinkedin from "@/assets/icons/IconLinkedin.svg";
import IconMail from "@/assets/icons/IconMail.svg";
import IconScholar from "@/assets/icons/IconScholar.svg";
import IconTelegram from "@/assets/icons/IconTelegram.svg";
import { SITE } from "@/config";

interface Social {
  name: string;
  href: string;
  linkTitle: string;
  icon: (_props: Props) => Element;
  // An email address kept out of the page source: base64 of the address
  // reversed. Socials.astro decodes it into a mailto: link only when a reader
  // hovers, focuses, taps or clicks the icon. To change it, run
  //   python3 -c "import base64;print(base64.b64encode('ADDRESS'[::-1].encode()).decode())"
  mail?: string;
}

export const SOCIALS: Social[] = [
  {
    name: "Scholar",
    href: "https://scholar.google.com/citations?user=DPt626YAAAAJ&hl",
    linkTitle: `${SITE.title} on Scholar`,
    icon: IconScholar,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/aseemrb/",
    linkTitle: `${SITE.title} on LinkedIn`,
    icon: IconLinkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/aseemrb",
    linkTitle: `${SITE.title} on GitHub`,
    icon: IconGitHub,
  },
  {
    name: "X",
    href: "https://x.com/aseemrb",
    linkTitle: `${SITE.title} on X`,
    icon: IconBrandX,
  },
  {
    name: "Telegram",
    href: "https://t.me/aseemrb",
    linkTitle: `${SITE.title} on Telegram`,
    icon: IconTelegram,
  },
  {
    name: "Email",
    href: "#",
    linkTitle: `Email ${SITE.title}`,
    icon: IconMail,
    mail: "ZW0uYnJtZWVzYUBvbGxlaA==",
  },
] as const;

export const SHARE_LINKS: Social[] = [
  // {
  //   name: "WhatsApp",
  //   href: "https://wa.me/?text=",
  //   linkTitle: `Share this post via WhatsApp`,
  //   icon: IconWhatsapp,
  // },
  // {
  //   name: "Facebook",
  //   href: "https://www.facebook.com/sharer.php?u=",
  //   linkTitle: `Share this post on Facebook`,
  //   icon: IconFacebook,
  // },
  // {
  //   name: "X",
  //   href: "https://x.com/intent/post?url=",
  //   linkTitle: `Share this post on X`,
  //   icon: IconBrandX,
  // },
  // {
  //   name: "Telegram",
  //   href: "https://t.me/share/url?url=",
  //   linkTitle: `Share this post via Telegram`,
  //   icon: IconTelegram,
  // },
  // {
  //   name: "Pinterest",
  //   href: "https://pinterest.com/pin/create/button/?url=",
  //   linkTitle: `Share this post on Pinterest`,
  //   icon: IconPinterest,
  // },
  // {
  //   name: "Mail",
  //   href: "mailto:?subject=See%20this%20post&body=",
  //   linkTitle: `Share this post via email`,
  //   icon: IconMail,
  // },
] as const;

