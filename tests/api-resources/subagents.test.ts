// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Letta from '@letta-ai/letta-client';

const client = new Letta({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource subagents', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.subagents.create({
      description: 'x',
      harness: 'x',
      parent_conversation_id: 'x',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.subagents.create({
      description: 'x',
      harness: 'x',
      parent_conversation_id: 'x',
      agent_id: 'x',
      archived: true,
      computer: 'x',
      conversation_id: 'x',
      fork_context: true,
      launch_tool: 'agent',
      mcp_config: { foo: 'bar' },
      model_config: { foo: 'bar' },
      parent_agent_id: 'x',
      prompt: 'prompt',
      repositories: ['string'],
      sandbox_size: 'x',
      status: 'starting',
      subagent_type: 'x',
      worker_session_id: 'x',
    });
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.subagents.update('x');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.subagents.update(
        'x',
        {
          agent_id: 'x',
          archived: true,
          conversation_id: 'x',
          error_code: 'error_code',
          error_message: 'error_message',
          expected_run_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          report: 'report',
          run_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          run_start: true,
          status: 'starting',
          worker_session_id: 'x',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Letta.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.subagents.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.subagents.list(
        {
          after: 'x',
          archived: 'true',
          limit: 1,
          parent_agent_id: 'x',
          parent_conversation_id: 'x',
          status: 'starting',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Letta.NotFoundError);
  });
});
