// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Environments extends APIResource {
  /**
   * Get a specific environment connection by deviceId
   */
  retrieve(deviceID: string, options?: RequestOptions): APIPromise<EnvironmentRetrieveResponse> {
    return this._client.get(path`/v1/environments/${deviceID}`, options);
  }

  /**
   * List online and paused computers for the organization
   */
  list(
    query: EnvironmentListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<EnvironmentListResponse> {
    return this._client.get('/v1/environments', { query, ...options });
  }

  /**
   * Send a message to a specific environment connection
   */
  sendMessage(
    connectionID: string,
    body: EnvironmentSendMessageParams,
    options?: RequestOptions,
  ): APIPromise<EnvironmentSendMessageResponse> {
    return this._client.post(path`/v1/environments/${connectionID}/messages`, { body, ...options });
  }
}

export interface EnvironmentRetrieveResponse {
  id: string;

  connectedAt: number | null;

  connectionId: string | null;

  connectionName: string;

  deviceId: string;

  firstSeenAt: number;

  isOwner: boolean;

  lastHeartbeat: number | null;

  lastSeenAt: number;

  organizationId: string;

  podId: string | null;

  visibility: 'private' | 'organization';

  apiKeyOwner?: string;

  currentMode?: 'default' | 'standard' | 'acceptEdits' | 'bypassPermissions' | 'unrestricted';

  listenerInstanceId?: string;

  metadata?: EnvironmentRetrieveResponse.Metadata;

  status?: 'online' | 'paused' | 'offline';

  userId?: string;
}

export namespace EnvironmentRetrieveResponse {
  export interface Metadata {
    gitBranch?: string;

    lettaCodeVersion?: string;

    machine?: Metadata.Machine;

    nodeVersion?: string;

    os?: string;

    sandboxSize?: 'regular' | 'large' | 'xlarge';

    self_update?: Metadata.SelfUpdate;

    supported_commands?: Array<string>;

    workingDirectory?: string;

    [k: string]: unknown;
  }

  export namespace Metadata {
    export interface Machine {
      architecture?: string;

      cpu?: string;

      gpus?: Array<string>;

      memoryBytes?: number;

      model?: string;

      osName?: string;

      osVersion?: string;
    }

    export interface SelfUpdate {
      supported: boolean;

      writable: boolean;

      install_path?: string;

      manual_command?: string;

      reason?: string;
    }
  }
}

export interface EnvironmentListResponse {
  connections: Array<EnvironmentListResponse.Connection>;

  hasNextPage: boolean;
}

export namespace EnvironmentListResponse {
  export interface Connection {
    id: string;

    connectedAt: number | null;

    connectionId: string | null;

    connectionName: string;

    deviceId: string;

    firstSeenAt: number;

    isOwner: boolean;

    lastHeartbeat: number | null;

    lastSeenAt: number;

    organizationId: string;

    podId: string | null;

    visibility: 'private' | 'organization';

    apiKeyOwner?: string;

    currentMode?: 'default' | 'standard' | 'acceptEdits' | 'bypassPermissions' | 'unrestricted';

    listenerInstanceId?: string;

    metadata?: Connection.Metadata;

    status?: 'online' | 'paused' | 'offline';

    userId?: string;
  }

  export namespace Connection {
    export interface Metadata {
      gitBranch?: string;

      lettaCodeVersion?: string;

      machine?: Metadata.Machine;

      nodeVersion?: string;

      os?: string;

      sandboxSize?: 'regular' | 'large' | 'xlarge';

      self_update?: Metadata.SelfUpdate;

      supported_commands?: Array<string>;

      workingDirectory?: string;

      [k: string]: unknown;
    }

    export namespace Metadata {
      export interface Machine {
        architecture?: string;

        cpu?: string;

        gpus?: Array<string>;

        memoryBytes?: number;

        model?: string;

        osName?: string;

        osVersion?: string;
      }

      export interface SelfUpdate {
        supported: boolean;

        writable: boolean;

        install_path?: string;

        manual_command?: string;

        reason?: string;
      }
    }
  }
}

export interface EnvironmentSendMessageResponse {
  message: string;

  success: boolean;
}

export interface EnvironmentListParams {
  after?: string;

  /**
   * Filter by exact computer name.
   */
  connectionName?: string;

  /**
   * Filter by the stable device identifier.
   */
  deviceId?: string;

  /**
   * Include members’ private computers when the caller has VIEW_ALL_COMPUTERS. List
   * visibility only.
   */
  includeMemberPrivate?: string;

  /**
   * Include eligible offline computers. Ignored when onlineOnly is true.
   */
  includeOffline?: string;

  /**
   * Filter by the stable listener instance identifier.
   */
  instanceId?: string;

  limit?: string;

  onlineOnly?: string;

  paginationOrder?: 'id';

  /**
   * Filter by computer name (case-insensitive substring).
   */
  search?: string;

  source?: 'local' | 'remote';

  userId?: string;
}

export interface EnvironmentSendMessageParams {
  agentId: string;

  messages: Array<EnvironmentSendMessageParams.UnionMember0 | EnvironmentSendMessageParams.UnionMember1>;

  client_tool_allowlist?: Array<string>;

  client_toolset?: EnvironmentSendMessageParams.ClientToolset;

  conversationId?: string | null;

  exclude_interactive_tools?: boolean;

  external_tool_scope_ids?: Array<string>;

  image_failure_mode?: 'strict' | 'drop';
}

export namespace EnvironmentSendMessageParams {
  export interface UnionMember0 {
    client_message_id: string;

    content: string | Array<UnionMember0.UnionMember1>;

    role: 'user';

    otid?: string;
  }

  export namespace UnionMember0 {
    export interface UnionMember1 {
      text: string;

      type: 'text';
    }
  }

  export interface UnionMember1 {
    approvals: Array<UnionMember1.UnionMember0 | UnionMember1.UnionMember1>;

    type: 'approval';
  }

  export namespace UnionMember1 {
    export interface UnionMember0 {
      status: 'success' | 'error';

      tool_call_id: string;

      tool_return: string | Array<UnionMember0.UnionMember1>;

      stderr?: Array<string> | null;

      stdout?: Array<string> | null;

      type?: 'tool';
    }

    export namespace UnionMember0 {
      export interface UnionMember1 {
        text: string;

        type: 'text';
      }
    }

    export interface UnionMember1 {
      approve: boolean;

      tool_call_id: string;

      reason?: string | null;

      type?: 'approval';

      updated_input?: { [key: string]: unknown } | null;
    }
  }

  export interface ClientToolset {
    base?: string;

    include?: Array<string>;
  }
}

export declare namespace Environments {
  export {
    type EnvironmentRetrieveResponse as EnvironmentRetrieveResponse,
    type EnvironmentListResponse as EnvironmentListResponse,
    type EnvironmentSendMessageResponse as EnvironmentSendMessageResponse,
    type EnvironmentListParams as EnvironmentListParams,
    type EnvironmentSendMessageParams as EnvironmentSendMessageParams,
  };
}
