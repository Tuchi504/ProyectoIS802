//Service Worker ejemplo de MDN
// The version of the cache.
const VERSION = "v5";

// The name of the cache
const STATIC_RESOURCES_CACHE = `siviso-${VERSION}`;
const EVIDENCES_UPLOAD_CACHE = `siviso-evidences-upload-${VERSION}`;
const REPORTS_UPLOAD_CACHE = `siviso-reports-upload-${VERSION}`;

// The static resources that the app needs to function.
const APP_STATIC_RESOURCES = [
  "/",
  "/manifest.json",
  "/index.html",
  "/assets/css/bootstrap/bootstrap-icons.css",
  "/assets/css/bootstrap/bootstrap.min.css",
  "/assets/css/report-form/style.css",
  "/assets/css/help-page/style.css",
  "/assets/css/landing-page/style.css",
  "/assets/css/spa/style.css",
  "/assets/data/risk-types.data.json",
  "/assets/fonts/bootstrap-icons.woff",
  "/assets/fonts/bootstrap-icons.woff2",
  "/assets/icon/siviso.ico",
  "/assets/img/siviso128-128.png",
  "/assets/img/siviso512-512.png",
  "/assets/img/landing-page/industry2.webp",
  "/assets/img/landing-page/risk_ergonomic.webp",
  "/assets/img/landing-page/risk_fire.webp",
  "/assets/img/landing-page/risk_light.webp",
  "/assets/img/landing-page/risk_local.webp",
  "/assets/img/landing-page/risk_mecanical.webp",
  "/assets/img/landing-page/risk_quimical.webp",
  "/assets/img/landing-page/risk_sound.webp",
  "/assets/img/risk-types/chemical-risk.jpeg",
  "/assets/img/risk-types/ergonomic-risk.jpeg",
  "/assets/img/risk-types/fire-risk.jpeg",
  "/assets/img/risk-types/light-risk.jpeg",
  "/assets/img/risk-types/local-risk.jpeg",
  "/assets/img/risk-types/mechanical-risk.jpeg",
  "/assets/img/risk-types/noise-risk.jpeg",
  "/assets/screenshots/desktop.png",
  "/assets/screenshots/mobile.png",
  "/assets/js/bootstrap/bootstrap.bundle.min.js",
  "/assets/js/module/spa/main.js",
  "/assets/js/module/spa/SPARouter.js",
  "/assets/js/module/spa/Navbar.js",
  "/assets/js/module/spa/mount-report-form.js",
  "/assets/js/module/spa/mount-landing-page.js",
  "/assets/js/module/spa/mount-help-page.js",
  "/assets/js/module/report-form/ActionReport.js",
  "/assets/js/module/report-form/ActionRiskDescriptionModal.js",
  "/assets/js/module/report-form/archive-item.js",
  "/assets/js/module/report-form/report-form.js",
  "/assets/js/module/report-form/ReportValidator.js",
  "/assets/js/module/report-form/risk-type-item.js",
  "/assets/js/module/report-form/riskDescriptionModal.js",
  "/assets/js/module/landing-page/landing-page.js",
  "/assets/js/module/landing-page/ActionLandingPage.js",
  "/assets/js/module/help-page/ActionHelpPage.js",
  "/assets/js/module/help-page/help-page.js",
  "/assets/js/module/utils/ErrorToast.js",
  "/assets/js/module/utils/SuccessModal.js"
];

// On install, cache the static resources
self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(STATIC_RESOURCES_CACHE);
      cache.addAll(APP_STATIC_RESOURCES);
    })(),
  );
});

// delete old caches on activate
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {

      await clients.claim();
      
      const names = await caches.keys();
      
      await Promise.all(
      
        names.map((name) => {
      
          if (name !== STATIC_RESOURCES_CACHE && name !== EVIDENCES_UPLOAD_CACHE && name !== REPORTS_UPLOAD_CACHE) {
      
            return caches.delete(name);
      
          }
          return undefined;
        }),
      );
    })(),
  );
});

self.addEventListener("fetch", (event) => {

  //Peticiones para SPA
  if (event.request.mode === "navigate") {
    event.respondWith(
      caches.match("/index.html").then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request);
      })
    );
    return;
  }

  // Peticiones de recursos estáticos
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
  if (event.data.type === "SAVE_REPORT") {
    saveReport(event.data.payload);
  }
});

