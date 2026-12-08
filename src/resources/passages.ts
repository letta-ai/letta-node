// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as ModelsAPI from './models/models';

export class Passages extends APIResource {}

/**
 * Representation of a passage, which is stored in archival memory.
 */
export interface Passage {
  /**
   * The embedding of the passage.
   */
  embedding: Array<number> | null;

  /**
   * Configuration for embedding model connection and processing parameters.
   */
  embedding_config: ModelsAPI.EmbeddingConfig | null;

  /**
   * The text of the passage.
   */
  text: string;

  /**
   * The human-friendly ID of the Passage
   */
  id?: string;

  /**
   * The unique identifier of the archive containing this passage.
   */
  archive_id?: string | null;

  /**
   * The creation date of the passage.
   */
  created_at?: string | null;

  /**
   * The id of the user that made this object.
   */
  created_by_id?: string | null;

  /**
   * The unique identifier of the file associated with the passage.
   */
  file_id?: string | null;

  /**
   * The name of the file (only for source passages).
   */
  file_name?: string | null;

  /**
   * Whether this passage is deleted or not.
   */
  is_deleted?: boolean;

  /**
   * The id of the user that made this object.
   */
  last_updated_by_id?: string | null;

  /**
   * The metadata of the passage.
   */
  metadata?: { [key: string]: unknown } | null;

  /**
   * @deprecated Deprecated: Use `folder_id` field instead. The data source of the
   * passage.
   */
  source_id?: string | null;

  /**
   * Tags associated with this passage.
   */
  tags?: Array<string> | null;

  /**
   * The timestamp when the object was last updated.
   */
  updated_at?: string | null;
}

export declare namespace Passages {
  export { type Passage as Passage };
}
