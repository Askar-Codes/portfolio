"use client";

import {
  ArrowUpRight,
  CodeXml,
  Mail,
  Send,
  type LucideIcon,
} from "lucide-react";
import { sectionIds, site } from "@/content/site";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { cn, displayTelegram, displayUrl } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Channel = {
  key: string;
  label: string;
  href: string;
  value: string;
  icon: LucideIcon;
};

export function Contact() {
  const { t } = useTranslation();

  const channels: Channel[] = [
    {
      key: "github",
      label: t.contact.channels.github,
      href: site.github,
      value: site.github ? displayUrl(site.github) : t.contact.linkNotSet,
      icon: CodeXml,
    },
    {
      key: "telegram",
      label: t.contact.channels.telegram,
      href: site.telegram,
      value: site.telegram
        ? displayTelegram(site.telegram)
        : t.contact.linkNotSet,
      icon: Send,
    },
    {
      key: "email",
      label: t.contact.channels.email,
      href: site.email ? `mailto:${site.email}` : "",
      value: site.email || t.contact.linkNotSet,
      icon: Mail,
    },
  ];

  return (
    <Section id={sectionIds.contact} labelledBy="contact-title">
      <Container>
        <Reveal>
          <SectionHeading
            index="06"
            label={t.contact.label}
            title={t.contact.title}
            description={t.contact.description}
            id="contact-title"
          />
        </Reveal>

        <div className="mt-11 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((channel, index) => {
            const Icon = channel.icon;
            const isActive = channel.href !== "";

            return (
              <Reveal key={channel.key} delay={index * 0.04}>
                {isActive ? (
                  <a
                    href={channel.href}
                    {...(/^https?:\/\//.test(channel.href)
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-surface/60 p-4 transition-colors duration-200 hover:border-accent/40 hover:bg-surface"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon
                        size={17}
                        aria-hidden="true"
                        className="shrink-0 text-accent"
                      />
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                          {channel.label}
                        </span>
                        <span className="mt-1 block truncate text-sm text-ink">
                          {channel.value}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-colors duration-200 group-hover:text-accent"
                    />
                  </a>
                ) : (
                  <div
                    className={cn(
                      "flex h-full items-center justify-between gap-3 rounded-xl border border-dashed border-line bg-surface/30 p-4",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon
                        size={17}
                        aria-hidden="true"
                        className="shrink-0 text-muted"
                      />
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                          {channel.label}
                        </span>
                        <span className="mt-1 block truncate text-sm text-muted">
                          {channel.value}
                        </span>
                      </span>
                    </span>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
