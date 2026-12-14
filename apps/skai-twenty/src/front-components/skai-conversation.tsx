import { useCallback, useEffect, useMemo, useState } from 'react';

import { RestApiClient } from 'twenty-client-sdk/rest';
import {
  closeSidePanel,
  enqueueSnackbar,
  useSelectedObjectMetadata,
  useSelectedRecordIds,
} from 'twenty-sdk/front-component';
import { defineFrontComponent } from 'twenty-sdk/define';
import { MainButton } from 'twenty-ui/components/input';
import { IconBrandWhatsapp, IconMail, IconPhone } from 'twenty-ui/icon';
import { Tag } from 'twenty-ui/primitives/data-display';
import { Banner, Loader } from 'twenty-ui/primitives/feedback';
import { Button, Field, Input, Select, Textarea } from 'twenty-ui/primitives/input';
import { Text } from 'twenty-ui/primitives/typography';
import { useTheme } from 'twenty-ui/theme';

import { FRONT } from 'src/constants/ids';

// Panel «Conversación SKAI» de las fichas de Contacto y Cuenta: el usuario
// elige canal, contacto y mensaje, y se crea una Comunicación SKAI en «Enviar».
// La logic function skai-send la lanza por la campaña a demanda del canal.

type Channel = 'WHATSAPP' | 'VOICE' | 'EMAIL';
type Row = Record<string, any>;

const CHANNELS: Array<{ value: Channel; label: string; verb: string }> = [
  { value: 'WHATSAPP', label: 'WhatsApp', verb: 'WhatsApp' },
  { value: 'VOICE', label: 'Llamada', verb: 'Llamada' },
  { value: 'EMAIL', label: 'Correo', verb: 'Correo' },
];

const STATUS: Record<string, { label: string; color: 'gray' | 'sky' | 'blue' | 'green' | 'grass' | 'red' | 'orange' }> = {
  DRAFT: { label: 'Borrador', color: 'gray' },
  SEND: { label: 'Enviando…', color: 'sky' },
  DISPATCHED: { label: 'Enviada a SKAI', color: 'blue' },
  DELIVERED: { label: 'Entregada', color: 'green' },
  COMPLETED: { label: 'Completada', color: 'grass' },
  FAILED: { label: 'Error', color: 'red' },
  CANCELLED: { label: 'Cancelada', color: 'orange' },
};

const fullName = (person?: Row) =>
  [person?.name?.firstName, person?.name?.lastName].filter(Boolean).join(' ').trim() || 'Sin nombre';

const phoneOf = (person?: Row) => {
  const phones = person?.phones;
  const number = String(phones?.primaryPhoneNumber ?? '').trim();
  if (!number) return '';
  if (number.startsWith('+')) return number;
  const code = String(phones?.primaryPhoneCallingCode ?? '').trim();
  return code ? `${code} ${number}` : number;
};

const emailOf = (person?: Row) => String(person?.emails?.primaryEmail ?? '').trim();

const destinationOf = (channel: Channel, person?: Row) =>
  channel === 'EMAIL' ? emailOf(person) : phoneOf(person);

