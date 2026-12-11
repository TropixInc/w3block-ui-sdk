import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  fetchWithdrawList,
  UserWithdrawsResponse,
} from './useGetUserWithdraws';

const page = { items: [], meta: {} } as unknown as UserWithdrawsResponse;

/** An axios stand-in that records the params of each call. */
const fakeAxios = (
  answer: (params: Record<string, unknown>) => void = () => undefined
) => {
  const calls: Record<string, unknown>[] = [];
  return {
    calls,
    get: async (_url: string, config: { params: Record<string, unknown> }) => {
      calls.push(config.params);
      answer(config.params);
      return { data: page };
    },
  };
};

describe('fetchWithdrawList', () => {
  it('does not send a status the API does not know', async () => {
    const axios = fakeAxios();
    const result = await fetchWithdrawList(axios, '/withdraws', { page: 1 }, [
      'escrowing_resources',
      'transferring_funds',
    ]);
    assert.deepEqual(axios.calls, [
      { page: 1, status: ['escrowing_resources'] },
    ]);
    assert.equal(result.filteredByServer, true);
  });

  it('asks for the unfiltered page when no status is left to send', async () => {
    const axios = fakeAxios();
    const result = await fetchWithdrawList(axios, '/withdraws', { page: 1 }, [
      'transferring_funds',
    ]);
    assert.deepEqual(axios.calls, [{ page: 1 }]);
    assert.equal(result.filteredByServer, false);
  });

  it('retries without the filter when the API answers 400 to it', async () => {
    const axios = fakeAxios((params) => {
      if (params.status) throw { response: { status: 400 } };
    });
    const result = await fetchWithdrawList(axios, '/withdraws', { page: 1 }, [
      'concluded',
    ]);
    assert.deepEqual(axios.calls, [
      { page: 1, status: ['concluded'] },
      { page: 1 },
    ]);
    assert.equal(result.filteredByServer, false);
  });
});
