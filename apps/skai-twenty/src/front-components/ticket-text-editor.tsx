import { defineFrontComponent } from 'twenty-sdk/define';

import { LongTextEditor } from 'src/components/long-text-editor';
import { FRONT } from 'src/constants/ids';

const Editor = () => (
  <LongTextEditor
    objectNameSingular="ticket"
    objectNamePlural="tickets"
    fields={[
        { name: 'description', label: 'Descripción', placeholder: 'Qué pasa, desde cuándo, a quién afecta y qué se ha probado.', grow: 3 },
        { name: 'resolution', label: 'Solución', placeholder: 'Cómo se ha resuelto. Se le envía al cliente al resolver el ticket.', grow: 2 },
      ]}
  />
);

export default defineFrontComponent({
  universalIdentifier: FRONT.TICKET_TEXT_EDITOR,
  name: 'ticket-text-editor',
  description: 'Editor grande de la descripción y la solución de un ticket.',
  component: Editor,
});