const formatDate = (value?: string) =>
  value
    ? new Date(value).toLocaleString('es-ES', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    : '';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const ChannelIcon = ({ channel }: { channel: Channel }) =>
  channel === 'EMAIL' ? <IconMail size={16} /> : channel === 'VOICE' ? <IconPhone size={16} /> : <IconBrandWhatsapp size={16} />;

const SkaiConversation = () => {
  const theme = useTheme();
  const objectMetadata = useSelectedObjectMetadata();
  const [recordId] = useSelectedRecordIds();
  const isCompany = objectMetadata?.nameSingular === 'company';
  const api = useMemo(() => new RestApiClient(), []);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string>();
  const [companyId, setCompanyId] = useState<string>();
  const [people, setPeople] = useState<Row[]>([]);
  const [personId, setPersonId] = useState<string>();
  const [recent, setRecent] = useState<Row[]>([]);

  const [channel, setChannel] = useState<Channel>('WHATSAPP');
  const [destination, setDestination] = useState('');
  const [destinationEdited, setDestinationEdited] = useState(false);
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ status: string; error?: string }>();

  const person = people.find((p) => p.id === personId);

  const loadRecent = useCallback(
    async (company?: string, contact?: string) => {
      const filter = isCompany ? (company ? `companyId[eq]:${company}` : '') : contact ? `personId[eq]:${contact}` : '';
      if (!filter) return setRecent([]);
      const response = await api.get<Row>('/rest/skaiMessages', {
        query: { filter, order_by: 'createdAt[DescNullsLast]', limit: 5 },
      });
      setRecent(response?.data?.skaiMessages ?? []);
    },
    [api, isCompany],
  );

  // Carga el contacto (o los contactos de la cuenta) y las últimas comunicaciones.
  useEffect(() => {
    if (!recordId || !objectMetadata) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      setLoadError(undefined);
      try {
        let list: Row[] = [];
        let company: string | undefined;
        if (isCompany) {
          company = recordId;
          const response = await api.get<Row>('/rest/people', {
            query: { filter: `companyId[eq]:${recordId}`, order_by: 'name.firstName[AscNullsLast]', limit: 100 },
          });
          list = response?.data?.people ?? [];
        } else {
          const response = await api.get<Row>(`/rest/people/${recordId}`);
          const found = response?.data?.person;
          list = found ? [found] : [];
          company = found?.companyId ?? undefined;
        }
        if (cancelled) return;
        setPeople(list);
        setCompanyId(company);
        const first = list.find((p) => phoneOf(p)) ?? list[0];
        setPersonId(first?.id);
        await loadRecent(company, first?.id);
      } catch (error: any) {
        if (!cancelled) setLoadError(String(error?.message ?? error));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [api, isCompany, loadRecent, objectMetadata, recordId]);

  // El destino se rellena con el dato del contacto mientras el usuario no lo cambie.
  useEffect(() => {
    if (!destinationEdited) setDestination(destinationOf(channel, person));
  }, [channel, person, destinationEdited]);

  const missingDestination = !destination.trim();
  const canSend = !!person && !missingDestination && body.trim().length > 0 && !sending;

  const send = async () => {
    if (!person) return;
    setSending(true);
    setResult(undefined);
    try {
      const channelLabel = CHANNELS.find((c) => c.value === channel)?.verb ?? channel;
      const created = await api.post<Row>('/rest/skaiMessages', {
        name: `${channelLabel} a ${fullName(person)}`.slice(0, 200),
        channel,
        body: body.trim(),
        purpose: 'MANUAL',
        status: 'SEND',
        personId: person.id,
        companyId: companyId ?? null,
        // Solo si el usuario lo ha cambiado: si no, skai-send lo toma del contacto en el formato correcto.
        ...(destinationEdited ? { destination: destination.trim() } : {}),
      });
      const messageId: string | undefined = created?.data?.createSkaiMessage?.id;
      if (!messageId) throw new Error('No se ha podido crear la comunicación.');

      // skai-send la lanza en segundo plano: se espera a que cambie de estado.
      let status = 'SEND';
      let error: string | undefined;
      for (let attempt = 0; attempt < 20 && status === 'SEND'; attempt++) {
        await sleep(2000);
        const current = await api.get<Row>(`/rest/skaiMessages/${messageId}`);
        status = current?.data?.skaiMessage?.status ?? status;
        error = current?.data?.skaiMessage?.errorMessage || undefined;
      }
      setResult({ status, error });
      await loadRecent(companyId, person.id);

      if (status === 'FAILED') {
        await enqueueSnackbar({ message: `SKAI no ha podido iniciar la conversación: ${error ?? 'error desconocido'}`, variant: 'error' });
      } else if (status === 'SEND') {
        await enqueueSnackbar({ message: 'La comunicación está en cola; verás su estado en «Comunicaciones SKAI».', variant: 'info' });
      } else {
        setBody('');
        await enqueueSnackbar({
          message:
            channel === 'VOICE'
              ? `SKAI va a llamar a ${fullName(person)}.`
              : channel === 'EMAIL'
                ? `SKAI ha enviado el correo a ${fullName(person)}.`
                : `SKAI ha enviado el WhatsApp a ${fullName(person)}.`,
          variant: 'success',
        });
      }
    } catch (error: any) {
      const detail = error?.body?.messages?.[0] ?? error?.message ?? String(error);
      setResult({ status: 'FAILED', error: String(detail) });
      await enqueueSnackbar({ message: `No se ha podido crear la comunicación: ${detail}`, variant: 'error' });
    } finally {
      setSending(false);
    }
  };

  const gap = theme.spacing['3'];

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: theme.spacing['6'] }}>
        <Loader />
      </div>
    );
  }

  if (!recordId || (objectMetadata?.nameSingular !== 'person' && !isCompany)) {
    return (
      <div style={{ padding: theme.spacing['4'] }}>
        <Banner status="info">Abre la ficha de un contacto o de una cuenta para iniciar una conversación con SKAI.</Banner>
      </div>
    );
  }

  const personItems = people.map((p) => ({
    value: p.id as string,
    label: `${fullName(p)}${phoneOf(p) ? ` · ${phoneOf(p)}` : emailOf(p) ? ` · ${emailOf(p)}` : ''}`,
  }));
  const channelItems = CHANNELS.map(({ value, label }) => ({ value, label }));

  return (
    <div
      className="skai-conv"
      style={{ display: 'flex', flexDirection: 'column', gap, padding: theme.spacing['4'], minWidth: 0 }}
    >
      <Text size="sm" color="secondary">
        SKAI inicia la conversación por la campaña a demanda del canal. Lo que escribas llega al agente como el mensaje
        a transmitir; la respuesta del cliente la atiende SKAI.
      </Text>

      {loadError && <Banner status="error">No se han podido cargar los datos: {loadError}</Banner>}

      {isCompany && (
        <Field.Root>
          <Field.Label>Contacto</Field.Label>
          {people.length === 0 ? (
            <Banner status="warning">Esta cuenta no tiene contactos. Crea uno para poder escribirle.</Banner>
          ) : (
            <Select.Root
              items={personItems}
              value={personId ?? null}
              onValueChange={(value) => {
                setPersonId((value as string) ?? undefined);
                setDestinationEdited(false);
              }}
            >
              <Select.Trigger>
                <Select.Value placeholder="Elige un contacto" />
                <Select.Icon />
              </Select.Trigger>
              <Select.Portal>
                <Select.Positioner alignItemWithTrigger={false}>
                  <Select.Popup>
                    {personItems.map((item) => (
                      <Select.Item key={item.value} value={item.value}>
                        <Select.ItemText>{item.label}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Popup>
                </Select.Positioner>
              </Select.Portal>
            </Select.Root>
          )}
        </Field.Root>
      )}

      {!isCompany && person && (
        <Text size="md" weight="medium">
          {fullName(person)}
        </Text>
      )}

      <Field.Root>
        <Field.Label>Canal</Field.Label>
        <div style={{ display: 'flex', gap: theme.spacing['2'], flexWrap: 'wrap' }}>
          {channelItems.map((item) => (
            <Button
              key={item.value}
              size="sm"
              variant={channel === item.value ? 'solid' : 'outline'}
              color={channel === item.value ? 'accent' : 'neutral'}
              startIcon={<ChannelIcon channel={item.value} />}
              aria-pressed={channel === item.value}
              onClick={() => {
                setChannel(item.value);
                setDestinationEdited(false);
              }}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </Field.Root>

      <Field.Root>
        <Field.Label>{channel === 'EMAIL' ? 'Correo de destino' : 'Teléfono de destino'}</Field.Label>
        <Input
          type={channel === 'EMAIL' ? 'email' : 'tel'}
          value={destination}
          placeholder={channel === 'EMAIL' ? 'nombre@empresa.com' : '+34 600 000 000'}
          onValueChange={(value) => {
            setDestination(value);
            setDestinationEdited(true);
          }}
        />
        <Field.Description>
          {missingDestination
            ? channel === 'EMAIL'
              ? 'El contacto no tiene correo: escríbelo aquí.'
              : 'El contacto no tiene teléfono: escríbelo aquí con prefijo.'
            : 'Se toma de la ficha del contacto; puedes cambiarlo solo para este envío.'}
        </Field.Description>
      </Field.Root>

      <Field.Root>
        <Field.Label>{channel === 'VOICE' ? 'Qué debe decir SKAI en la llamada' : 'Mensaje'}</Field.Label>
        <Textarea
          rows={5}
          autoResize
          maxRows={12}
          value={body}
          placeholder={
            channel === 'VOICE'
              ? 'Ej.: Llamar para confirmar la visita del técnico mañana a las 10:00.'
              : 'Ej.: Hola, te escribimos para confirmar la visita del técnico mañana a las 10:00.'
          }
          onValueChange={setBody}
        />
      </Field.Root>

      {result?.status === 'FAILED' && (
        <Banner status="error">SKAI no ha podido iniciarla: {result.error ?? 'error desconocido'}</Banner>
      )}
      {result && result.status !== 'FAILED' && result.status !== 'SEND' && (
        <Banner status="success">Conversación iniciada: {STATUS[result.status]?.label ?? result.status}.</Banner>
      )}

      <div style={{ display: 'flex', gap: theme.spacing['2'], flexWrap: 'wrap' }}>
        <MainButton disabled={!canSend} loading={sending} onClick={send} startIcon={<ChannelIcon channel={channel} />}>
          {sending
            ? 'Iniciando…'
            : channel === 'VOICE'
              ? 'Llamar con SKAI'
              : channel === 'EMAIL'
                ? 'Enviar correo con SKAI'
                : 'Enviar WhatsApp con SKAI'}
        </MainButton>
        <Button variant="ghost" onClick={() => closeSidePanel()}>
          Cerrar
        </Button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing['2'], marginTop: theme.spacing['2'] }}>
        <Text size="sm" weight="medium" color="secondary">
          Últimas comunicaciones
        </Text>
        {recent.length === 0 ? (
          <Text size="sm" color="tertiary">
            Todavía no hay comunicaciones SKAI.
          </Text>
        ) : (
          recent.map((message) => {
            const status = STATUS[message.status] ?? { label: message.status, color: 'gray' as const };
            return (
              <div key={message.id} style={{ display: 'flex', alignItems: 'center', gap: theme.spacing['2'], minWidth: 0 }}>
                <ChannelIcon channel={(message.channel ?? 'WHATSAPP') as Channel} />
                <div style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <Text size="sm">{message.name || message.body || 'Comunicación'}</Text>
                </div>
                <Text size="xs" color="tertiary">
                  {formatDate(message.createdAt)}
                </Text>
                <Tag color={status.color}>{status.label}</Tag>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: FRONT.SKAI_CONVERSATION,
  name: 'skai-conversation',
  description:
    'Inicia una conversación de SKAI (WhatsApp, llamada o correo) con un contacto desde su ficha o desde la de su cuenta.',
  component: SkaiConversation,
});
