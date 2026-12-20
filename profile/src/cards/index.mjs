import { tiles as hero } from "./hero.mjs";
import { tiles as stats } from "./stats.mjs";
import { tiles as activity } from "./activity.mjs";
import { tiles as languages } from "./languages.mjs";
import { tiles as history } from "./history.mjs";
import { tiles as story } from "./story.mjs";
import { tiles as now } from "./now.mjs";
import { tiles as projects } from "./projects.mjs";
import { tiles as shipped } from "./shipped.mjs";
import { tiles as showcase3d } from "./showcase3d.mjs";
import { tiles as stack } from "./stack.mjs";
import { tiles as socials } from "./socials.mjs";
import { tiles as footer } from "./footer.mjs";

export const collectAllTiles = (ctx) => [
  ...hero(ctx),
  ...stats(ctx),
  ...activity(ctx),
  ...languages(ctx),
  ...history(ctx),
  ...story(ctx),
  ...now(ctx),
  ...projects(ctx),
  ...shipped(ctx),
  ...showcase3d(ctx),
  ...stack(ctx),
  ...socials(ctx),
  ...footer(ctx),
];
