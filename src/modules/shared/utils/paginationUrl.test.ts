import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { shouldWritePageToUrl } from './paginationUrl';

const base = {
  disableUrl: false,
  page: 1,
  isPublicApi: false,
  sessionStatus: 'authenticated',
};

describe('shouldWritePageToUrl', () => {
  it('writes the page for a signed-in visitor and while the session loads', () => {
    assert.equal(shouldWritePageToUrl(base), true);
    assert.equal(
      shouldWritePageToUrl({ ...base, sessionStatus: 'loading' }),
      true
    );
  });

  it('leaves the URL alone when a private list has no session', () => {
    assert.equal(
      shouldWritePageToUrl({ ...base, sessionStatus: 'unauthenticated' }),
      false
    );
  });

  it('still writes the page of a public list without a session', () => {
    assert.equal(
      shouldWritePageToUrl({
        ...base,
        isPublicApi: true,
        sessionStatus: 'unauthenticated',
      }),
      true
    );
  });

  it('never writes when the URL is disabled or there is no page', () => {
    assert.equal(shouldWritePageToUrl({ ...base, disableUrl: true }), false);
    assert.equal(shouldWritePageToUrl({ ...base, page: undefined }), false);
  });
});