const saveArchive = async (archive) => {

  const cache = await caches.open(EVIDENCES_UPLOAD_CACHE);
  
  const key = `${archive.uuid}-${archive.name}-${Date.now()}`;
  
  const archiveResponse = new Response(
    archive.data,
    {
      headers: {
        "Content-Type": archive.type
      }
    }
  );

  await cache.put(`/archive/${key}`, archiveResponse);
  
  const metadata = {
    uuid: archive.uuid,
    name: archive.name,
    type: archive.type,
    lastModified: archive.lastModified,
    key: key
  }

  const metadataResponse = new Response(JSON.stringify(metadata));
  await cache.put(`/metadata/${key}`, metadataResponse);

  await self.registration.sync.register("sync-archives");
};

const saveReport = async (report) => {
  
  const cache = await caches.open(REPORTS_UPLOAD_CACHE);

  const key = `${report.uuid}-${Date.now()}`;

  const reportResponse = new Response(
    JSON.stringify(report),
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );

  await cache.put(`/report/${key}`, reportResponse);

  await self.registration.sync.register("sync-reports");
};

self.addEventListener("sync", event => {

  if (event.tag === "sync-archives") {
    
    event.waitUntil(uploadCachedEvidences());
  
  } else if (event.tag === "sync-reports") {
    
    event.waitUntil(uploadCachedReports());
  }
});

const uploadCachedEvidences = async () => {

  const cache = await caches.open(EVIDENCES_UPLOAD_CACHE);
  const keys = await cache.keys();
  
  const metadatas = keys.filter(request => request.url.includes("/metadata/"));
  
  for (const metadataRequest of metadatas) {
      
    const metadataResponse = await cache.match(metadataRequest);
    const metadata = await metadataResponse.json();
    
    const archiveRequest = metadataRequest.url.replace("/metadata/", "/archive/");
    const archiveResponse = await cache.match(archiveRequest);
    
    if (!archiveResponse) {
      
      await cache.delete(metadataRequest);
      continue;
    }

    const archiveBlob = await archiveResponse.blob();
    const archive = new File([archiveBlob], metadata.name, {type: metadata.type, lastModified: metadata.lastModified});
    const formData = new FormData();
    formData.append("reportUUID", metadata.uuid);
    formData.append("evidenceArchive", archive);

    const response = await fetch(

      "/api/report-evidences/post/",
      {
        method: "POST",
        body: formData
      }
    );

    if (response.ok) {

      const data = await response.json();

      const status = data.status;

      if (status===true) {
        
        await cache.delete(metadataRequest);
        await cache.delete(archiveRequest);

        const clients = await self.clients.matchAll();

        clients.forEach(client => {

          client.postMessage(
            {
              type: "SYNC_EVIDENCES_UPLOAD_SUCCESS",
              name: metadata.name,
              uuid: metadata.uuid
            }
          );
        });
      
      } else {

        console.error(data.message);
      }

    } else {

      throw new Error("No se pudo enviar la evidencia, se intentará más tarde.");
    }
  }
  
  const pendingsLoads = (await cache.keys()).filter(request => request.url.includes("/metadata/"));

  if (pendingsLoads.length > 0) {

    await self.registration.sync.register("sync-archives");
  }
}

const uploadCachedReports = async () => {

  const cache = await caches.open(REPORTS_UPLOAD_CACHE);
  const reportRequests = await cache.keys();

  for (const reportRequest of reportRequests) {

    const reportResponse = await cache.match(reportRequest);

    const requestBody = await reportResponse.json();

    const response = await fetch(
      "/api/reports/post/",
      {
        method: "POST",
        body: JSON.stringify(requestBody)
      }
    );

    if (response.ok) {

      const data = await response.json();

      const status = data.status;

      if (status===true) {
        await cache.delete(reportRequest);

        const clients = await self.clients.matchAll();

        clients.forEach(client => {

          client.postMessage(
            {
              type: "SYNC_REPORTS_UPLOAD_SUCCESS",
              uuid: requestBody.uuid
            }
          );
        });

      } else {

        console.error(data.message);
      } 
    } else {
      
      throw new Error("No se pudo enviar el reporte! Se intentará más tarde.");
    }
  }

  const pendingsLoads = await cache.keys();

  if (pendingsLoads.length > 0) {

    await self.registration.sync.register("sync-reports");
  }
}