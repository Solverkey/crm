import { describe, expect, it } from 'vitest';

import { duplicateWaitSeconds } from 'src/lib/skai';

const response = (code: string, message: string) => ({
  ok: false,
  status: 409,
  body: { error: { code, message } },
});

describe('duplicateWaitSeconds', () => {
  it('lee los segundos del mensaje de launch_duplicate', () => {
    expect(
      duplicateWaitSeconds(
        response(
          'launch_duplicate',
          'Esta campaña se lanzó hace un momento a este mismo destinatario. Espera 4 segundos antes de repetirlo.',
        ),
      ),
    ).toBe(4);
  });

  it('supone la ventana completa si el mensaje no trae número', () => {
    expect(duplicateWaitSeconds(response('launch_duplicate', 'Repetido.'))).toBe(120);
  });

  it('no aplica a otros errores', () => {
    expect(duplicateWaitSeconds(response('consent_required', 'Espera 4 segundos'))).toBeUndefined();
  });
});
