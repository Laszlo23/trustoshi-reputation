"use client";

/**
 * @deprecated Navigation moved to `components/layout/Sidebar.tsx` inside `AppLayout`.
 * Retained for reference; not mounted from root layout.
 */

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  Row,
  Flex,
  Column,
  SmartLink,
  Text,
  IconButton,
  Dialog,
  ElementType,
} from "@once-ui-system/core";

import { WalletConnectBar } from "@/components/trustoshi/WalletConnect";
import { BaseConnectBar } from "@/components/trustoshi/BaseConnectBar";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" as const },
  { href: "/leaderboard", label: "Leaderboard", icon: "leaderboard" as const },
  { href: "/tasks", label: "Tasks", icon: "tasks" as const },
  { href: "/predictions", label: "Predictions", icon: "predictions" as const },
];

function pathMatches(href: string, pathname: string) {
  if (pathname === href) return true;
  if (href === "/") return false;
  return pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        borderBottom: "1px solid var(--neutral-border-weak)",
        background: "var(--surface-background)",
        backdropFilter: "var(--backdrop-filter)",
      }}
    >
      <Row
        fillWidth
        maxWidth="l"
        className="mx-auto w-full"
        paddingX="16"
        paddingY="12"
        horizontal="between"
        vertical="center"
        gap="12"
      >
        <ElementType href="/">
          <Row vertical="center" gap="12">
            <Image
              src="/trustoshiLogo.png"
              alt="Trustoshi"
              width={40}
              height={40}
              priority
              className="h-9 w-9 shrink-0 object-contain md:h-10 md:w-10"
            />
            <Text as="span" variant="heading-strong-s" onBackground="neutral-strong">
              Trustoshi
            </Text>
          </Row>
        </ElementType>

        <Flex horizontal="center" vertical="center" gap="4" className="hidden md:flex">
          {links.map((l) => {
            const active = pathMatches(l.href, pathname);
            return (
              <SmartLink
                key={l.href}
                href={l.href}
                prefixIcon={l.icon}
                iconSize="s"
                unstyled
                className="radius-m px-12 py-8 transition-micro-medium"
                style={{
                  gap: "var(--static-space-8)",
                  alignItems: "center",
                  textDecoration: "none",
                  ...(active
                    ? {
                        background: "var(--brand-alpha-medium)",
                        color: "var(--brand-on-background-strong)",
                        boxShadow: "var(--shadow-xs)",
                      }
                    : {
                        color: "var(--neutral-on-background-medium)",
                      }),
                }}
              >
                <Text as="span" variant="label-default-s">
                  {l.label}
                </Text>
              </SmartLink>
            );
          })}
        </Flex>

        <Row vertical="center" gap="8" horizontal="end" fitWidth>
          <Flex gap="8" vertical="center" className="hidden sm:flex">
            <WalletConnectBar compact={false} />
            <BaseConnectBar />
          </Flex>
          <Flex gap="8" vertical="center" className="flex sm:hidden">
            <WalletConnectBar compact />
            <BaseConnectBar className="justify-start" />
          </Flex>
          <IconButton
            className="md:hidden"
            icon="document"
            variant="secondary"
            size="m"
            tooltip="Menu"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          />
        </Row>
      </Row>

      <Dialog isOpen={menuOpen} onClose={closeMenu} title="Navigate">
        <Column gap="12" paddingTop="8">
          {links.map((l) => {
            const active = pathMatches(l.href, pathname);
            return (
              <SmartLink
                key={l.href}
                href={l.href}
                prefixIcon={l.icon}
                iconSize="m"
                fillWidth
                unstyled
                onClick={closeMenu}
                className="radius-m px-16 py-12"
                style={{
                  gap: "var(--static-space-12)",
                  alignItems: "center",
                  width: "100%",
                  textDecoration: "none",
                  ...(active
                    ? {
                        background: "var(--brand-alpha-medium)",
                        color: "var(--brand-on-background-strong)",
                      }
                    : {
                        color: "var(--neutral-on-background-strong)",
                      }),
                }}
              >
                <Text as="span" variant="label-default-m">
                  {l.label}
                </Text>
              </SmartLink>
            );
          })}
        </Column>
      </Dialog>
    </header>
  );
}
