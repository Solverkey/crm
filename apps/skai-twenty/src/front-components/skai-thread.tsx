import { useCallback, useEffect, useMemo, useState } from 'react';

import { RestApiClient } from 'twenty-client-sdk/rest';
import {
  enqueueSnackbar,
  useLocation,
  useRecordId,
  useSelectedObjectMetadata,
} from 'twenty-sdk/front-component';
import { defineFrontComponent } from 'twenty-sdk/define';
import { MainButton } from 'twenty-ui/components/input';
import { IconBrandWhatsapp, IconMail, IconPhone, IconSend } from 'twenty-ui/icon';
import { Tag } from 'twenty-ui/primitives/data-display';
import { Banner, Loader } from 'twenty-ui/primitives/feedback';
import { Button, Field, Input, Select, Textarea } from 'twenty-ui/primitives/input';
import { Text } from 'twenty-ui/primitives/typography';
import { useTheme } from 'twenty-ui/theme';

import { FRONT } from 'src/constants/ids';

// Pestaña «SKAI» de Contacto, Cuenta, Trato, Presupuesto, Tarea y Ticket: la
// conversación con el cliente como un chat. Cada mensaje es una Comunicación
// SKAI ligada a la ficha; skai-send la lanza por la campaña a demanda del canal
// y skai-sync va poniendo su estado y el resultado. En las llamadas se escribe
// el objetivo, y queda en el hilo igual que un mensaje.

type Channel = 'WHATSAPP' | 'EMAIL' | 'VOICE';
type Row = Record<string, any>;
type Kind = 'person' | 'company' | 'opportunity' | 'quote' | 'task' | 'ticket';

const KINDS: Kind[] = ['person', 'company', 'opportunity', 'quote', 'task', 'ticket'];

// Campo de la Comunicación SKAI que la liga a cada tipo de ficha.
const LINK: Record<Kind, string> = {
  person: 'personId',
  company: 'companyId',
  opportunity: 'opportunityId',
  quote: 'quoteId',
  task: 'taskId',
  ticket: 'ticketId',
};

const PLURAL: Record<Kind, string> = {
  person: 'people',
  company: 'companies',
  opportunity: 'opportunities',
  quote: 'quotes',
  task: 'tasks',
  ticket: 'tickets',
};

const CHANNELS: Array<{ value: Channel; label: string }> = [
  { value: 'WHATSAPP', label: 'WhatsApp' },
  { value: 'EMAIL', label: 'Correo' },
  { value: 'VOICE', label: 'Llamada' },
];

const STATUS: Record<string, { label: string; color: 'gray' | 'sky' | 'blue' | 'green' | 'grass' | 'red' | 'orange' }> = {
  DRAFT: { label: 'Borrador', color: 'gray' },
  SEND: { label: 'Enviando…', color: 'sky' },
  DISPATCHED: { label: 'Enviado', color: 'blue' },
  DELIVERED: { label: 'Entregado', color: 'green' },
  COMPLETED: { label: 'Completado', color: 'grass' },
  FAILED: { label: 'No enviado', color: 'red' },
  CANCELLED: { label: 'Cancelado', color: 'orange' },
};

