import Echo, { meta as echo } from "./echo.mdx";
import BanguatMcp, { meta as banguatMcp } from "./banguat-mcp.mdx";
import Portafolio, { meta as portafolio } from "./portafolio.mdx";
import Portal360, { meta as portal360 } from "./portal-360.mdx";
import PortalCampo, { meta as portalCampo } from "./portal-campo.mdx";
import RadarGuatecompras, { meta as radarGuatecompras } from "./radar-guatecompras.mdx";

export type ProjectMedia =
  | { type: "trailer" }
  | { type: "image"; src: string; width: number; height: number }
  | { type: "diagram"; nodes: [string, string, string]; data: string; emphasizeCenter?: boolean };

export type HowItsMade = {
  title: string;
  items: { title: string; text: string; link: { label: string; href: string } }[];
};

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

// Insignia (v7): el cuerpo del MDX es la descripción y `panel`, la pieza interactiva.
export type FlagshipMeta = {
  kind: "flagship";
  title: string;
  tag: string;
  stack: string[];
  links: ProjectLink[];
  panel: ({ type: "radar" } & RadarPanelData) | ({ type: "terminal" } & TerminalData);
};

// Filas v6, hasta la fase 7.7.
// Públicos: el cuerpo del MDX es la descripción. Casos de estudio: el cuerpo son <Fact> (lista de definiciones).
export type RowMeta = {
  title: string;
  tag: string;
  note?: string;
  media: ProjectMedia;
  stack: string[];
} & (
  | { kind: "public"; architecture: string[]; links: ProjectLink[]; howItsMade?: HowItsMade }
  | { kind: "case" }
);

export type ProjectMeta = FlagshipMeta | RowMeta;

export const projectsTitle = "Proyectos";
export const projectsNote = "Productos propios en producción y trabajo de cliente.";

export const diagramNote = "Diagrama simplificado, sin datos del cliente";

// Primero las insignia; las demás conservan su orden.
export const projects = [
  { meta: radarGuatecompras, Body: RadarGuatecompras },
  { meta: banguatMcp, Body: BanguatMcp },
  { meta: portal360, Body: Portal360 },
  { meta: portalCampo, Body: PortalCampo },
  { meta: echo, Body: Echo },
  { meta: portafolio, Body: Portafolio },
];
