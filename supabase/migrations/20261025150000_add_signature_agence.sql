-- Signature du responsable sur les devis (case « Pour l'agence »).
-- Stockée en data-URI PNG : le PDF reste autonome, sans URL distante.
-- Vide = aucune signature imprimée, le gabarit affiche la case à signer à la main.
alter table public.settings
  add column if not exists signature_agence text not null default '';

comment on column public.settings.signature_agence is
  'Signature du responsable, PNG data-URI, imprimée dans la case « Pour l''agence » des devis. Vide = pas de signature.';
