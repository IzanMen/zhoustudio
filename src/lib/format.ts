/** Número de orden con dos dígitos: 1 → "01". */
export const pad2 = (n: number) => String(n).padStart(2, '0');

/** Separa un titular en líneas (por "\n") para la animación `lines`. */
export const lines = (text: string) => text.split('\n');
