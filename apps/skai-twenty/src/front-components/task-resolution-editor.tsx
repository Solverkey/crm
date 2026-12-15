import { defineFrontComponent } from 'twenty-sdk/define';

import { LongTextEditor } from 'src/components/long-text-editor';
import { FRONT } from 'src/constants/ids';

const Editor = () => (
  <LongTextEditor
    objectNameSingular="task"
    objectNamePlural="tasks"
    fields={[{ name: 'resolution', label: 'Solución', placeholder: 'Cómo se ha resuelto. En las tareas de ticket pasa a la solución del ticket y se le envía al cliente.' }]}
  />
);

export default defineFrontComponent({
  universalIdentifier: FRONT.TASK_RESOLUTION_EDITOR,
  name: 'task-resolution-editor',
  description: 'Editor grande de la solución de una tarea.',
  component: Editor,
});
