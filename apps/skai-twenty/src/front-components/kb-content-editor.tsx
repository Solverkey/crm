import { defineFrontComponent } from 'twenty-sdk/define';

import { LongTextEditor } from 'src/components/long-text-editor';
import { FRONT } from 'src/constants/ids';

const Editor = () => (
  <LongTextEditor
    objectNameSingular="kbArticle"
    objectNamePlural="kbArticles"
      hint="Esto es lo que lee el agente de SKAI. Separa los apartados con un título en su propia línea para que pueda buscar solo la parte que necesita."
    fields={[{ name: 'content', label: 'Contenido', placeholder: 'Escribe el manual o el procedimiento. Usa títulos en líneas propias (p. ej. «Reinicio») para que SKAI encuentre cada apartado.' }]}
  />
);

export default defineFrontComponent({
  universalIdentifier: FRONT.KB_CONTENT_EDITOR,
  name: 'kb-content-editor',
  description: 'Editor grande del contenido de un artículo de conocimiento.',
  component: Editor,
});
