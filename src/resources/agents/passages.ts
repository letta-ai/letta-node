// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as PassagesAPI from '../passages';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Passages extends APIResource {
  /**
   * Insert a memory into an agent's archival memory store.
   */
  create(
    agentID: string,
    body: PassageCreateParams,
    options?: RequestOptions,
  ): APIPromise<PassageCreateResponse> {
    return this._client.post(path`/v1/agents/${agentID}/archival-memory`, { body, ...options });
  }

  /**
   * Retrieve the memories in an agent's archival memory store (paginated query).
   */
  list(
    agentID: string,
    query: PassageListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PassageListResponse> {
    return this._client.get(path`/v1/agents/${agentID}/archival-memory`, { query, ...options });
  }

  /**
   * Delete a memory from an agent's archival memory store.
   */
  delete(memoryID: string, params: PassageDeleteParams, options?: RequestOptions): APIPromise<unknown> {
    const { agent_id } = params;
    return this._client.delete(path`/v1/agents/${agent_id}/archival-memory/${memoryID}`, options);
  }
}

export type PassageCreateResponse = Array<PassagesAPI.Passage>;

export type PassageListResponse = Array<PassagesAPI.Passage>;

export type PassageDeleteResponse = unknown;

export interface PassageCreateParams {
  /**
   * Text to write to archival memory.
   */
  text: string;

  /**
   * Optional timestamp for the memory (defaults to current UTC time).
   */
  created_at?: string | null;

  /**
   * Optional list of tags to attach to the memory.
   */
  tags?: Array<string> | null;
}

export interface PassageListParams {
  /**
   * Unique ID of the memory to start the query range at.
   */
  after?: string | null;

  /**
   * Whether to sort passages oldest to newest (True, default) or newest to oldest
   * (False)
   */
  ascending?: boolean | null;

  /**
   * Unique ID of the memory to end the query range at.
   */
  before?: string | null;

  /**
   * How many results to include in the response.
   */
  limit?: number | null;

  /**
   * Search passages by text
   */
  search?: string | null;
}

export interface PassageDeleteParams {
  /**
   * The ID of the agent in the format 'agent-<uuid4>'
   */
  agent_id: string;
}

export declare namespace Passages {
  export {
    type PassageCreateResponse as PassageCreateResponse,
    type PassageListResponse as PassageListResponse,
    type PassageDeleteResponse as PassageDeleteResponse,
    type PassageCreateParams as PassageCreateParams,
    type PassageListParams as PassageListParams,
    type PassageDeleteParams as PassageDeleteParams,
  };
}
