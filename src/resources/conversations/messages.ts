// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AgentsAPI from '../agents/agents';
import * as MessagesAPI from '../agents/messages';
import { MessagesArrayPage } from '../agents/messages';
import { APIPromise } from '../../core/api-promise';
import { ArrayPage, type ArrayPageParams, PagePromise } from '../../core/pagination';
import { Stream } from '../../core/streaming';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Messages extends APIResource {
  /**
   * Send a message to a conversation and get a response.
   *
   * This endpoint sends a message to an existing conversation. By default
   * (streaming=true), returns a streaming response (Server-Sent Events). Set
   * streaming=false to get a complete JSON response.
   *
   * **Agent-direct mode**: Pass conversation_id="default" with agent_id in request
   * body to send messages to the agent's default conversation with locking.
   *
   * **Deprecated**: Passing an agent ID as conversation_id still works but will be
   * removed.
   */
  create(
    conversationID: string,
    body: MessageCreateParams,
    options?: RequestOptions,
  ): APIPromise<Stream<MessagesAPI.LettaStreamingResponse>> {
    return this._client.post(path`/v1/conversations/${conversationID}/messages`, {
      body,
      ...options,
      stream: true,
    }) as APIPromise<Stream<MessagesAPI.LettaStreamingResponse>>;
  }

  /**
   * List all messages in a conversation.
   *
   * Returns LettaMessage objects (UserMessage, AssistantMessage, etc.) for all
   * messages in the conversation, with support for cursor-based pagination.
   *
   * **Agent-direct mode**: Pass conversation_id="default" with agent_id parameter to
   * list messages from the agent's default conversation.
   *
   * **Deprecated**: Passing an agent ID as conversation_id still works but will be
   * removed.
   */
  list(
    conversationID: string,
    query: MessageListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<MessagesArrayPage, MessagesAPI.Message> {
    return this._client.getAPIList(
      path`/v1/conversations/${conversationID}/messages`,
      ArrayPage<MessagesAPI.Message>,
      { query, ...options },
    );
  }

  /**
   * Compact (summarize) a conversation's message history.
   *
   * This endpoint summarizes the in-context messages for a specific conversation,
   * reducing the message count while preserving important context.
   *
   * **Agent-direct mode**: Pass conversation_id="default" with agent_id in request
   * body to compact the agent's default conversation messages.
   *
   * **Deprecated**: Passing an agent ID as conversation_id still works but will be
   * removed.
   */
  compact(
    conversationID: string,
    body: MessageCompactParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CompactionResponse> {
    return this._client.post(path`/v1/conversations/${conversationID}/compact`, { body, ...options });
  }

  /**
   * Resume the stream for the most recent active run in a conversation.
   *
   * This endpoint allows you to reconnect to an active background stream for a
   * conversation, enabling recovery from network interruptions.
   *
   * **Agent-direct mode**: Pass conversation_id="default" with agent_id in request
   * body to retrieve the stream for the agent's most recent active run.
   *
   * **Direct run access**: Pass run_id directly to skip run lookup entirely. Useful
   * for recovery from duplicate request 409 errors.
   *
   * **OTID lookup**: Pass otid to look up the run_id from Redis. Useful when you
   * have the otid from a 409 error response.
   *
   * **Deprecated**: Passing an agent ID as conversation_id still works but will be
   * removed.
   */
  stream(
    conversationID: string,
    body: MessageStreamParams | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Stream<MessagesAPI.LettaStreamingResponse>> {
    return this._client.post(path`/v1/conversations/${conversationID}/stream`, {
      body,
      ...options,
      stream: true,
    }) as APIPromise<Stream<MessagesAPI.LettaStreamingResponse>>;
  }
}

export interface CompactionRequest {
  /**
   * Configuration for conversation compaction / summarization.
   *
   * Per-model settings (temperature, max tokens, etc.) are derived from the default
   * configuration for that handle.
   */
  compaction_settings?: CompactionRequest.CompactionSettings | null;
}

export namespace CompactionRequest {
  /**
   * Configuration for conversation compaction / summarization.
   *
   * Per-model settings (temperature, max tokens, etc.) are derived from the default
   * configuration for that handle.
   */
  export interface CompactionSettings {
    /**
     * The maximum length of the summary in characters. If none, no clipping is
     * performed.
     */
    clip_chars?: number | null;

    keep_recent_tokens?: number;

    /**
     * The type of summarization technique use.
     */
    mode?:
      | 'all'
      | 'sliding_window'
      | 'self_compact_all'
      | 'self_compact_sliding_window'
      | 'self_compact_sliding_window_fixed_tail';

    /**
     * Model handle to use for sliding_window/all summarization (format:
     * provider/model-name). If None, uses lightweight provider-specific defaults.
     */
    model?: string | null;

    /**
     * Optional model settings used to override defaults for the summarizer model.
     */
    model_settings?:
      | AgentsAPI.OpenAIModelSettings
      | CompactionSettings.SgLangModelSettings
      | AgentsAPI.AnthropicModelSettings
      | CompactionSettings.MiniMaxModelSettings
      | AgentsAPI.GoogleAIModelSettings
      | AgentsAPI.GoogleVertexModelSettings
      | AgentsAPI.AzureModelSettings
      | AgentsAPI.XaiModelSettings
      | CompactionSettings.MoonshotModelSettings
      | CompactionSettings.ZaiModelSettings
      | CompactionSettings.ZaiCodingModelSettings
      | CompactionSettings.MoonshotCodingModelSettings
      | AgentsAPI.GroqModelSettings
      | AgentsAPI.DeepseekModelSettings
      | AgentsAPI.TogetherModelSettings
      | AgentsAPI.BedrockModelSettings
      | CompactionSettings.BasetenModelSettings
      | CompactionSettings.OpenRouterModelSettings
      | CompactionSettings.ChatGptoAuthModelSettings
      | null;

    /**
     * The prompt to use for summarization. If None, uses mode-specific default.
     */
    prompt?: string | null;

    /**
     * Whether to include an acknowledgement post-prompt (helps prevent non-summary
     * outputs).
     */
    prompt_acknowledgement?: boolean;

    /**
     * The initial fraction of messages to summarize (only used in sliding window
     * modes). Higher values summarize more aggressively; the fraction can increase in
     * 10% steps to fit the token budget.
     */
    sliding_window_percentage?: number;
  }

  export namespace CompactionSettings {
    /**
     * SGLang model configuration (OpenAI-compatible runtime with SGLang-specific
     * parsing).
     */
    export interface SgLangModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'sglang';

      /**
       * The reasoning configuration for the model.
       */
      reasoning?: SgLangModelSettings.Reasoning;

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * Enable strict mode for tool calling. When true, tool outputs are guaranteed to
       * match JSON schemas.
       */
      strict?: boolean;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * SGLang tool call parser name (for example 'glm47', 'qwen25', or 'hermes').
       */
      tool_call_parser?: string | null;
    }

    export namespace SgLangModelSettings {
      /**
       * The reasoning configuration for the model.
       */
      export interface Reasoning {
        /**
         * The reasoning effort to use when generating text reasoning models. Supported
         * values depend on the model and provider.
         */
        reasoning_effort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
      }
    }

    /**
     * MiniMax model configuration (Anthropic-compatible).
     */
    export interface MiniMaxModelSettings {
      /**
       * Effort level for supported Anthropic models (controls token spending). 'xhigh'
       * and 'max' are available on Opus 4.6+. Not setting this gives similar performance
       * to 'high'.
       */
      effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;

      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'minimax';

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * Enable strict mode for tool calling. When true, tool outputs are guaranteed to
       * match JSON schemas.
       */
      strict?: boolean;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * The thinking configuration for the model.
       */
      thinking?: MiniMaxModelSettings.Thinking;

      /**
       * Soft control for how verbose model output should be, used for GPT-5 models.
       */
      verbosity?: 'low' | 'medium' | 'high' | null;
    }

    export namespace MiniMaxModelSettings {
      /**
       * The thinking configuration for the model.
       */
      export interface Thinking {
        /**
         * The maximum number of tokens the model can use for extended thinking.
         */
        budget_tokens?: number;

        /**
         * The type of thinking to use.
         */
        type?: 'enabled' | 'disabled';
      }
    }

    /**
     * Moonshot/Kimi model configuration (OpenAI-compatible).
     */
    export interface MoonshotModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'moonshot';

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * Enable strict mode for tool calling. When true, tool outputs are guaranteed to
       * match JSON schemas.
       */
      strict?: boolean;

      /**
       * The temperature of the model.
       */
      temperature?: number;
    }

    /**
     * Z.ai (ZhipuAI) model configuration (OpenAI-compatible).
     */
    export interface ZaiModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'zai';

      /**
       * The reasoning effort for Z.ai models that support explicit effort control.
       */
      reasoning_effort?: 'low' | 'high' | 'max' | null;

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * The thinking configuration for GLM-4.5+ models.
       */
      thinking?: ZaiModelSettings.Thinking;
    }

    export namespace ZaiModelSettings {
      /**
       * The thinking configuration for GLM-4.5+ models.
       */
      export interface Thinking {
        /**
         * If False, preserved thinking is used (recommended for agents).
         */
        clear_thinking?: boolean;

        /**
         * Whether thinking is enabled or disabled.
         */
        type?: 'enabled' | 'disabled';
      }
    }

    /**
     * Z.ai coding model configuration (OpenAI-compatible, zai_coding provider).
     */
    export interface ZaiCodingModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'zai_coding';

      /**
       * The reasoning effort for Z.ai models that support explicit effort control.
       */
      reasoning_effort?: 'low' | 'high' | 'max' | null;

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * The thinking configuration for GLM-4.5+ models.
       */
      thinking?: ZaiCodingModelSettings.Thinking;
    }

    export namespace ZaiCodingModelSettings {
      /**
       * The thinking configuration for GLM-4.5+ models.
       */
      export interface Thinking {
        /**
         * If False, preserved thinking is used (recommended for agents).
         */
        clear_thinking?: boolean;

        /**
         * Whether thinking is enabled or disabled.
         */
        type?: 'enabled' | 'disabled';
      }
    }

    /**
     * Kimi Code model configuration (Anthropic-compatible).
     */
    export interface MoonshotCodingModelSettings {
      /**
       * Effort level for supported Anthropic models (controls token spending). 'xhigh'
       * and 'max' are available on Opus 4.6+. Not setting this gives similar performance
       * to 'high'.
       */
      effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;

      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'moonshot_coding';

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * Enable strict mode for tool calling. When true, tool outputs are guaranteed to
       * match JSON schemas.
       */
      strict?: boolean;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * The thinking configuration for the model.
       */
      thinking?: MoonshotCodingModelSettings.Thinking;

      /**
       * Soft control for how verbose model output should be, used for GPT-5 models.
       */
      verbosity?: 'low' | 'medium' | 'high' | null;
    }

    export namespace MoonshotCodingModelSettings {
      /**
       * The thinking configuration for the model.
       */
      export interface Thinking {
        /**
         * The maximum number of tokens the model can use for extended thinking.
         */
        budget_tokens?: number;

        /**
         * The type of thinking to use.
         */
        type?: 'enabled' | 'disabled';
      }
    }

    /**
     * Baseten model configuration (OpenAI-compatible).
     */
    export interface BasetenModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'baseten';

      /**
       * The temperature of the model.
       */
      temperature?: number;
    }

    /**
     * OpenRouter model configuration (OpenAI-compatible).
     */
    export interface OpenRouterModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'openrouter';

      /**
       * The reasoning configuration for the model.
       */
      reasoning?: OpenRouterModelSettings.Reasoning | null;

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * The temperature of the model.
       */
      temperature?: number;
    }

    export namespace OpenRouterModelSettings {
      /**
       * The reasoning configuration for the model.
       */
      export interface Reasoning {
        /**
         * The reasoning effort to use when generating text reasoning models. Supported
         * values depend on the model and provider.
         */
        reasoning_effort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
      }
    }

    /**
     * ChatGPT OAuth model configuration (uses ChatGPT backend API).
     */
    export interface ChatGptoAuthModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'chatgpt_oauth';

      /**
       * The reasoning configuration for the model.
       */
      reasoning?: ChatGptoAuthModelSettings.Reasoning;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * Soft control for how verbose model output should be, used for GPT-5 models.
       */
      verbosity?: 'low' | 'medium' | 'high' | null;
    }

    export namespace ChatGptoAuthModelSettings {
      /**
       * The reasoning configuration for the model.
       */
      export interface Reasoning {
        /**
         * The reasoning effort level for GPT-5.x and o-series models. 'max' is supported
         * only by GPT-5.6 models.
         */
        reasoning_effort?: 'none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
      }
    }
  }
}