const CALL_STATUS: Record<string, string> = {
  DISPATCHED: 'Llamada programada',
  DELIVERED: 'Llamada en curso',
  COMPLETED: 'Llamada hecha',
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

const destinationOf = (channel: Channel, person?: Row) => (channel === 'EMAIL' ? emailOf(person) : phoneOf(person));

const formatWhen = (value?: string) => {
  if (!value) return '';
  const date = new Date(value);
  const sameDay = new Date().toDateString() === date.toDateString();
  return date.toLocaleString('es-ES', sameDay
    ? { hour: '2-digit', minute: '2-digit' }
    : { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
};

// «no_interesado» → «No interesado».
const humanize = (value: string) => {
  const text = value.replace(/[_-]+/g, ' ').trim();
  return text ? text[0].toUpperCase() + text.slice(1) : text;
};

const errorText = (error: any) => String(error?.body?.messages?.[0] ?? error?.message ?? error);

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const ChannelIcon = ({ channel, size = 14 }: { channel: Channel; size?: number }) =>
  channel === 'EMAIL' ? <IconMail size={size} /> : channel === 'VOICE' ? <IconPhone size={size} /> : <IconBrandWhatsapp size={size} />;

type Context = {
  links: Record<string, string>; // relaciones que llevará cada mensaje nuevo
  people: Row[]; // a quién se puede escribir, el principal primero
};

const SkaiThread = () => {
  const theme = useTheme();
  const recordId = useRecordId();
  const objectMetadata = useSelectedObjectMetadata();
  const location = useLocation();
  const api = useMemo(() => new RestApiClient(), []);

  // Tipo de ficha: del objeto seleccionado o, si no llega, de la URL (/object/<nombre>/<id>).
  const kind = useMemo<Kind | undefined>(() => {
    const name = objectMetadata?.nameSingular ?? location?.pathname.match(/\/object\/([^/]+)\//)?.[1];
    return KINDS.find((k) => k === name);
  }, [objectMetadata, location]);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string>();
  const [context, setContext] = useState<Context>({ links: {}, people: [] });
  const [messages, setMessages] = useState<Row[]>([]);

  const [channel, setChannel] = useState<Channel>('WHATSAPP');
  const [personId, setPersonId] = useState<string>();
  const [destination, setDestination] = useState('');
  const [destinationEdited, setDestinationEdited] = useState(false);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);

  const person = context.people.find((p) => p.id === personId);

  const loadMessages = useCallback(async () => {
    if (!kind || !recordId) return;
    const response = await api.get<Row>('/rest/skaiMessages', {
      query: { filter: `${LINK[kind]}[eq]:${recordId}`, order_by: 'createdAt[DescNullsLast]', limit: 60, depth: 0 },
    });
    setMessages(((response?.data?.skaiMessages ?? []) as Row[]).slice().reverse());
  }, [api, kind, recordId]);

  // A quién se puede escribir desde esta ficha y con qué fichas se liga el mensaje.
  const loadContext = useCallback(async (): Promise<Context> => {
    if (!kind || !recordId) return { links: {}, people: [] };
    const one = async (plural: string, id?: string | null) => {
      if (!id) return undefined;
      const response = await api.get<Row>(`/rest/${plural}/${id}`, { query: { depth: 0 } });
      const data = response?.data ?? {};
      return Object.values(data)[0] as Row | undefined;
    };
    const companyPeople = async (companyId?: string | null) => {
      if (!companyId) return [] as Row[];
      const response = await api.get<Row>('/rest/people', {
        query: { filter: `companyId[eq]:${companyId}`, order_by: 'name.firstName[AscNullsLast]', limit: 100, depth: 0 },
      });
      return (response?.data?.people ?? []) as Row[];
    };

    const record = await one(PLURAL[kind], recordId);
    const links: Record<string, string> = { [LINK[kind]]: recordId };
    let main: Row | undefined;
    let companyId: string | undefined;

    if (kind === 'person') {
      main = record;
      companyId = record?.companyId;
    } else if (kind === 'company') {
      companyId = recordId;
    } else if (kind === 'opportunity') {
      main = await one('people', record?.pointOfContactId);
      companyId = record?.companyId;
    } else if (kind === 'quote') {
      main = await one('people', record?.personId);
      companyId = record?.companyId;
      if (record?.opportunityId) links.opportunityId = record.opportunityId;
    } else if (kind === 'ticket') {
      main = await one('people', record?.requesterId);
      companyId = record?.companyId;
    } else if (kind === 'task') {
      if (record?.ticketId) {
        links.ticketId = record.ticketId;
        const ticket = await one('tickets', record.ticketId);
        main = await one('people', ticket?.requesterId);
        companyId = ticket?.companyId;
      }
      if (!main || !companyId) {
        const targets = await api.get<Row>('/rest/taskTargets', {
          query: { filter: `taskId[eq]:${recordId}`, limit: 20, depth: 0 },
        });
        for (const target of (targets?.data?.taskTargets ?? []) as Row[]) {
          if (!main && target.targetPersonId) main = await one('people', target.targetPersonId);
          if (!companyId && target.targetCompanyId) companyId = target.targetCompanyId;
          if (target.targetOpportunityId && !links.opportunityId) links.opportunityId = target.targetOpportunityId;
        }
      }
    }
    if (!companyId && main?.companyId) companyId = main.companyId;
    if (companyId && kind !== 'company') links.companyId = companyId;

    const people = [main, ...(kind === 'person' ? [] : await companyPeople(companyId))]
      .filter((p): p is Row => !!p)
      .filter((p, index, list) => list.findIndex((q) => q.id === p.id) === index);
    return { links, people };
  }, [api, kind, recordId]);

  useEffect(() => {
    if (!kind || !recordId) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      setLoadError(undefined);
      try {
        const [ctx] = await Promise.all([loadContext(), loadMessages()]);
        if (cancelled) return;
        setContext(ctx);
        const first = ctx.people.find((p) => phoneOf(p)) ?? ctx.people[0];
        setPersonId(first?.id);
      } catch (error) {
        if (!cancelled) setLoadError(errorText(error));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [kind, recordId, loadContext, loadMessages]);

  // Mientras haya envíos o llamadas en marcha, el hilo se refresca solo.
  const pending = messages.some((m) => ['SEND', 'DISPATCHED', 'DELIVERED'].includes(m.status));
  useEffect(() => {
    if (!pending) return undefined;
    const timer = setInterval(() => void loadMessages().catch(() => undefined), 15000);
    return () => clearInterval(timer);
  }, [pending, loadMessages]);

  // El destino sale del contacto mientras el usuario no lo cambie.
  useEffect(() => {
    if (!destinationEdited) setDestination(destinationOf(channel, person));
  }, [channel, person, destinationEdited]);

  const missingDestination = !destination.trim();
  const canSend = !!person && !missingDestination && body.trim().length > 0 && !sending;

  const send = async () => {
    if (!person) return;
    const text = body.trim();
    setSending(true);
    try {
      const label = CHANNELS.find((c) => c.value === channel)?.label ?? channel;
      const name = channel === 'EMAIL' && subject.trim() ? subject.trim() : `${label} a ${fullName(person)}`;
      const created = await api.post<Row>('/rest/skaiMessages', {
        name: name.slice(0, 200),
        channel,
        body: text,
        purpose: 'MANUAL',
        status: 'SEND',
        ...context.links,
        personId: person.id,
        // Solo si se ha cambiado: si no, skai-send lo toma del contacto con el formato correcto.
        ...(destinationEdited ? { destination: destination.trim() } : {}),
      });
      const messageId: string | undefined = created?.data?.createSkaiMessage?.id;
      if (!messageId) throw new Error('No se ha podido crear la comunicación.');
      setBody('');
      setSubject('');
      await loadMessages();

      // skai-send la lanza en segundo plano: se espera a que cambie de estado.
      let current: Row | undefined;
      for (let attempt = 0; attempt < 15; attempt++) {
        await sleep(2000);
        const response = await api.get<Row>(`/rest/skaiMessages/${messageId}`, { query: { depth: 0 } });
        current = response?.data?.skaiMessage;
        if (current && current.status !== 'SEND') break;
      }
      await loadMessages();
      if (current?.status === 'FAILED') {
        enqueueSnackbar({ message: `SKAI no lo ha enviado: ${current.errorMessage || 'error desconocido'}`, variant: 'error' });
      } else if (current && current.status !== 'SEND') {
        enqueueSnackbar({
          message: channel === 'VOICE' ? `SKAI va a llamar a ${fullName(person)}.` : `Enviado a ${fullName(person)}.`,
          variant: 'success',
        });
      }
    } catch (error) {
      setBody((current) => current || text);
      enqueueSnackbar({ message: `No se ha podido enviar: ${errorText(error)}`, variant: 'error' });
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: theme.spacing['6'] }}>
        <Loader />
      </div>
    );
  }

  if (!kind || !recordId) {
    return (
      <div style={{ padding: theme.spacing['4'] }}>
        <Banner status="info">Esta pestaña funciona en las fichas de contactos, cuentas, tratos, presupuestos, tareas y tickets.</Banner>
      </div>
    );
  }

  const personItems = context.people.map((p) => ({
    value: p.id as string,
    label: `${fullName(p)}${phoneOf(p) ? ` · ${phoneOf(p)}` : emailOf(p) ? ` · ${emailOf(p)}` : ''}`,
  }));

  const notice = (key: string, text: string, color: string) => (
    <div key={key} style={{ display: 'flex', justifyContent: 'center' }}>
      <div
        style={{
          maxWidth: '90%',
          padding: `${theme.spacing['1']} ${theme.spacing['3']}`,
          borderRadius: theme.border.radius.md,
          background: theme.background.tertiary,
          color,
          fontSize: theme.font.size.sm,
          textAlign: 'center',
        }}
      >
        {text}
      </div>
    </div>
  );

  const bubbles = messages.flatMap((m) => {
    const ch = (m.channel ?? 'WHATSAPP') as Channel;
    const status = STATUS[m.status] ?? { label: m.status, color: 'gray' as const };
    const isCall = ch === 'VOICE';
    const statusLabel = isCall && CALL_STATUS[m.status] ? CALL_STATUS[m.status] : status.label;
    const to = context.people.find((p) => p.id === m.personId);
    const items = [
      <div key={m.id} style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div
          style={{
            maxWidth: '80%',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing['1'],
            padding: `${theme.spacing['2']} ${theme.spacing['3']}`,
            borderRadius: theme.border.radius.md,
            background: theme.accent.quaternary,
            border: `1px solid ${theme.accent.tertiary}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing['1'], color: theme.font.color.secondary }}>
            <ChannelIcon channel={ch} />
            <Text size="xs" color="secondary">
              {isCall ? 'Llamada · objetivo' : ch === 'EMAIL' ? `Correo${m.name && !String(m.name).startsWith('Correo a') ? ` · ${m.name}` : ''}` : 'WhatsApp'}
              {to ? ` · ${fullName(to)}` : m.destination ? ` · ${m.destination}` : ''}
            </Text>
          </div>
          <div style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
            <Text size="sm">{m.body || '(sin texto)'}</Text>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: theme.spacing['2'] }}>
            <Text size="xs" color="tertiary">
              {formatWhen(m.dispatchedAt || m.createdAt)}
            </Text>
            <Tag color={status.color}>{statusLabel}</Tag>
          </div>
        </div>
      </div>,
    ];
    if (m.status === 'FAILED') {
      items.push(notice(`${m.id}:failed`, `⚠️ No se ha enviado: ${m.errorMessage || 'SKAI no ha podido enviarlo'}`, theme.color.red));
    }
    if (m.outcome) {
      items.push(notice(`${m.id}:outcome`, `${isCall ? 'Resultado de la llamada' : 'Resultado'}: ${humanize(String(m.outcome))}`, theme.font.color.secondary));
    }
    return items;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0, minWidth: 0 }}>
      {loadError && (
        <div style={{ padding: theme.spacing['3'] }}>
          <Banner status="error">No se han podido cargar los datos: {loadError}</Banner>
        </div>
      )}

      {/* Hilo: en orden inverso para que empiece abajo, en lo último. */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column-reverse',
          padding: theme.spacing['3'],
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing['2'] }}>
          {bubbles.length === 0 ? (
            <div style={{ textAlign: 'center', padding: theme.spacing['6'] }}>
              <Text size="sm" color="tertiary">
                Todavía no hay conversación con SKAI desde aquí. Escribe un WhatsApp, un correo o el objetivo de una llamada.
              </Text>
            </div>
          ) : (
            bubbles
          )}
        </div>
      </div>

      {/* Redactor */}
      <div
        style={{
          borderTop: `1px solid ${theme.border.color.light}`,
          padding: theme.spacing['3'],
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing['2'],
        }}
      >
        <div style={{ display: 'flex', gap: theme.spacing['2'], flexWrap: 'wrap', alignItems: 'center' }}>
          {CHANNELS.map((item) => (
            <Button
              key={item.value}
              size="sm"
              variant={channel === item.value ? 'solid' : 'outline'}
              color={channel === item.value ? 'accent' : 'neutral'}
              startIcon={<ChannelIcon channel={item.value} size={16} />}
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

        {context.people.length === 0 ? (
          <Banner status="warning">
            Esta ficha no tiene ningún contacto al que escribir. Asígnale un contacto (o una cuenta con contactos).
          </Banner>
        ) : (
          <div style={{ display: 'flex', gap: theme.spacing['2'], flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 220px', minWidth: 0 }}>
              <Field.Root>
                <Field.Label>Contacto</Field.Label>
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
              </Field.Root>
            </div>
            <div style={{ flex: '1 1 180px', minWidth: 0 }}>
              <Field.Root>
                <Field.Label>{channel === 'EMAIL' ? 'Correo' : 'Teléfono'}</Field.Label>
                <Input
                  type={channel === 'EMAIL' ? 'email' : 'tel'}
                  value={destination}
                  placeholder={channel === 'EMAIL' ? 'nombre@empresa.com' : '+34 600 000 000'}
                  onValueChange={(value) => {
                    setDestination(value);
                    setDestinationEdited(true);
                  }}
                />
                {missingDestination && (
                  <Field.Description>
                    {channel === 'EMAIL' ? 'El contacto no tiene correo: escríbelo aquí.' : 'El contacto no tiene teléfono: escríbelo con prefijo.'}
                  </Field.Description>
                )}
              </Field.Root>
            </div>
          </div>
        )}

        {channel === 'EMAIL' && (
          <Field.Root>
            <Field.Label>Asunto</Field.Label>
            <Input value={subject} placeholder="Asunto del correo" onValueChange={setSubject} />
          </Field.Root>
        )}

        <Field.Root>
          <Field.Label>{channel === 'VOICE' ? 'Objetivo de la llamada' : 'Mensaje'}</Field.Label>
          <Textarea
            rows={3}
            autoResize
            maxRows={8}
            value={body}
            placeholder={
              channel === 'VOICE'
                ? 'Ej.: Confirmar la visita del técnico mañana a las 10:00 y preguntar si hay aparcamiento.'
                : 'Escribe el mensaje…'
            }
            onValueChange={setBody}
          />
        </Field.Root>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <MainButton
            disabled={!canSend}
            loading={sending}
            onClick={send}
            startIcon={channel === 'VOICE' ? <IconPhone size={16} /> : <IconSend size={16} />}
          >
            {sending ? 'Enviando…' : channel === 'VOICE' ? 'Pedir llamada a SKAI' : 'Enviar con SKAI'}
          </MainButton>
        </div>
      </div>
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: FRONT.SKAI_THREAD,
  name: 'skai-thread',
  description: 'Conversación con el cliente por SKAI (WhatsApp, correo y llamadas) en la pestaña «SKAI» de la ficha.',
  component: SkaiThread,
});
