import type { Scene } from "../kit";
import type { SceneKind } from "../alts";
import { agent, assistant, audit, call, docs, evals, inbox, rescue } from "./agents";
import { answer, code, deploy, design, migrate, mvp, places, saas, serp, shop } from "./build";
import { api, browser, erp, flow, hospital, leads, modernize, solar } from "./work";

export const SCENES: Record<SceneKind, Scene> = { agent, call, inbox, docs, assistant, evals, flow, leads, browser, api, erp, hospital, solar, code, saas, mvp, rescue, modernize, deploy, shop, migrate, design, audit, serp, answer, places };
