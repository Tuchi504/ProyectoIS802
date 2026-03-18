import FileSystemManager from "./assets/js/module/report-form/FileSystemManager.js";
//Service Worker ejemplo de MDN
// The version of the cache.
const VERSION = "v5";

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
  "/assets/img/siviso128-128.png",
  "/assets/img/siviso512-512.png",
  "/assets/js/bootstrap/bootstrap.bundle.min.js",
  "/assets/js/module/help-page/ActionHelpPage.js",
  "/assets/js/module/help-page/help-page.js",
  "/assets/js/module/landing-page/ActionLandingPage.js",
  "/assets/js/module/landing-page/landing-page.js",
  "/assets/js/module/report-form/ActionReport.js",
  "/assets/js/module/report-form/ActionRiskDescriptionModal.js",
  "/assets/js/module/report-form/archive-item.js",
  "/assets/js/module/report-form/FileSystemManager.js",
  "/assets/js/module/report-form/report-form.js",
  "/assets/js/module/report-form/ReportValidator.js",
  "/assets/js/module/report-form/risk-type-item.js",
  "/assets/js/module/report-form/riskDescriptionModal.js",
  "/assets/js/module/spa/main.js",
  "/assets/js/module/spa/mount-help-page.js",
  "/assets/js/module/spa/mount-landing-page.js",
  "/assets/js/module/spa/mount-report-form.js",
  "/assets/js/module/spa/Navbar.js",
  "/assets/js/module/spa/SPARouter.js",
  "/assets/js/module/utils/ErrorToast.js",
  "/assets/js/module/utils/SuccessModal.js",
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
 * @version 2.0
 * @since 2026/03/14
 * @date 2026/03/15
 */
const processFiles = async () => {

  try {
    const directories = await FileSystemManager.readAllDirectories();
    
    for (const directoryHandle of directories) {
      //Si no es un directorio, no se procesa
      if (directoryHandle.kind !== "directory") {
        continue;
      };

      const directoryName = directoryHandle.name;
      console.log(`Procesando información de reporte: ${directoryName}`);
      
      let metadata;
      let reportData;
      
      //Intentar leer la información del reporte
      try {
        const reportFile = await FileSystemManager.readFile(directoryName, "report.json");
        reportData = JSON.parse(await reportFile.text());
      } catch (e) {
        console.error(`No se encontró información del reporte: ${directoryName}`, e);
      }

      //Intentar leer metadata.json donde está la información de las evidencias
      try {
        const metadataFile = await FileSystemManager.readFile(directoryName, "metadata.json");
        metadata = JSON.parse(await metadataFile.text());
      } catch (e) {
        metadata = { files: [], postEvidenceApiURL: null };
      }

      //Bandera para saber si todos los archivos se subieron correctamente
      let allFilesUploaded = true;

      //Subir las evidencias primero si es que hay
      if (metadata.files && metadata.files.length > 0 && metadata.postEvidenceApiURL) {

        for (const fileName of metadata.files) {
          try {
            //Leer el archivo y preparar el cuerpo de la petición
            const file = await FileSystemManager.readFile(directoryName, fileName);
            const formData = new FormData();
            formData.append("reportUUID", metadata.reportUUID);
            formData.append("evidenceArchive", file);

            const response = await fetch(
              metadata.postEvidenceApiURL,
              {
                method: "POST",
                body: formData
              }
            );

            //Si la respuesta no es exitosa, se lanza un error
            if (!response.ok) {

              throw new Error(`Error al subir archivo ${fileName}: ${response.statusText}`);
            }

            const data = await response.json();

            if (data.status === false) {

              throw new Error(`Error al subir archivo ${fileName}: ${data.message}`);

            } else {
              //Si se subió correctamente, se elimina el archivo y se actualiza metadata para que no se vuelva a subir la misma evidencia
              await FileSystemManager.deleteFile(directoryName, fileName);
              metadata.files = metadata.files.filter(file => file !== fileName);
              await FileSystemManager.saveFile(directoryName, "metadata.json", JSON.stringify(metadata));

              //Notificar al usuario si la app sigue abierta
              const clientsMatch = await self.clients.matchAll();
              clientsMatch.forEach(client => client.postMessage(
                {
                  type: "SYNC_EVIDENCE_UPLOAD_SUCCESS",
                  uuid: metadata.reportUUID,
                  evidenceId: data.evidenceId
                }
              ));
            }

          } catch (error) {

            console.error(error);
            allFilesUploaded = false;
            break;
          }
        }
      }

      //Si no se subieron todos los archivos, se pasa al siguiente directorio
      if (!allFilesUploaded) {
        console.error(`Reporte ${directoryName} pausado por fallo en evidencias. Se reintentará más tarde.`);
        continue; //Pasar al siguiente directorio
      }

      //Si todas las evidencias se subieron, enviar el reporte
      const reportPostApiURL = reportData.apiURL;
      delete reportData.apiURL;
      const response = await fetch(
        reportPostApiURL,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(reportData)
        }
      );

      if (response.ok) {

        const data = await response.json();
        
        if (data.status === true) {
          //Si se subió correctamente, se elimina el directorio junto con todos los archivos que contiene
          console.log(`Reporte ${directoryName} finalizado con éxito. Borrando de OPFS`);
          await FileSystemManager.deleteDirectory(directoryName);

        } else {
          throw new Error(`Backend rechazó el reporte ${directoryName}: ${data.message}`);
        }
      } else {
        throw new Error(`Fallo HTTP al mandar reporte ${directoryName}: status ${response.status}`);
      }
    }
  } catch (error) {
    //Lanzar error para que el navegador sepa que el Sync falló y debe reintentar
    throw error;
  }
};