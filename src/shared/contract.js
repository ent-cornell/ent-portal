// What the shared cards and filters need from the data contract. ent-website has its own copy of
// src/shared/, this file included.
import { SCHEMA } from "../../server/lib/schema.js";

export {
  GREEK_LETTERS,
  PROGRAM_SUGGESTIONS,
  VENTURE_SECTORS,
  VENTURE_STATUSES,
} from "../../server/lib/schema.js";

// Up to this many sectors per venture, most important first.
export const MAX_SECTORS = SCHEMA.ventures.fields.sectors.maxItems;

// The longest program name a venture can list.
export const MAX_PROGRAM_LENGTH = SCHEMA.ventures.fields.programs.max;
