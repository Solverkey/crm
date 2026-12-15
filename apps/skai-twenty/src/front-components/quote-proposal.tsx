import { useCallback, useEffect, useMemo, useState } from 'react';

import { RestApiClient } from 'twenty-client-sdk/rest';
import { copyToClipboard, enqueueSnackbar, useSelectedRecordIds } from 'twenty-sdk/front-component';
import { defineFrontComponent } from 'twenty-sdk/define';
import { IconCopy, IconDownload, IconExternalLink } from 'twenty-ui/icon';
import { Banner, Loader } from 'twenty-ui/primitives/feedback';
import { Button, Field, Input } from 'twenty-ui/primitives/input';
import { Text } from 'twenty-ui/primitives/typography';
import { useTheme } from 'twenty-ui/theme';

import { FRONT } from 'src/constants/ids';
import {
  isValidToken,
  newProposalToken,
  PROPOSAL_LINK_LABEL,
  proposalPdfUrl,
  proposalUrl,
} from 'src/lib/quote-proposal';

// Botón «Propuesta PDF» de la ficha del presupuesto. Si el presupuesto aún no
// tiene enlace, crea su token y rellena «Propuesta para el cliente»; después
// enseña el enlace de la propuesta y el del PDF para abrirlos o copiarlos.

type Quote = {
  id: string;
  name?: string;
  number?: string;
  pdfToken?: string | null;
  clientProposal?: { primaryLinkUrl?: string | null; primaryLinkLabel?: string | null; secondaryLinks?: unknown } | null;
};

const randomBytes = (bytes: Uint8Array<ArrayBuffer>) => {
  if (!globalThis.crypto?.getRandomValues) throw new Error('Este navegador no puede generar un enlace seguro.');
  return globalThis.crypto.getRandomValues(bytes);
};

const QuoteProposal = () => {
  const theme = useTheme();
  const [quoteId] = useSelectedRecordIds();
  const api = useMemo(() => new RestApiClient(), []);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const [quote, setQuote] = useState<Quote>();
  const [created, setCreated] = useState(false);

  const prepare = useCallback(async () => {
    if (!quoteId) return;
    setLoading(true);
    setError(undefined);
    try {
      const response = await api.get<{ data?: { quote?: Quote } }>(`/rest/quotes/${quoteId}`);
      let current = response?.data?.quote;
      if (!current) throw new Error('No encuentro el presupuesto.');

      // Se reutiliza el token que ya tenga: así no se rompe un enlace ya enviado al cliente.
      if (!isValidToken(current.pdfToken) || !current.clientProposal?.primaryLinkUrl) {
        const token = isValidToken(current.pdfToken) ? current.pdfToken : newProposalToken(randomBytes);
        const updated = await api.patch<{ data?: { updateQuote?: Quote } }>(`/rest/quotes/${quoteId}`, {
          pdfToken: token,
          clientProposal: {
            primaryLinkLabel: PROPOSAL_LINK_LABEL,
            primaryLinkUrl: proposalUrl(quoteId, token),
            secondaryLinks: [{ label: 'Descargar PDF', url: proposalPdfUrl(quoteId, token) }],
          },
        });
        current = { ...current, ...(updated?.data?.updateQuote ?? {}), pdfToken: token };
        setCreated(true);
      }
      setQuote(current);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [api, quoteId]);

  useEffect(() => {
    void prepare();
  }, [prepare]);

  const token = isValidToken(quote?.pdfToken) ? quote.pdfToken : undefined;
  const pageUrl = quote && token ? proposalUrl(quote.id, token) : '';
  const pdfUrl = quote && token ? proposalPdfUrl(quote.id, token) : '';

  const copy = async (text: string, what: string) => {
    try {
      await copyToClipboard(text);
      enqueueSnackbar({ message: `${what} copiado`, variant: 'success' });
    } catch {
      enqueueSnackbar({ message: 'No se ha podido copiar', variant: 'error' });
    }
  };

  const gap = theme.spacing['3'];

  if (!quoteId) return <Banner status="info">Abre un presupuesto para sacar su propuesta.</Banner>;
  if (loading)
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing['2'], padding: theme.spacing['4'] }}>
        <Loader />
        <Text>Preparando la propuesta…</Text>
      </div>
    );
  if (error)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap, padding: theme.spacing['4'] }}>
        <Banner status="error">No se ha podido preparar la propuesta: {error}</Banner>
        <Button variant="outline" onClick={() => void prepare()}>
          Reintentar
        </Button>
      </div>
    );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap, padding: theme.spacing['4'], minWidth: 0 }}>
      <Text weight="medium">{[quote?.number, quote?.name].filter(Boolean).join(' · ') || 'Presupuesto'}</Text>
      <Text size="sm" color="secondary">
        {created
          ? 'Enlace creado. Lo tienes también en el campo «Propuesta para el cliente» del presupuesto.'
          : 'Página con el diseño para el cliente. Desde ella se descarga el PDF.'}
      </Text>

      <Field.Root>
        <Field.Label>Enlace de la propuesta</Field.Label>
        <Input value={pageUrl} readOnly aria-label="Enlace de la propuesta" />
      </Field.Root>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing['2'] }}>
        <Button
          variant="solid"
          href={pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          render={<a />}
          nativeButton={false}
          startIcon={<IconExternalLink size={16} />}
        >
          Abrir propuesta
        </Button>
        <Button variant="outline" startIcon={<IconCopy size={16} />} onClick={() => void copy(pageUrl, 'Enlace')}>
          Copiar enlace
        </Button>
      </div>

      <Field.Root>
        <Field.Label>PDF</Field.Label>
        <Input value={pdfUrl} readOnly aria-label="Enlace del PDF" />
      </Field.Root>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing['2'] }}>
        <Button
          variant="outline"
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          render={<a />}
          nativeButton={false}
          startIcon={<IconDownload size={16} />}
        >
          Descargar PDF
        </Button>
        <Button variant="outline" startIcon={<IconCopy size={16} />} onClick={() => void copy(pdfUrl, 'Enlace del PDF')}>
          Copiar enlace del PDF
        </Button>
      </div>

      <Text size="xs" color="tertiary">
        Quien tenga el enlace puede ver el presupuesto. La propuesta se genera con los datos actuales cada vez que se abre.
      </Text>
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: FRONT.QUOTE_PROPOSAL,
  name: 'quote-proposal',
  description: 'Crea y enseña el enlace de la propuesta y el PDF de un presupuesto.',
  component: QuoteProposal,
});
