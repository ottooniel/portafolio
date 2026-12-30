import Echo, { meta as echo } from "./echo.mdx";
import BanguatMcp, { meta as banguatMcp } from "./banguat-mcp.mdx";
import Portal360, { meta as portal360 } from "./portal-360.mdx";
import PortalCampo, { meta as portalCampo } from "./portal-campo.mdx";
import RadarGuatecompras, { meta as radarGuatecompras } from "./radar-guatecompras.mdx";

type ProjectLink = { label: string; href: string };

export type RadarPanelData = {
  domain: string;
  badge: string;
  tabsLabel: string;
  summaryLabel: string;
  tabs: { label: string; value: string; name: string; note: string }[];
  source: string;
};

export type TerminalData = {
  command: string;
  // `label` es el nombre accesible en reposo; los `*Status` se anuncian al copiar.
  copy: { idle: string; ok: string; failed: string; label: string; okStatus: string; failedStatus: string };
  toolsLabel: string;
  tools: { name: string; call: string; response: string }[];
  note: string;
};

// Detalle del modal, en este orden. Lo que Ottoniel no haya confirmado se deja fuera y no se muestra.
type ProjectDetailMeta = {
  title: string;
  tag: string;
  // Solo si el resumen del modal es distinto del texto de la tarjeta (Echo).
  summary?: string;
  role?: string;
  problem?: string;
  features?: [string, string][];
  architecture: [string, string][];
  decision: string;
  discarded?: string;
  result?: string;
  // Enlaces de prueba que solo van en el modal, después de los de la tarjeta.
  proof?: ProjectLink[];
};

// Insignia (v7): el cuerpo del MDX es la descripción y `panel`, la pieza interactiva.
export type FlagshipMeta = ProjectDetailMeta & {
  kind: "flagship";
  stack: string[];
  links: ProjectLink[];
  panel: ({ type: "radar" } & RadarPanelData) | ({ type: "terminal" } & TerminalData);
};

export type BentoMeta = ProjectDetailMeta & (
  | { kind: "form" | "map"; stack: string[]; flow: [string, string, string] }
  | { kind: "echo"; links: ProjectLink[]; description: string; playLabel: string; pauseLabel: string }
);

export type ProjectMeta = FlagshipMeta | BentoMeta;

export const detail = {
  open: "Ver detalle",
  close: "Cerrar",
  role: "Mi rol",
  problem: "Problema",
  features: "Qué incluye",
  architecture: "Arquitectura",
  decision: "Decisión clave",
  discarded: "Qué descarté",
  result: "Resultado",
  privateNote: "Proyecto privado de cliente: sin capturas ni demo pública.",
};

export const projectsTitle = "Proyectos";
export const projectsNote = "Productos propios en producción y trabajo de cliente.";

export const projects = [
  { meta: radarGuatecompras, Body: RadarGuatecompras },
  { meta: banguatMcp, Body: BanguatMcp },
  { meta: portal360, Body: Portal360 },
  { meta: portalCampo, Body: PortalCampo },
  { meta: echo, Body: Echo },
];
