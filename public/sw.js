import FileSystemManager from "./assets/js/module/utils/FileSystemManager.js";
//Service Worker ejemplo de MDN
// The version of the cache.
const VERSION = "v7";

// The name of the cache
const STATIC_RESOURCES_CACHE = `siviso-${VERSION}`;

// The static resources that the app needs to function.
const APP_STATIC_RESOURCES = [
  "/",
  "/manifest.json",
  "/index.html",
  "/assets/css/bootstrap/bootstrap-icons.css",
  "/assets/css/bootstrap/bootstrap.min.css",
  "/assets/css/help-page/style.css",
  "/assets/css/landing-page/style.css",
  "/assets/css/report-form/style.css",
  "/assets/css/spa/style.css",
  "/assets/data/risk-types.data.json",
  "/assets/fonts/bootstrap-icons.woff",
  "/assets/fonts/bootstrap-icons.woff2",
  "/assets/icon/siviso.ico",
  "/assets/img/landing-page/higiene.webp",
  "/assets/img/landing-page/importancy.webp",
  "/assets/img/landing-page/industry2.webp",
  "/assets/img/landing-page/medida-medica.webp",
  "/assets/img/landing-page/medida-psicologica.webp",
  "/assets/img/landing-page/medida-tecnica.webp",
  "/assets/img/landing-page/risk_ergonomic.webp",
  "/assets/img/landing-page/risk_fire.webp",
  "/assets/img/landing-page/risk_light.webp",
  "/assets/img/landing-page/risk_local.webp",
  "/assets/img/landing-page/risk_mecanical.webp",
  "/assets/img/landing-page/risk_quimical.webp",
  "/assets/img/landing-page/risk_sound.webp",
  "/assets/img/landing-page/seguridad.webp",
  "/assets/img/risk-types/chemical-risk.webp",
  "/assets/img/risk-types/ergonomic-risk.webp",
  "/assets/img/risk-types/fire-risk.webp",
  "/assets/img/risk-types/light-risk.webp",
  "/assets/img/risk-types/locative-risk.webp",
  "/assets/img/risk-types/mechanical-risk.webp",
  "/assets/img/risk-types/noise-risk.webp",
  "/assets/img/siviso128-128.png",
  "/assets/img/siviso512-512.png",
  "/assets/js/bootstrap/bootstrap.bundle.min.js",
  "/assets/js/module/help-page/ActionHelpPage.js",
  "/assets/js/module/help-page/help-page.js",
  "/assets/js/module/landing-page/data/RisksData.js",
  "/assets/js/module/landing-page/data/TechsData.js",
  "/assets/js/module/landing-page/ActionLandingPage.js",
  "/assets/js/module/landing-page/landing-page.js",
  "/assets/js/module/report-form/ActionReport.js",
  "/assets/js/module/report-form/ActionRiskDescriptionModal.js",
  "/assets/js/module/report-form/archive-item.js",
  "/assets/js/module/report-form/report-form.js",
  "/assets/js/module/report-form/ReportValidator.js",
  "/assets/js/module/report-form/risk-type-item.js",
  "/assets/js/module/report-form/RiskDescriptionModal.js",
  "/assets/js/module/spa/main.js",
  "/assets/js/module/spa/mount-help-page.js",
  "/assets/js/module/spa/mount-landing-page.js",
  "/assets/js/module/spa/mount-report-form.js",
  "/assets/js/module/spa/SPARouter.js",
  "/assets/js/module/utils/ErrorToast.js",
  "/assets/js/module/utils/files-validators.js",
  "/assets/js/module/utils/FileSystemManager.js",
  "/assets/js/module/utils/Navbar.js",
  "/assets/js/module/utils/SuccessModal.js",
  "/assets/js/module/utils/text-validators.js",
  "/assets/js/module/utils/time-helper.js",
  "/assets/screenshots/desktop.png",
  "/assets/screenshots/mobile.png"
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
      
          if (name !== STATIC_RESOURCES_CACHE) {
      
            return caches.delete(name);
      
          }
          return undefined;
        }),
      );
    })(),
  );
});

