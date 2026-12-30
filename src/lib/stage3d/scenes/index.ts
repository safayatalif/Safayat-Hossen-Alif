import type { Scene } from "../kit";
import type { SceneKind } from "../alts";
import { agent } from "./agent";
import { assistant, call, docs, evals, inbox } from "./ai";
import { api, browser, flow, leads } from "./auto";
import { answer, audit, places, serp } from "./found";
import { design, migrate, shop } from "./sites";
import { code, deploy, modernize, mvp, rescue, saas } from "./software";
import { erp, hospital, solar } from "./systems";

export const SCENES: Record<SceneKind, Scene> = { agent, call, inbox, docs, assistant, evals, flow, leads, browser, api, erp, hospital, solar, code, saas, mvp, rescue, modernize, deploy, shop, migrate, design, audit, serp, answer, places };
