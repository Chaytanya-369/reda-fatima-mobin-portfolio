import { blockTypes } from "./blocks";
import { project } from "./project";
import { article } from "./article";
import { settings } from "./settings";
import { home } from "./home";

export const schemaTypes = [settings, home, project, article, ...blockTypes];

/** Documents that exist exactly once (no “create new”, no delete). */
export const singletons = ["settings", "home"];
