# Presupuesto compartido con SAHARA

Máximo mensual de US$5 en conjunto, incluidos impuestos y servicios externos. Si Workers Paid consume el total, cada otro concepto debe quedar dentro de la cuota incluida sin generar cargos. Confirmar cuenta, impuestos, CPU, solicitudes, Firebase y transferencia antes de publicar. No se dispone de la factura ni de uso real en esta revisión.

Se partió de feature/student-stores en f10256d y se amplió la política de AppShell y marketplace a Administración, Descubre, Mi tienda y Configuración. Se desactiva la precarga en 15 enlaces adicionales y se conserva otro que ya la tenía desactivada. Puede aumentar la espera al navegar. No se cambia la sesión ni se guardan datos privados en caché. El PR #194 de imágenes sigue aparte.

Prueba local con vitest run --maxWorkers=3. Pasaron 712 pruebas y se omitieron tres. Para medir ahorro en ensayo, comparar solicitudes RSC y CPU de Workers al abrir cada sección sin seguir enlaces y al navegar. Contar también lecturas de Firestore y tráfico de imágenes por separado. No se desplegó ni se activó facturación.

## 29 de diciembre de 2026 · Retirada de Supabase

Supabase queda fuera de la arquitectura objetivo. No agregar dependencias ni ampliar su uso. No se han borrado archivos, migrado datos ni modificado producción. Los archivos antiguos deben seguir disponibles hasta validar la sustitución.

- La subida pasa por lib/imageStorage.ts y lib/supabase.ts. Revisar el acceso y las restricciones por propietario, formato y tamaño al sustituir el endpoint.
- Revisar validadores de origen y rutas en lib/store/media.ts, lib/community/media.ts, lib/descubre/listings.ts, lib/descubre/automaticReview.mjs, lib/security/accountProfile.ts, lib/chat/imageLibraryRepository.ts y lib/chat/personalActions.ts, además de app/chat/page.tsx.
- Evaluar almacenamiento en Cloudflare R2 o Firebase dentro del límite conjunto. Separar archivos públicos y privados. Probar con datos ficticios. Antes de retirar el origen, conciliar inventario, tamaños, huellas, permisos, enlaces y restauración. El PR #194 conserva dependencia del origen anterior y requiere revisión.

Se difieren las imágenes de producto en seis ubicaciones de tienda, edición y revisión. Portadas y logotipos quedan iguales. Las tres pruebas nuevas fallaron antes del cambio y pasaron después. Vitest registró 715 aprobadas y 3 omitidas. Falta medir bytes ahorrados en tráfico de ensayo.

El [registro de octubre](handoffs/2026-10-10-traffic-diagnostics.md) indica 179 mil lecturas, 2.9 mil escrituras y 137 eliminaciones de Firestore en siete días. No extrapolar a diciembre. Falta el uso actual de Workers y Firebase del mismo periodo y la factura con impuestos. Sin acceso autenticado a las métricas, el total queda indeterminado.
