# AFRI TITAN Hub team sync deployment

The Apps Script has not been deployed. Use the company Google account below.

1. Sign in to Google as the Google account owned by your organisation.
2. Create a new private Google Sheet named "AFRI TITAN Hub Sync". Do not share this Sheet publicly.
3. In the Sheet, open Extensions, then Apps Script.
4. Delete any sample code in Code.gs. Copy the entire contents of team-sync.gs.txt from the hub repository (or /workspace/afri-titan/hub-build/sync/Code.gs) into Code.gs and save.
5. Select setupHubSync in the function menu and click Run. Review and allow the requested Google permissions.
6. Open the execution log and copy the one-time pairing code. It expires after one hour. If it expires before pairing, run setupHubSync again to generate another code.
7. Click Deploy, then New deployment. Choose Web app. Set Execute as to Me and Who has access to Anyone. This allows the hub to send encrypted requests; the script rejects requests that are not authorised. Copy the Web app URL ending in /exec.
8. First unlock the hub using your usual sign in, then open Team, then Automatic team sync.
9. Enter the Web app URL, the one-time pairing code and your personal password. Click Connect and sync and confirm that it says Synced.
10. Check the Google Sheet. Its sync tabs should contain only record identifiers and encrypted content. The pairing code is removed after successful pairing.
11. Make the connection available to the rest of the team using one of these options:
    - Send each teammate the private link from Team, Automatic team sync, Copy connection link for another device.
    - Save the Web app address in the private build configuration at /workspace/afri-titan/hub-build/sync-config.json as {"url":"YOUR_WEB_APP_URL"}, rebuild, run the privacy scan and publish. Teammates can then enter the invite code and use their existing personal password.
    - To let every new device offer personal password sign in without an invite or connection link, add sync-endpoint.json to the hub repository containing {"url":"YOUR_WEB_APP_URL"}. This file should contain only the Web app address. Anyone who knows that address still needs valid authentication to read or write data.
12. Each existing teammate should unlock the hub once with their personal password after sync is enabled. This uploads their existing updates and enables their personal password on other devices. If a teammate stays signed in, they can use Team, Automatic team sync, Enable my password on other devices.

Export and Import in the Team tab remain available as a fallback.

If you edit the Apps Script later, use Deploy, Manage deployments, Edit, New version, so the existing Web app URL stays the same. Do not manually edit the encrypted rows.

Never put the hub invite code, a personal password or the hub encryption key in the Sheet, Apps Script or repository. The server receives an authentication token derived from the hub key and stores only a hash of it. That token cannot decrypt the saved data.

Security note: this is a shared team hub. Every unlocked team member shares the hub encryption key. Links and dashboard restrictions in the browser do not create separate encryption permissions for individual team members.
