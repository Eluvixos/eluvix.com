// Renderer for a docs guide: the MDX lives in the docs submodule
// (eluvix.com/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/identity-openldap-sso.mdx';

export const metadata: Metadata = {
  title: 'Unified Identity: Embedded OpenLDAP, SSSD, axonwall-opshell & Enterprise SSO | EluvixOS Documentation',
  description: 'Technical documentation for the EluvixOS Unified Identity Architecture: zero-touch embedded OpenLDAP (cn=config + ppolicy) & SSSD lightweight tier, FreeIPA enterprise super mode in K3s (3-node definition, 2-node degraded, spike-gated runtime), RADIUS EAP-TTLS/PAP + EAP-TLS with no MS-CHAPv2 and no lightweight Kerberos, 4-tier RBAC with hardened axonwall-opshell, automatic plugin LDAP provisioning, active-active LDAPS syncrepl HA, OIDC/Entra/Okta/Google SSO, Zero-Trust IAP, and self-service VPN onboarding.',
  alternates: { canonical: canonicalDocsUrl('/identity-openldap-sso') },
};

export default function IdentityOpenldapSsoGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
