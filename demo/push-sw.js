/**
 * Shows the app's push notifications unless realtime brought that very
 * notification to a visible page of it, which shows it itself, and opens the notification inbox
 * at the one clicked. FCM delivers the server's message as the push data:
 * `{ notification: { title, body }, data: { notification_id, ... } }`.
 * A chat push carries `data: { type: 'chat.message', room_id, event_id, user_id,
 * sealed, iv, preview }` and opens the chat. See docs/NOTIFICATIONS.md#push.
 */

globalThis.addEventListener('install', () => {
  globalThis.skipWaiting();
});

globalThis.addEventListener('activate', (event) => {
  event.waitUntil(globalThis.clients.claim());
});

globalThis.addEventListener('push', (event) => {
  const message = event.data?.json();
  if (!message?.notification) {
    return;
  }

  if (message.data?.type === 'chat.message') {
    event.waitUntil(showChatPush(message.notification, message.data));
    return;
  }

  event.waitUntil(
    (async () => {
      const pages = await globalThis.clients.matchAll({
        includeUncontrolled: true,
        type: 'window',
      });
      const notificationId = message.data?.notification_id;
      const visible = notificationId
        ? pages.filter((page) => page.visibilityState === 'visible')
        : [];
      const answers = await Promise.all(
        visible.map((page) => showsItself(page, notificationId)),
      );
      if (answers.includes(true)) {
        return;
      }

      await globalThis.registration.showNotification(message.notification.title, {
        body: message.notification.body,
        data: { notificationId },
        icon: new URL('obee-emblem.webp', globalThis.registration.scope).href,
        tag: notificationId,
      });
    })(),
  );
});

/**
 * Whether realtime brought [page] the notification [notificationId], which the
 * page then shows itself; the page waits a moment for it while its realtime is
 * connected. A page that does not answer in time, being busy or older than
 * this worker, does not, so the push still shows.
 */
function showsItself(page, notificationId) {
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timeout = setTimeout(() => resolve(false), 2500);
    channel.port1.addEventListener('message', (event) => {
      clearTimeout(timeout);
      resolve(event.data?.shown === true);
    });
    channel.port1.start();
    page.postMessage({ notificationId, type: 'push-shown-here' }, [
      channel.port2,
    ]);
  });
}

/** The path of the chat page, where a chat push says nothing new. */
const CHAT_PATH = new URL('chat', globalThis.registration.scope).pathname;

/**
 * A chat push says who wrote in which conversation, sealed from FCM with the
 * user's key that the app keeps in this browser; without it, only that a
 * message came. Messages are end-to-end encrypted, so only a page of the app
 * with the chat running can tell what one says: asked when the browser shows
 * messages (`preview` is '1'), a page that read it gives the body. One
 * notification per conversation, which sounds again, unless the user is on a
 * chat page of the app, which shows the message itself.
 */
async function showChatPush(notification, data) {
  const pages = await globalThis.clients.matchAll({
    includeUncontrolled: true,
    type: 'window',
  });
  if (
    pages.some(
      (page) => page.focused && new URL(page.url).pathname === CHAT_PATH,
    )
  ) {
    return;
  }

  const opened = await openSealed(data);
  const preview =
    data.preview === '1' && data.event_id
      ? await askChatPreview(pages, data.room_id, data.event_id)
      : null;

  await globalThis.registration.showNotification(
    opened?.title ?? notification.title,
    {
      body: preview ?? opened?.body ?? notification.body,
      data: { chat: true },
      icon: new URL('obee-emblem.webp', globalThis.registration.scope).href,
      renotify: true,
      tag: `chat-${data.room_id}`,
    },
  );
}

/** The database of the user's keys for sealed chat pushes, which `src/realtime/push.ts` writes. */
const CHAT_PUSH_KEYS_DATABASE = 'obee-chat-push';
const CHAT_PUSH_KEYS_STORE = 'keys';

