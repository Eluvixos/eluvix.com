'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Cpu,
  Layers,
  ArrowRightLeft,
  FileCode,
  Activity,
  GitBranch,
  Code2,
  Search,
  X,
  Palette,
  Database,
  HardDrive,
  KeyRound,
  Bug,
  Boxes,
  Crosshair,
  Users,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { RELEASE_TAG } from '@/lib/release';
import type { NavEntry, NavManifest, NavSection } from './navTypes';
import { siteEntryHref } from './navTypes';

/**
 * Section icons, keyed by nav.yaml section title. nav.yaml carries no
 * icon field; this map keeps the sidebar's look. Unknown sections fall
 * back to BookOpen.
 */
const SECTION_ICONS: Record<string, LucideIcon> = {
  'Getting Started': BookOpen,
  'Deployment Topologies': Layers,
  'Architecture & Engine': Cpu,
  'High Availability (HA)': ArrowRightLeft,
  'Ring-0 & Host Defense': Bug,
  'Post-Quantum & VPN': KeyRound,
  'Identity, OpenLDAP & SSO': Users,
  'ZFS NAS & Vault Storage': Database,
  'Kubernetes (K3s) & VOW': Layers,
  'KVM & LXC Hypervisor': Boxes,
  'Vigilante Autonomous SOC': Crosshair,
  'Sovereign AI, MCP & CLI': Sparkles,
  'Threat Defense & DNS': ShieldAlert,
  'Migration Studio': FileCode,
  'Live Observability': Activity,
  'Appliance & Telemetry': HardDrive,
  'GitOps & /etc Audit': GitBranch,
  'API & Terraform': Code2,
  'Theming & Ecosystem': Palette,
};

interface DocsSidebarProps {
  nav: NavManifest;
  onClose?: () => void;
}

export function DocsSidebar({ nav, onClose }: DocsSidebarProps) {
  const pathname = usePathname();
  const [search, setSearch] = useState('');

  const guideCount = useMemo(() => {
    const slugs = new Set<string>();
    for (const section of nav.sections) {
      for (const entry of section.entries) {
        if (entry.status === 'live') slugs.add(entry.slug);
      }
    }
    return slugs.size;
  }, [nav]);

  const filteredNavigation = useMemo(() => {
    if (!search.trim()) return nav.sections;
    const q = search.toLowerCase();

    return nav.sections
      .map((section) => {
        const matchingEntries = section.entries.filter((entry) =>
          entry.title.toLowerCase().includes(q),
        );
        if (
          matchingEntries.length > 0 ||
          section.title.toLowerCase().includes(q)
        ) {
          return {
            ...section,
            entries:
              matchingEntries.length > 0 ? matchingEntries : section.entries,
          };
        }
        return null;
      })
      .filter(Boolean) as NavSection[];
  }, [search, nav]);

  return (
    <aside className="w-full h-full flex flex-col bg-[#000000] border-r-2 border-[#3a3a3a] font-mono">
      {/* Search Header */}
      <div className="p-3 border-b-2 border-[#3a3a3a]">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#00e5ff]" />
          <input
            type="text"
            placeholder="Search index..."
            aria-label="Search documentation"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-[#090909] border-2 border-[#3a3a3a] text-xs text-[#f3f2f2] placeholder-[#c8c8c8] focus:outline-none focus:border-[#f7f715]"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#c8c8c8] hover:text-[#f7f715]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Nav Link Tree */}
      <nav aria-label="Documentation" className="flex-1 overflow-y-auto p-3 space-y-5 text-xs">
        {filteredNavigation.map((section) => {
          const Icon = SECTION_ICONS[section.title] ?? BookOpen;
          return (
            <div key={section.title} className="space-y-1">
              <div className="flex items-center gap-2 px-2 py-1 text-[#f7f715] font-black tracking-wider uppercase text-[11px]">
                <Icon className="w-3.5 h-3.5 text-[#00e5ff]" />
                <span>{section.title}</span>
              </div>
              <ul className="space-y-0.5 ml-2 border-l-2 border-[#3a3a3a] pl-2">
                {section.entries.map((entry: NavEntry) => {
                  const href = siteEntryHref(entry);
                  const isActive = pathname === href.split('#')[0];
                  return (
                    <li key={`${entry.slug}#${entry.anchor ?? ''}:${entry.title}`}>
                      {entry.status === 'live' ? (
                        <Link
                          href={href}
                          onClick={onClose}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center justify-between px-2 py-1.5 ${
                            isActive
                              ? 'bg-[#f7f715] text-[#000000] font-black'
                              : 'text-[#f3f2f2] hover:bg-[#090909] hover:text-[#00e5ff]'
                          }`}
                        >
                          <span className="truncate">{entry.title}</span>
                          {entry.badge && (
                            <span className={`ml-2 shrink-0 whitespace-nowrap text-[10px] px-1 py-0.5 font-black ${
                              isActive ? 'bg-[#000000] text-[#f7f715]' : 'bg-[#0808f4] text-[#f3f2f2]'
                            }`}>
                              {entry.badge}
                            </span>
                          )}
                        </Link>
                      ) : (
                        <span
                          className="flex items-center justify-between px-2 py-1.5 text-[#7a7a7a]"
                          title="Guide not migrated yet"
                        >
                          <span className="truncate">{entry.title}</span>
                          {entry.badge && (
                            <span className="ml-2 shrink-0 whitespace-nowrap text-[10px] px-1 py-0.5 bg-[#111111] text-[#7a7a7a] font-mono">
                              {entry.badge}
                            </span>
                          )}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Footer Status */}
      <div className="p-3 border-t-2 border-[#3a3a3a] text-[11px] text-[#c8c8c8] flex items-center justify-between">
        <span className="font-bold">ELUVIXOS {RELEASE_TAG}</span>
        <span className="text-[#00d455] font-black">{guideCount} GUIDES</span>
      </div>
    </aside>
  );
}
