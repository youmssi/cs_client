import type { Navbar as NavbarType } from '@/types';

import {
  Navbar as ResizableNavbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { LocaleLink } from "@/components/locale-link";
import { CtaLink } from "@/features/booking";
import { Button } from "@/components/ui/button";
import { LocaleSwitcher } from "@/components/locale-switcher";

interface NavbarProps {
  navbar: NavbarType;
}

export function Navbar({ navbar }: Readonly<NavbarProps>) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems =
    navbar.left_navbar_items
      ?.filter((item) => item.text && item.URL)
      .map((item) => ({
        name: item.text as string,
        link: item.URL as string,
      })) ?? [];

  const buttonVariantMap: Record<
    string,
    "default" | "outline" | "ghost" | "destructive" | "secondary" | "link"
  > = {
    default: "default",
    outline: "outline",
    ghost: "ghost",
    destructive: "destructive",
    secondary: "secondary",
    link: "link",
  };

  return (
    <ResizableNavbar className="w-full bg-transparent">
      <NavBody className="max-w-[1060px] text-brand-ink">
        <div className="mx-auto w-full max-w-[calc(100%-32px)] sm:max-w-[calc(100%-48px)] md:max-w-[calc(100%-64px)] lg:max-w-[700px] lg:w-[700px] h-10 sm:h-11 md:h-12 py-1.5 sm:py-2 px-3 sm:px-4 md:px-4 pr-2 bg-brand-surface backdrop-blur-sm shadow-[0px_0px_0px_2px_white] overflow-hidden flex justify-between items-center relative z-30">
          <div className="flex items-center">
            <div className="flex items-center">
              <NavbarLogo logo={navbar.logo} />
            </div>
            <div className="pl-2 sm:pl-3 md:pl-4 hidden md:flex">
              <NavItems
                items={navItems}
                className="flex flex-row gap-1 md:gap-2"
                linkClassName="text-[rgba(49,45,43,0.80)] text-xs md:text-[13px] font-medium leading-[14px]"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {navbar.right_navbar_items?.map((button) => (
              <Button
                key={button.id}
                variant={button.variant ? buttonVariantMap[button.variant] ?? "default" : "default"}
                asChild
              >
                <CtaLink href={button.URL ?? "#"} target={button.target ?? "_self"}>
                  {button.text}
                </CtaLink>
              </Button>
            ))}
            <LocaleSwitcher className="h-9 px-3 rounded-md justify-center text-xs font-medium" />
          </div>
        </div>
      </NavBody>

      <MobileNav className="bg-brand-surface">
        <MobileNavHeader>
          <NavbarLogo logo={navbar.logo} />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu isOpen={isMobileMenuOpen} className="bg-brand-surface border-brand-ink/10">
          {navItems.map((item) => (
            <LocaleLink
              key={`mobile-link-${item.name}-${item.link}`}
              href={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="relative text-brand-ink"
            >
              <span className="block">{item.name}</span>
            </LocaleLink>
          ))}
          <div className="flex w-full flex-col gap-4">
            {navbar.right_navbar_items?.map((button) => (
              <Button
                key={button.id}
                variant={button.variant ? buttonVariantMap[button.variant] ?? "default" : "default"}
                asChild
              >
                <CtaLink
                  href={button.URL ?? "#"}
                  target={button.target ?? "_self"}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {button.text}
                </CtaLink>
              </Button>
            ))}
            <div className="w-full">
              <LocaleSwitcher className="w-full" />
            </div>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </ResizableNavbar>
  );
}
