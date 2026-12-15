import { defineFrontComponent } from 'twenty-sdk/define';

import { LongTextEditor } from 'src/components/long-text-editor';
import { FRONT } from 'src/constants/ids';

const Editor = () => (
  <LongTextEditor
    objectNameSingular="ticketFollowup"
    objectNamePlural="ticketFollowups"
    fields={[{ name: 'body', label: 'Contenido' }]}
  />
);

export default defineFrontComponent({
  universalIdentifier: FRONT.FOLLOWUP_BODY_EDITOR,
  name: 'followup-body-editor',
  description: 'Editor grande del contenido de un seguimiento de ticket.',
  component: Editor,
});