export interface CompactionResponse {
  num_messages_after: number;

  num_messages_before: number;

  summary: string;
}

export type MessageStreamResponse = unknown;

export interface MessageCreateParams {
  /**
   * Agent ID for agent-direct mode with 'default' conversation. Use with
   * conversation_id='default' in the URL path.
   */
  agent_id?: string | null;

  /**
   * @deprecated The name of the message argument in the designated message tool.
   * Still supported for legacy agent types, but deprecated for letta_v1_agent
   * onward.
   */
  assistant_message_tool_kwarg?: string;

  /**
   * @deprecated The name of the designated message tool. Still supported for legacy
   * agent types, but deprecated for letta_v1_agent onward.
   */
  assistant_message_tool_name?: string;

  /**
   * Whether to process the request in the background (only used when
   * streaming=true).
   */
  background?: boolean;

  /**
   * Client-side skills available in the environment. These are rendered in the
   * system prompt's available skills section alongside agent-scoped skills from
   * MemFS.
   */
  client_skills?: Array<MessageCreateParams.ClientSkill> | null;

  /**
   * Client-side tools that the agent can call. When the agent calls a client-side
   * tool, execution pauses and returns control to the client to execute the tool and
   * provide the result via a ToolReturn.
   */
  client_tools?: Array<MessageCreateParams.ClientTool> | null;

