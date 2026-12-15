/**
 * Cloud Workbench Host — 0.2.2-rc.5 compatible no-op.
 *
 * DSH 0.2.2-rc.5's Host connection.rpc.handle is unusable here: the connection
 * service's own context has no `webServer` inject, so registering a channel
 * fails with "cannot get property webServer without inject". This package
 * therefore keeps the Host side a no-op. It does not call connection.rpc,
 * does not open a storage domain, and creates no sessions, workspaces, projects
 * or maintenance logs.
 *
 * The cloud maintenance binding is explicit client-local configuration in
 * client.js (currentZone=cloud, cloud maintainer session id, mac/windows null);
 * the 3rd and 4th zones use the official Client Session API directly.
 */

export const inject = []

export function apply() {}
