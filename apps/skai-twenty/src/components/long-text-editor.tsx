import { useCallback, useEffect, useMemo, useState } from 'react';

import { RestApiClient } from 'twenty-client-sdk/rest';
import { enqueueSnackbar, useRecordId } from 'twenty-sdk/front-component';
import { MainButton } from 'twenty-ui/components/input';
import { Banner, Loader } from 'twenty-ui/primitives/feedback';
import { Button, Field, Textarea } from 'twenty-ui/primitives/input';
import { Text } from 'twenty-ui/primitives/typography';
import { useTheme } from 'twenty-ui/theme';

// Editor grande para los campos de texto largo (manuales, descripciones,
// soluciones): ocupa la pestaña entera de la ficha y guarda con un botón.
// El mismo campo sigue editable en la tarjeta de campos de la pestaña Inicio.

export type LongTextField = {
  name: string;
  label: string;
  placeholder?: string;
  // Peso relativo de la altura cuando hay varios campos.
  grow?: number;
};

type Props = {
  objectNameSingular: string;
  objectNamePlural: string;
  fields: LongTextField[];
  hint?: string;
};

type Values = Record<string, string>;

const pick = (record: Record<string, unknown> | undefined, fields: LongTextField[]): Values =>
  Object.fromEntries(fields.map((f) => [f.name, String(record?.[f.name] ?? '')]));

export const LongTextEditor = ({ objectNameSingular, objectNamePlural, fields, hint }: Props) => {
  const theme = useTheme();
  const recordId = useRecordId();
  const api = useMemo(() => new RestApiClient(), []);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const [saved, setSaved] = useState<Values>({});
  const [values, setValues] = useState<Values>({});
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    if (!recordId) return;
    setLoading(true);
    setError(undefined);
    try {
      const response = await api.get<{ data?: Record<string, Record<string, unknown>> }>(
        `/rest/${objectNamePlural}/${recordId}`,
      );
      const current = pick(response?.data?.[objectNameSingular], fields);
      setSaved(current);
      setValues(current);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [api, fields, objectNamePlural, objectNameSingular, recordId]);

  useEffect(() => {
    void load();
  }, [load]);

  const dirty = fields.some((f) => (values[f.name] ?? '') !== (saved[f.name] ?? ''));

  const save = async () => {
    if (!recordId || !dirty) return;
    setSaving(true);
    try {
      const patch = Object.fromEntries(
        fields.filter((f) => values[f.name] !== saved[f.name]).map((f) => [f.name, values[f.name]]),
      );
      await api.patch(`/rest/${objectNamePlural}/${recordId}`, patch);
      setSaved({ ...saved, ...patch });
      enqueueSnackbar({ message: 'Guardado', variant: 'success' });
    } catch (e) {
      enqueueSnackbar({ message: `No se ha podido guardar: ${e instanceof Error ? e.message : String(e)}`, variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (!recordId) {
    return (
      <div style={{ padding: theme.spacing['4'] }}>
        <Banner status="info">Abre una ficha para editar su texto.</Banner>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ padding: theme.spacing['4'], display: 'flex', justifyContent: 'center' }}>
        <Loader />
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing['3'],
        padding: theme.spacing['4'],
        height: '100%',
        minHeight: 0,
        minWidth: 0,
        boxSizing: 'border-box',
      }}
    >
      {error && <Banner status="error">No se ha podido cargar el texto: {error}</Banner>}
      {hint && (
        <Text size="sm" color="secondary">
          {hint}
        </Text>
      )}

      {fields.map((field) => (
        <Field.Root
          key={field.name}
          style={{ display: 'flex', flexDirection: 'column', flex: field.grow ?? 1, minHeight: 0 }}
        >
          <Field.Label>{field.label}</Field.Label>
          <Textarea
            rows={fields.length > 1 ? 8 : 18}
            value={values[field.name] ?? ''}
            placeholder={field.placeholder}
            onValueChange={(value) => setValues((prev) => ({ ...prev, [field.name]: value }))}
            onKeyDown={(event) => {
              if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
                event.preventDefault();
                void save();
              }
            }}
            style={{ flex: 1, minHeight: fields.length > 1 ? 160 : 320, resize: 'vertical', lineHeight: 1.5 }}
          />
        </Field.Root>
      ))}

      <div style={{ display: 'flex', gap: theme.spacing['2'], alignItems: 'center', flexWrap: 'wrap' }}>
        <MainButton disabled={!dirty || saving} loading={saving} onClick={save}>
          {saving ? 'Guardando…' : 'Guardar'}
        </MainButton>
        <Button variant="ghost" disabled={!dirty || saving} onClick={() => setValues(saved)}>
          Descartar cambios
        </Button>
        <Text size="xs" color="tertiary">
          {dirty ? 'Cambios sin guardar · Ctrl/⌘ + S para guardar' : 'Todo guardado'}
        </Text>
      </div>
    </div>
  );
};