  /**
   * @deprecated If set to True, enables reasoning before responses or tool calls
   * from the agent.
   */
  enable_thinking?: string;

  /**
   * If True, compaction events emit structured `SummaryMessage` and `EventMessage`
   * types. If False (default), compaction messages are not included in the response.
   */
  include_compaction_messages?: boolean;

  /**
   * Whether to include periodic keepalive ping messages in the stream to prevent
   * connection timeouts (only used when streaming=true).
   */
  include_pings?: boolean;

  /**
   * Only return specified message types in the response. If `None` (default) returns
   * all messages.
   */
  include_return_message_types?: Array<MessagesAPI.MessageType> | null;

  /**
   * Syntactic sugar for a single user message. Equivalent to messages=[{'role':
   * 'user', 'content': input}].
   */
  input?:
    | string
    | Array<
        | MessagesAPI.TextContent
        | MessagesAPI.ImageContent
        | MessagesAPI.ToolCallContent
        | MessagesAPI.ToolReturnContent
        | MessagesAPI.ReasoningContent
        | MessagesAPI.RedactedReasoningContent
        | MessagesAPI.OmittedReasoningContent
        | MessageCreateParams.SummarizedReasoningContent
      >
    | null;

  /**
   * Maximum number of steps the agent should take to process the request.
   */
  max_steps?: number;

