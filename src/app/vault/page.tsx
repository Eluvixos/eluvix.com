import type { Metadata } from 'next';
import { PermafrostProductView } from '../../components/PermafrostProductView';

export const metadata: Metadata = {
  title:
    'Eluvix Permafrost (Vault Edition) | Immutable Backup Vault for Proxmox, TrueNAS & Enterprise S3',
  description:
    'EluvixOS Vault Edition (Eluvix Permafrost): dual-protocol :8333 S3 Object Lock COMPLIANCE + :8007 append-only Proxmox Backup Server + daily OpenZFS kernel holds + :8443 Glass Console.',
  alternates: {
    canonical: 'https://eluvix.com/permafrost/',
  },
};

export default function VaultAliasPage() {
  return <PermafrostProductView canonicalRoute="/vault" />;
}
