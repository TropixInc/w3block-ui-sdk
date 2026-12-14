interface PageUrlSync {
  disableUrl: boolean;
  page: number | undefined;
  isPublicApi: boolean;
  sessionStatus: string;
}

/**
 * Whether a paginated list may write its `?page=` to the URL.
 *
 * A private list rendered for a signed-out visitor sits on a page that is
 * being left for sign-in. Writing to the URL at that moment is a navigation of
 * its own: it replaces the one to sign-in and the visitor stays on the private
 * page, with nothing loaded.
 */
export const shouldWritePageToUrl = ({
  disableUrl,
  page,
  isPublicApi,
  sessionStatus,
}: PageUrlSync) => {
  if (disableUrl || page === undefined) return false;
  return isPublicApi || sessionStatus !== 'unauthenticated';
};
