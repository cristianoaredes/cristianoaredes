export type Lang = 'en' | 'pt';
/** Todo texto do site existe nos dois idiomas, lado a lado. */
export type T = { pt: string; en: string };

export type RailNode = { t: T; s: T; mono?: boolean; key?: boolean; parallel?: boolean };
export type Rail = {
  /** Descrição completa para leitor de tela. */
  alt: T;
  caption: T;
  /** Linhas paralelas que convergem no primeiro nó. */
  fan?: { count: number; each: T; label: T };
  nodes: RailNode[];
  /** Retorno de um nó para outro (índices de `nodes`). */
  loop?: { from: number; to: number; /** Retorno sem destino definido: a fonte não diz para qual etapa volta. */ open?: boolean; label: T; key?: boolean };
  /** Regras que valem para o trilho inteiro. */
  bands?: T[];
};

export type Case = {
  id: string;
  slug: T;
  title: T;
  summary: T;
  status: 'production' | 'pilot';
  /** Data do post que serve de fonte (AAAA-MM-DD). */
  date: string;
  post: string;
  stack: string[];
  context: T[];
  decisions: { what: T; why: T }[];
  how: T[];
  /** Complemento da situação, quando ela precisa de um. */
  note?: T;
  /** O que foi medido ou testado, com data. */
  proof?: T;
  rail: Rail;
};