function readChatPushKey(userId) {
  return new Promise((resolve) => {
    const request = indexedDB.open(CHAT_PUSH_KEYS_DATABASE, 1);
    request.addEventListener('upgradeneeded', () => {
      request.result.createObjectStore(CHAT_PUSH_KEYS_STORE);
    });
    request.addEventListener('error', () => resolve(undefined));
    request.addEventListener('success', () => {
      const database = request.result;
      const read = database
        .transaction(CHAT_PUSH_KEYS_STORE)
        .objectStore(CHAT_PUSH_KEYS_STORE)
        .get(userId);
      read.addEventListener('success', () => {
        database.close();
        resolve(read.result);
      });
      read.addEventListener('error', () => {
        database.close();
        resolve(undefined);
      });
    });
  });
}

function bytesOf(base64) {
  return Uint8Array.from(atob(base64), (char) => char.codePointAt(0));
}

/**
 * `{ title, body }` of a chat push sealed with AES-GCM, its tag at the end
 * of `sealed`; null without the key or when it does not open.
 */
async function openSealed(data) {
  if (!data.sealed || !data.iv || !data.user_id) {
    return null;
  }

  try {
    const key = await readChatPushKey(data.user_id);
    if (!key) {
      return null;
    }
    const plaintext = await crypto.subtle.decrypt(
      { iv: bytesOf(data.iv), name: 'AES-GCM' },
      key,
      bytesOf(data.sealed),
    );
    const sealed = JSON.parse(new TextDecoder().decode(plaintext));
    return typeof sealed?.title === 'string' && typeof sealed?.body === 'string'
      ? sealed
      : null;
  } catch {
    return null;
  }
}

/**
 * What the message says, from the first page of the app that read it; null
 * when none did within a few seconds. A page without the chat running, or
 * older than this worker, does not answer.
 */
function askChatPreview(pages, roomId, eventId) {
  if (pages.length === 0) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    let waiting = pages.length;
    const timeout = setTimeout(() => resolve(null), 3000);
    for (const page of pages) {
      const channel = new MessageChannel();
      channel.port1.addEventListener('message', (event) => {
        const body = event.data?.body;
        if (typeof body === 'string' && body !== '') {
          clearTimeout(timeout);
          resolve(body);
          return;
        }
        waiting -= 1;
        if (waiting === 0) {
          clearTimeout(timeout);
          resolve(null);
        }
      });
      channel.port1.start();
      page.postMessage({ eventId, roomId, type: 'chat-push-preview' }, [
        channel.port2,
      ]);
    }
  });
}

/** Opens the chat: a page of the app showing it, another page told to go there, or a new one. */
async function openChat() {
  const pages = await globalThis.clients.matchAll({
    includeUncontrolled: true,
    type: 'window',
  });
  const chatPage = pages.find(
    (page) => new URL(page.url).pathname === CHAT_PATH,
  );
  if (chatPage) {
    await chatPage.focus();
    return;
  }

  const page = pages[0];
  if (page) {
    await page.focus();
    page.postMessage({ type: 'chat-push-click' });
    return;
  }

  await globalThis.clients.openWindow(
    new URL('chat', globalThis.registration.scope).href,
  );
}

globalThis.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (event.notification.data?.chat === true) {
    event.waitUntil(openChat());
    return;
  }

  const notificationId = event.notification.data?.notificationId;

  event.waitUntil(
    (async () => {
      const pages = await globalThis.clients.matchAll({
        includeUncontrolled: true,
        type: 'window',
      });
      const page = pages[0];
      if (page) {
        await page.focus();
        if (notificationId) {
          page.postMessage({ notificationId, type: 'push-notification-click' });
        }
        return;
      }

      const url = new URL('notifications', globalThis.registration.scope);
      if (notificationId) {
        url.searchParams.set('open', notificationId);
      }
      await globalThis.clients.openWindow(url.href);
    })(),
  );
});