  /**
   * The messages to be sent to the agent.
   */
  messages?: Array<
    AgentsAPI.MessageCreate | MessagesAPI.ApprovalCreate | MessageCreateParams.ToolReturnCreate
  > | null;

  /**
   * Model handle to use for this request instead of the agent's default model. This
   * allows sending a message to a different model without changing the agent's
   * configuration.
   */
  override_model?: string | null;

  /**
   * Optional per-request system prompt override. When set, this is passed directly
   * to the underlying LLM request and bypasses the persisted/compiled system message
   * for that request.
   */
  override_system?: string | null;

  /**
   * Request-scoped JSON Schema response format. This does not persist to the
   * conversation or agent.
   */
  response_format?: AgentsAPI.JsonSchemaResponseFormat;

  /**
   * If True, returns log probabilities of the output tokens in the response. Useful
   * for RL training. Only supported for OpenAI-compatible providers (including
   * SGLang).
   */
  return_logprobs?: boolean;

  /**
   * If True, returns token IDs and logprobs for ALL LLM generations in the agent
   * step, not just the last one. Uses SGLang native /generate endpoint. Returns
   * 'turns' field with TurnTokenData for each assistant/tool turn. Required for
   * proper multi-turn RL training with loss masking.
   */
  return_token_ids?: boolean;

