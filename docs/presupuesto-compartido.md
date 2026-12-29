# Presupuesto compartido con SAHARA

Máximo mensual de US$5 en conjunto, incluidos impuestos y servicios externos. Si Workers Paid consume el total, cada otro concepto debe quedar dentro de la cuota incluida sin generar cargos. Confirmar cuenta, impuestos, CPU, solicitudes, Firebase, Supabase y transferencia antes de publicar. No se dispone de la factura ni de uso real en esta revisión.

Se partió de feature/student-stores en f10256d y se amplió la política de AppShell y marketplace a Administración, Descubre, Mi tienda y Configuración. Se desactiva la precarga en 15 enlaces adicionales y se conserva otro que ya la tenía desactivada. Puede aumentar la espera al navegar. No se cambia la sesión ni se guardan datos privados en caché. El PR #194 de imágenes sigue aparte.

Prueba local con vitest run --maxWorkers=3. Pasaron 712 pruebas y se omitieron tres. Para medir ahorro en ensayo, comparar solicitudes RSC y CPU de Workers al abrir cada sección sin seguir enlaces y al navegar. Contar también lecturas de Firestore y tráfico de imágenes por separado. No se desplegó ni se activó facturación.
