# youtube-search setup

A small search service for the timer's songs. The browser sends the search words, the function asks YouTube Data API v3 for matching videos and returns a short list (id, title, channel, thumbnail). The YouTube key never reaches the browser or the repository.

## 1. Create the YouTube key (in your own Google account)

1. Open the Google Cloud console and create a project (for example `nexus-songs`).
2. Enable the API named "YouTube Data API v3" for that project.
3. Create an API key (Credentials, then Create credentials, then API key).
4. Optional but recommended: restrict the key to the YouTube Data API v3 only.

Never paste the key into the repository, a file, a chat or a message.

## 2. Put the key in Supabase

In the Supabase dashboard for the NEXUS project, open Edge Functions, then Secrets, and add a secret named exactly `YOUTUBE_API_KEY` with the key as its value. Or run `supabase secrets set YOUTUBE_API_KEY=...` from your own terminal.

## 3. Deploy

`supabase functions deploy youtube-search --no-verify-jwt`

The flag is needed because the browser calls the function with the public project key, not with a signed-in user's token. The endpoint is therefore public, so keep the YouTube key restricted to the YouTube Data API v3 in Google Cloud and watch its quota.

## Notes

- Until the secret is set, the function answers with a "not configured" error and the site shows a short note. Pasting a YouTube video or playlist link still works without the key.
- Each search uses YouTube quota (about 100 units per search; the free daily quota is 10,000 units). Results are capped at 10 per search and queries at 100 characters.
- The function only accepts requests from https://boody-3ta.github.io.
- Tests: `node --experimental-strip-types --test supabase/functions/youtube-search/test/youtube-search.test.mjs`
