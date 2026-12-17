import { RestApiClient, RestApiClientError } from 'twenty-client-sdk/rest';

// Cliente REST de Twenty que actúa como la app (rol por defecto de la app),
// no como la persona que disparó el evento: las automatizaciones tienen que
// funcionar aunque quien edita no pueda ver, por ejemplo, el activo.
let client: RestApiClient | undefined;

export const rest = (): RestApiClient =>
  (client ??= new RestApiClient({ runAs: 'application' }));

type Query = Record<string, string | number | boolean | undefined>;

const firstValue = (data: unknown): unknown => {
  if (data === null || typeof data !== 'object') return undefined;
  const values = Object.values(data as Record<string, unknown>);
  return values[0];
};

export const listRecords = async <T = Record<string, any>>(
  namePlural: string,
  query: Query = {},
): Promise<T[]> => {
  const response = await rest().get<{ data?: Record<string, T[]> }>(
    `/rest/${namePlural}`,
    { query: { depth: 0, ...query } },
  );
  return (response?.data?.[namePlural] ?? []) as T[];
};

export const getRecord = async <T = Record<string, any>>(
  namePlural: string,
  id: string | null | undefined,
  depth = 0,
): Promise<T | undefined> => {
  if (!id) return undefined;
  try {
    const response = await rest().get<{ data?: unknown }>(
      `/rest/${namePlural}/${id}`,
      { query: { depth } },
    );
    return firstValue(response?.data) as T | undefined;
  } catch (error) {
    if (error instanceof RestApiClientError && error.status === 404) {
      return undefined;
    }
    throw error;
  }
};

export const createRecord = async <T = Record<string, any>>(
  namePlural: string,
  data: Record<string, unknown>,
): Promise<T> => {
  const response = await rest().post<{ data?: unknown }>(`/rest/${namePlural}`, data);
  return firstValue(response?.data) as T;
};

export const updateRecord = async <T = Record<string, any>>(
  namePlural: string,
  id: string,
  data: Record<string, unknown>,
): Promise<T> => {
  const response = await rest().patch<{ data?: unknown }>(
    `/rest/${namePlural}/${id}`,
    data,
  );
  return firstValue(response?.data) as T;
};

// Valor de una relación MANY_TO_ONE en un registro que puede venir con la
// clave foránea (`companyId`) o con el objeto anidado (`company`).
export const relationId = (
  record: Record<string, any> | undefined,
  field: string,
): string | undefined => {
  if (!record) return undefined;
  const id = record[`${field}Id`] ?? record[field]?.id;
  return typeof id === 'string' && id.length > 0 ? id : undefined;
};

// Escapa un texto para meterlo entre comillas en un filtro REST de Twenty.
export const filterText = (value: string): string =>
  value.replace(/["\\,()[\]%]/g, ' ').replace(/\s+/g, ' ').trim();

export const errorMessage = (error: unknown): string => {
  if (error instanceof RestApiClientError) {
    const body =
      typeof error.body === 'string' ? error.body : JSON.stringify(error.body ?? '');
    return `${error.status ?? ''} ${error.message} ${body}`.trim().slice(0, 500);
  }
  return error instanceof Error ? error.message : String(error);
};

// Todas las páginas de una consulta (de 200 en 200, con tope de seguridad).
export const listAllRecords = async <T = Record<string, any>>(
  namePlural: string,
  query: Query = {},
  maxPages = 50,
): Promise<T[]> => {
  const out: T[] = [];
  let cursor: string | undefined;
  for (let page = 0; page < maxPages; page++) {
    const response = await rest().get<{
      data?: Record<string, T[]>;
      pageInfo?: { hasNextPage?: boolean; endCursor?: string };
    }>(`/rest/${namePlural}`, {
      query: { depth: 0, limit: 200, ...query, ...(cursor ? { starting_after: cursor } : {}) },
    });
    out.push(...((response?.data?.[namePlural] ?? []) as T[]));
    cursor = response?.pageInfo?.endCursor;
    if (!response?.pageInfo?.hasNextPage || !cursor) break;
  }
  return out;
};
