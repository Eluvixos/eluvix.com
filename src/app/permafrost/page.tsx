import type { Metadata } from 'next';
import { PermafrostProductView } from '../../components/PermafrostProductView';

export const metadata: Metadata = {
  title:
    'Eluvix Permafrost | Zero-Trust Immutable Backup Vault (:8333 WORM S3 + :8007 PBS + OpenZFS Holds)',
  description:
    'Single-purpose Linux 6.12 LTS immutable backup vault for Proxmox VE, TrueNAS, Veeam v12+, and Kopia/Restic: S3 Object Lock COMPLIANCE, append-only Embedded PBS, OpenZFS kernel holds, and a zero-privilege pure-Go :8443 Glass Console.',
  alternates: {
    canonical: 'https://eluvix.com/permafrost/',
  },
};

export default function PermafrostPage() {
  return <PermafrostProductView canonicalRoute="/permafrost" />;
}