  /**
   * Flag to determine if individual tokens should be streamed, rather than streaming
   * per step (only used when streaming=true).
   */
  stream_tokens?: boolean;

  /**
   * If True (default), returns a streaming response (Server-Sent Events). If False,
   * returns a complete JSON response.
   */
  streaming?: boolean;

  /**
   * Number of most likely tokens to return at each position (0-20). Requires
   * return_logprobs=True.
   */
  top_logprobs?: number | null;

  /**
   * @deprecated Whether the server should parse specific tool call arguments
   * (default `send_message`) as `AssistantMessage` objects. Still supported for
   * legacy agent types, but deprecated for letta_v1_agent onward.
   */
  use_assistant_message?: boolean;
}

export namespace MessageCreateParams {
  /**
   * Schema for a client-side skill passed in the request.
   *
   * Client-side skills represent environment-provided capabilities (e.g.
   * project-scoped skills) that are not stored in the agent's MemFS but should
   * appear in the system prompt's available skills section.
   */
  export interface ClientSkill {
    /**
     * Description of what the skill does
     */
    description: string;

    /**
     * Path or location hint for the skill (e.g. skills/my-skill/SKILL.md)
     */
    location: string;

    /**
     * The name of the skill
     */
    name: string;
  }

  /**
   * Schema for a client-side tool passed in the request.
   *
   * Client-side tools are executed by the client, not the server. When the agent
   * calls a client-side tool, execution pauses and returns control to the client to
   * execute the tool and provide the result.
   */
  export interface ClientTool {
    /**
     * The name of the tool function
     */
    name: string;

    /**
     * Description of what the tool does
     */
    description?: string | null;

    /**
     * JSON Schema for the function parameters
     */
    parameters?: { [key: string]: unknown } | null;
  }

  /**
   * The style of reasoning content returned by the OpenAI Responses API
   */
  export interface SummarizedReasoningContent {
    /**
     * The unique identifier for this reasoning step.
     */
    id: string;

    /**
     * Summaries of the reasoning content.
     */
    summary: Array<SummarizedReasoningContent.Summary>;

    /**
     * The encrypted reasoning content.
     */
    encrypted_content?: string;

    /**
     * Indicates this is a summarized reasoning step.
     */
    type?: 'summarized_reasoning';
  }

  export namespace SummarizedReasoningContent {
    export interface Summary {
      /**
       * The index of the summary part.
       */
      index: number;

      /**
       * The text of the summary part.
       */
      text: string;
    }
  }

  /**
   * Submit tool return(s) from client-side tool execution.
   *
   * This is the preferred way to send tool results back to the agent after
   * client-side tool execution. It is equivalent to sending an ApprovalCreate with
   * tool return approvals, but provides a cleaner API for the common case.
   */
  export interface ToolReturnCreate {
    /**
     * List of tool returns from client-side execution
     */
    tool_returns: Array<MessagesAPI.ToolReturn>;

    /**
     * The multi-agent group that the message was sent in
     */
    group_id?: string | null;

    /**
     * The offline threading id (OTID). Set by the client to deduplicate requests. Used
     * for idempotency in background streaming mode — each message in a request must
     * have a unique OTID. Retries of the same request should reuse the same OTIDs.
     */
    otid?: string | null;

