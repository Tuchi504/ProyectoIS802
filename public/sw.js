//Service Worker ejemplo de MDN
// The version of the cache.
const VERSION = "v1";

// The name of the cache
const CACHE_NAME = `siviso-${VERSION}`;
const CACHE_UPLOAD_QUEUE = `siviso-upload-queue-${VERSION}`;

// The static resources that the app needs to function.
const APP_STATIC_RESOURCES = [
  "/",
  "/index.html",
  "/assets/css/bootstrap/bootstrap-icons.css",
  "/assets/css/bootstrap/bootstrap.min.css",
  "/assets/css/report-form/report-form.css",
  "/assets/fonts/bootstrap-icons.woff",
  "/assets/fonts/bootstrap-icons.woff2",
  "/assets/icon/siviso.ico",
  "/assets/img/siviso512-512.png",
  "/assets/js/bootstrap/bootstrap.bundle.min.js",
  "/assets/js/module/report-form/main-report.js",
  "/assets/js/module/report-form/ActionReport.js",
  "/assets/js/module/report-form/archive-item.js",
  "/assets/js/module/report-form/report-form.js",
  "/assets/js/module/report-form/ReportValidator.js",
  "/assets/js/module/report-form/risk-type-item.js",
  "/assets/js/module/utils/ErrorToast.js"
];


// On install, cache the static resources
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      cache.addAll(APP_STATIC_RESOURCES);
    })(),
  );
});

// delete old caches on activate
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names.map((name) => {
          if (name !== CACHE_NAME && name !== CACHE_UPLOAD_QUEUE) {
            return caches.delete(name);
          }
          return undefined;
        }),
      );
      await clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }
        return networkResponse;
      });
    })
  );
});

self.addEventListener("message", (event) => {
  
  if (event.data.type === "SAVE_ARCHIVE") {
    saveArchive(event.data.payload);
  }
});

const saveArchive = async (archive) => {

  const cache = await caches.open(CACHE_UPLOAD_QUEUE);
  
  const key = `${archive.uuid}-${archive.fileName}-${Date.now()}`;
  
  const archiveResponse = new Response(
    archive.blob,
    {
      headers: {
        "Content-Type": archive.fileType
      }
    }
  );

  await cache.put(`/archive/${key}`, archiveResponse);
  
  const metadata = {
    uuid: archive.uuid,
    fileName: archive.fileName,
    fileType: archive.fileType,
    fileLastModified: archive.fileLastModified,
    key: key,
    uploadAttempts: 0
  }

  const metadataResponse = new Response(JSON.stringify(metadata));
  await cache.put(`/metadata/${key}`, metadataResponse);

  await self.registration.sync.register("sync-upload");
};

self.addEventListener("sync", event => {
  if (event.tag === "sync-upload") {
    event.waitUntil(uploadArchives());
  }
});

const uploadArchives = async () => {
  const cache = await caches.open(CACHE_UPLOAD_QUEUE);
  const keys = await cache.keys();

  const metadatas = keys.filter(request => request.url.startsWith("/metadata/"));

  for (const metadataRequest of metadatas) {
    
    try {
      
      const metadataResponse = await cache.match(metadataRequest);
      const metadata = await metadataResponse.json();

      if (metadata.uploadAttempts >= 5) {

        await cache.delete(metadataRequest);
        continue;
      }
      
      metadata.uploadAttempts++;

      const archiveRequest = metadataRequest.url.replace("/metadata/", "/archive/");
      const archiveResponse = await cache.match(archiveRequest);

      if (!archiveResponse) {
        
        await cache.delete(metadataRequest);
        continue;
      }

      const evidenceArchive = new File(
        [await archiveResponse.blob()],
        metadata.fileName,
        {
          type: metadata.fileType,
          lastModified: metadata.fileLastModified
        }
      );
      const formData = new FormData();
      formData.append("reportUUID", metadata.uuid);
      formData.append("evidenceArchive", evidenceArchive);

      const response = await fetch(
        "/api/report-evidences/post",
        {
          method: "POST",
          body: formData
        }
      );

      if (response.ok) {

        await cache.delete(metadataRequest);
        await cache.delete(archiveRequest);

        const clients = await self.clients.matchAll();

        clients.forEach(client => {
          client.postMessage(
            {
              type: "SYNC_UPLOAD_SUCCESS",
              fileName: metadata.fileName,
              uuid: metadata.uuid
            }
          );
        });

      } else {

        const updateRequest = new Response(JSON.stringify(metadata));
        await cache.put(metadataRequest, updateRequest);
      }

    } catch (error) {

      console.error("Error al subir el archivo", error);
    }
  }
  
  const pendingsLoads = (await cache.keys()).filter(request => request.url.startsWith("/metadata/"));

  if (pendingsLoads.length > 0) {

    await self.registration.sync.register("sync-upload");
  }
}