self.addEventListener("fetch", (event) => {

  const url = new URL(event.request.url);
  const spaRoutes = ["/", "/home", "/report-form", "/help"];

  //Peticiones para SPA
  if (event.request.mode === "navigate" && spaRoutes.includes(url.pathname)) {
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

/**
 * Listener para mensaje del frontend al Service Worker
 * @param {MessageEvent} event Evento de mensaje
 */
self.addEventListener("message", (event) => {
  //Si el mensaje es para forzar sincronización de los reportes y evidencias pendientes de envío
  if (event.data && event.data.type === "FORCE_SYNC") {
    processFiles();
  }
});

/**
 * Listener para sincronización en background
 * @param {SyncEvent} event Evento de sincronización
 */
self.addEventListener("sync", event => {
  //Si el tag es sync-reports de sincronización de reportes, se procesan los archivos
  if (event.tag === "sync-reports") {
    console.log("Sync recibido, comenzando a subir en background.");
    event.waitUntil(processFiles());
  }
});

/**
 * Función que procesa los archivos pendientes de envío
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 4.0
 * @since 2026/03/14
 * @date 2026/03/25
 */
const processFiles = async () => {

  try {
    const directoryHandles = await FileSystemManager.readAllDirectories();
    
    for (const directoryHandle of directoryHandles) {
      //Si no es un directorio, no se procesa
      if (directoryHandle.kind !== "directory") {
        continue;
      };

      const directoryName = directoryHandle.name;
      if (directoryName === "members") continue;
      console.log(`Procesando información de reporte: ${directoryName}`);

      let metadata;

      //Intentar leer metadata.json donde está la información de las evidencias
      try {
        const metadataFile = await FileSystemManager.readFile(directoryName, "metadata.json");
        metadata = JSON.parse(await metadataFile.text());
      } catch (error) {
        console.error(`El archivo metadata.json del reporte ${directoryName} no existe.`);
        continue;
      }

      //Bandera para saber si ya se enviaron todas las evidencias
      let allEvidencesSent = true;

      //Recorrer cada una de las evidencias pendientes de envío
      for (const pendingEvidenceSubmission of metadata.pendingEvidenceSubmissions) {

        try {
          const evidenceArchive = await FileSystemManager.readFile(directoryName, pendingEvidenceSubmission.filename);

          const formData = new FormData();
          formData.append("reportUUID", metadata.reportUUID);
          formData.append("evidenceArchive", evidenceArchive);
          formData.append("userLocation", JSON.stringify(pendingEvidenceSubmission.userLocation));

          const response = await fetch(
            metadata.postEvidenceApiURL,
            {
              method: "POST",
              body: formData
            }
          );

          if (!response.ok) {
            throw new Error(`Error al enviar la evidencia: ${response.statusText}`);
          }

          const responseData = await response.json();

          if (!responseData.status) {
            throw new Error(`Error al enviar la evidencia: ${responseData.message}`);
          }

          //Eliminar archivo de evidencia del almacenamiento OPFS
          await FileSystemManager.deleteFile(directoryName, pendingEvidenceSubmission.filename);

          //Eliminar evidencia de la lista de evidencias pendientes
          metadata.pendingEvidenceSubmissions = metadata.pendingEvidenceSubmissions.filter(
            (evidence) => evidence.filename !== pendingEvidenceSubmission.filename
          );

          //Actualizar metadata.json con la lista de evidencias pendientes
          await FileSystemManager.saveFile(directoryName, "metadata.json", JSON.stringify(metadata));

        } catch (error) {
            
            allEvidencesSent = false;
            throw error;
        }
      }

      //Si no se subieron todas las evidencias, se pasa al siguiente directorio (otro reporte)
      if (!allEvidencesSent) {
        continue;
      }

      //Si todas las evidencias se subieron, enviar el reporte
      let reportInformation;

      try {
        const reportInformationFile = await FileSystemManager.readFile(directoryName, "report.json");
        reportInformation = JSON.parse(await reportInformationFile.text());
        
      } catch (error) {
        console.error(`El archivo report.json del reporte ${directoryName} no existe.`);
        await FileSystemManager.deleteDirectory(directoryName);
        continue;
      }

      try {

        const reportPostApiURL = reportInformation.apiURL;
        delete reportInformation.apiURL;
        
        const response = await fetch(
            reportPostApiURL,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(reportInformation)
            }
        );

        if (!response.ok) {
            
            throw new Error(`Error al enviar el reporte: ${response.statusText}`);
        }

        const responseData = await response.json();

        if (!responseData.status) {

            throw new Error(`Error al enviar el reporte: ${responseData.message}`);
        }

        //Eliminar directorio del reporte
        await FileSystemManager.deleteDirectory(directoryName);

      } catch (error) {

        throw error;
      }
    }
  } catch (error) {
    //Lanzar error para que el navegador sepa que el Sync falló y deba reintentar
    console.error(error);
    throw error;
  }
};