    /**
     * The message type to be created.
     */
    type?: 'tool_return';
  }
}

export interface MessageListParams extends ArrayPageParams {
  /**
   * Agent ID for agent-direct mode with 'default' conversation
   */
  agent_id?: string | null;

  /**
   * Group ID to filter messages by.
   */
  group_id?: string | null;

  /**
   * Whether to include error messages and error statuses. For debugging purposes
   * only.
   */
  include_err?: boolean | null;

  /**
   * Message types to include in response. When null, all message types are returned.
   */
  include_return_message_types?: Array<MessagesAPI.MessageType> | null;

  /**
   * Filter persisted messages to user messages before pagination.
   */
  message_type?: 'user_message';
}

export interface MessageCompactParams {
  /**
   * Agent ID for agent-direct mode with 'default' conversation. Use with
   * conversation_id='default' in the URL path.
   */
  agent_id?: string | null;

  /**
   * Configuration for conversation compaction / summarization.
   *
   * Per-model settings (temperature, max tokens, etc.) are derived from the default
   * configuration for that handle.
   */
  compaction_settings?: MessageCompactParams.CompactionSettings | null;
}

export namespace MessageCompactParams {
  /**
   * Configuration for conversation compaction / summarization.
   *
   * Per-model settings (temperature, max tokens, etc.) are derived from the default
   * configuration for that handle.
   */
  export interface CompactionSettings {
    /**
     * The maximum length of the summary in characters. If none, no clipping is
     * performed.
     */
    clip_chars?: number | null;

    keep_recent_tokens?: number;

    /**
     * The type of summarization technique use.
     */
    mode?:
      | 'all'
      | 'sliding_window'
      | 'self_compact_all'
      | 'self_compact_sliding_window'
      | 'self_compact_sliding_window_fixed_tail';

    /**
     * Model handle to use for sliding_window/all summarization (format:
     * provider/model-name). If None, uses lightweight provider-specific defaults.
     */
    model?: string | null;

    /**
     * Optional model settings used to override defaults for the summarizer model.
     */
    model_settings?:
      | AgentsAPI.OpenAIModelSettings
      | CompactionSettings.SgLangModelSettings
      | AgentsAPI.AnthropicModelSettings
      | CompactionSettings.MiniMaxModelSettings
      | AgentsAPI.GoogleAIModelSettings
      | AgentsAPI.GoogleVertexModelSettings
      | AgentsAPI.AzureModelSettings
      | AgentsAPI.XaiModelSettings
      | CompactionSettings.MoonshotModelSettings
      | CompactionSettings.ZaiModelSettings
      | CompactionSettings.ZaiCodingModelSettings
      | CompactionSettings.MoonshotCodingModelSettings
      | AgentsAPI.GroqModelSettings
      | AgentsAPI.DeepseekModelSettings
      | AgentsAPI.TogetherModelSettings
      | AgentsAPI.BedrockModelSettings
      | CompactionSettings.BasetenModelSettings
      | CompactionSettings.OpenRouterModelSettings
      | CompactionSettings.ChatGptoAuthModelSettings
      | null;

    /**
     * The prompt to use for summarization. If None, uses mode-specific default.
     */
    prompt?: string | null;

    /**
     * Whether to include an acknowledgement post-prompt (helps prevent non-summary
     * outputs).
     */
    prompt_acknowledgement?: boolean;

    /**
     * The initial fraction of messages to summarize (only used in sliding window
     * modes). Higher values summarize more aggressively; the fraction can increase in
     * 10% steps to fit the token budget.
     */
    sliding_window_percentage?: number;
  }

  export namespace CompactionSettings {
    /**
     * SGLang model configuration (OpenAI-compatible runtime with SGLang-specific
     * parsing).
     */
    export interface SgLangModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'sglang';

      /**
       * The reasoning configuration for the model.
       */
      reasoning?: SgLangModelSettings.Reasoning;

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * Enable strict mode for tool calling. When true, tool outputs are guaranteed to
       * match JSON schemas.
       */
      strict?: boolean;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * SGLang tool call parser name (for example 'glm47', 'qwen25', or 'hermes').
       */
      tool_call_parser?: string | null;
    }

