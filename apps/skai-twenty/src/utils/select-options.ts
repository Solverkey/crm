type OptionColor =
  | 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'pink'
  | 'gray' | 'turquoise' | 'sky' | 'amber' | 'grass' | 'tomato' | 'violet';

// Construye las opciones de un SELECT a partir de [valor, etiqueta, color].
export const selectOptions = (options: [string, string, OptionColor][]) =>
  options.map(([value, label, color], position) => ({
    value,
    label,
    color,
    position,
  }));