    export namespace SgLangModelSettings {
      /**
       * The reasoning configuration for the model.
       */
      export interface Reasoning {
        /**
         * The reasoning effort to use when generating text reasoning models. Supported
         * values depend on the model and provider.
         */
        reasoning_effort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
      }
    }

    /**
     * MiniMax model configuration (Anthropic-compatible).
     */
    export interface MiniMaxModelSettings {
      /**
       * Effort level for supported Anthropic models (controls token spending). 'xhigh'
       * and 'max' are available on Opus 4.6+. Not setting this gives similar performance
       * to 'high'.
       */
      effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;

      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'minimax';

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * Enable strict mode for tool calling. When true, tool outputs are guaranteed to
       * match JSON schemas.
       */
      strict?: boolean;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * The thinking configuration for the model.
       */
      thinking?: MiniMaxModelSettings.Thinking;

      /**
       * Soft control for how verbose model output should be, used for GPT-5 models.
       */
      verbosity?: 'low' | 'medium' | 'high' | null;
    }

    export namespace MiniMaxModelSettings {
      /**
       * The thinking configuration for the model.
       */
      export interface Thinking {
        /**
         * The maximum number of tokens the model can use for extended thinking.
         */
        budget_tokens?: number;

        /**
         * The type of thinking to use.
         */
        type?: 'enabled' | 'disabled';
      }
    }

    /**
     * Moonshot/Kimi model configuration (OpenAI-compatible).
     */
    export interface MoonshotModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'moonshot';

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * Enable strict mode for tool calling. When true, tool outputs are guaranteed to
       * match JSON schemas.
       */
      strict?: boolean;

      /**
       * The temperature of the model.
       */
      temperature?: number;
    }

    /**
     * Z.ai (ZhipuAI) model configuration (OpenAI-compatible).
     */
    export interface ZaiModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'zai';

      /**
       * The reasoning effort for Z.ai models that support explicit effort control.
       */
      reasoning_effort?: 'low' | 'high' | 'max' | null;

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * The thinking configuration for GLM-4.5+ models.
       */
      thinking?: ZaiModelSettings.Thinking;
    }

    export namespace ZaiModelSettings {
      /**
       * The thinking configuration for GLM-4.5+ models.
       */
      export interface Thinking {
        /**
         * If False, preserved thinking is used (recommended for agents).
         */
        clear_thinking?: boolean;

        /**
         * Whether thinking is enabled or disabled.
         */
        type?: 'enabled' | 'disabled';
      }
    }

    /**
     * Z.ai coding model configuration (OpenAI-compatible, zai_coding provider).
     */
    export interface ZaiCodingModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'zai_coding';

      /**
       * The reasoning effort for Z.ai models that support explicit effort control.
       */
      reasoning_effort?: 'low' | 'high' | 'max' | null;

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * The thinking configuration for GLM-4.5+ models.
       */
      thinking?: ZaiCodingModelSettings.Thinking;
    }

    export namespace ZaiCodingModelSettings {
      /**
       * The thinking configuration for GLM-4.5+ models.
       */
      export interface Thinking {
        /**
         * If False, preserved thinking is used (recommended for agents).
         */
        clear_thinking?: boolean;

        /**
         * Whether thinking is enabled or disabled.
         */
        type?: 'enabled' | 'disabled';
      }
    }

    /**
     * Kimi Code model configuration (Anthropic-compatible).
     */
    export interface MoonshotCodingModelSettings {
      /**
       * Effort level for supported Anthropic models (controls token spending). 'xhigh'
       * and 'max' are available on Opus 4.6+. Not setting this gives similar performance
       * to 'high'.
       */
      effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;

      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'moonshot_coding';

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * Enable strict mode for tool calling. When true, tool outputs are guaranteed to
       * match JSON schemas.
       */
      strict?: boolean;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * The thinking configuration for the model.
       */
      thinking?: MoonshotCodingModelSettings.Thinking;

      /**
       * Soft control for how verbose model output should be, used for GPT-5 models.
       */
      verbosity?: 'low' | 'medium' | 'high' | null;
    }

    export namespace MoonshotCodingModelSettings {
      /**
       * The thinking configuration for the model.
       */
      export interface Thinking {
        /**
         * The maximum number of tokens the model can use for extended thinking.
         */
        budget_tokens?: number;

        /**
         * The type of thinking to use.
         */
        type?: 'enabled' | 'disabled';
      }
    }

    /**
     * Baseten model configuration (OpenAI-compatible).
     */
    export interface BasetenModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'baseten';

      /**
       * The temperature of the model.
       */
      temperature?: number;
    }

    /**
     * OpenRouter model configuration (OpenAI-compatible).
     */
    export interface OpenRouterModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'openrouter';

      /**
       * The reasoning configuration for the model.
       */
      reasoning?: OpenRouterModelSettings.Reasoning | null;

      /**
       * The response format for the model.
       */
      response_format?:
        | AgentsAPI.TextResponseFormat
        | AgentsAPI.JsonSchemaResponseFormat
        | AgentsAPI.JsonObjectResponseFormat
        | null;

      /**
       * The temperature of the model.
       */
      temperature?: number;
    }

    export namespace OpenRouterModelSettings {
      /**
       * The reasoning configuration for the model.
       */
      export interface Reasoning {
        /**
         * The reasoning effort to use when generating text reasoning models. Supported
         * values depend on the model and provider.
         */
        reasoning_effort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
      }
    }

    /**
     * ChatGPT OAuth model configuration (uses ChatGPT backend API).
     */
    export interface ChatGptoAuthModelSettings {
      /**
       * The maximum number of tokens the model can generate.
       */
      max_output_tokens?: number;

      /**
       * Whether to enable parallel tool calling.
       */
      parallel_tool_calls?: boolean;

      /**
       * The type of the provider.
       */
      provider_type?: 'chatgpt_oauth';

      /**
       * The reasoning configuration for the model.
       */
      reasoning?: ChatGptoAuthModelSettings.Reasoning;

      /**
       * The temperature of the model.
       */
      temperature?: number;

      /**
       * Soft control for how verbose model output should be, used for GPT-5 models.
       */
      verbosity?: 'low' | 'medium' | 'high' | null;
    }

    export namespace ChatGptoAuthModelSettings {
      /**
       * The reasoning configuration for the model.
       */
      export interface Reasoning {
        /**
         * The reasoning effort level for GPT-5.x and o-series models. 'max' is supported
         * only by GPT-5.6 models.
         */
        reasoning_effort?: 'none' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
      }
    }
  }
}

export interface MessageStreamParams {
  /**
   * Agent ID for agent-direct mode with 'default' conversation. Use with
   * conversation_id='default' in the URL path.
   */
  agent_id?: string | null;

  /**
   * Number of entries to read per batch.
   */
  batch_size?: number | null;

  /**
   * Whether to include periodic keepalive ping messages in the stream to prevent
   * connection timeouts.
   */
  include_pings?: boolean | null;

  /**
   * Offline threading ID to look up the run_id. Bypasses active run lookup if run_id
   * not provided.
   */
  otid?: string | null;

  /**
   * Seconds to wait between polls when no new data.
   */
  poll_interval?: number | null;

  /**
   * Run ID to stream directly, bypassing run lookup. Use for recovery from duplicate
   * requests.
   */
  run_id?: string | null;

  /**
   * Sequence id to use as a cursor for pagination. Response will start streaming
   * after this chunk sequence id
   */
  starting_after?: number;
}

export declare namespace Messages {
  export {
    type CompactionRequest as CompactionRequest,
    type CompactionResponse as CompactionResponse,
    type MessageStreamResponse as MessageStreamResponse,
    type MessageCreateParams as MessageCreateParams,
    type MessageListParams as MessageListParams,
    type MessageCompactParams as MessageCompactParams,
    type MessageStreamParams as MessageStreamParams,
  };
}

export { type MessagesArrayPage };
