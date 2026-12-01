# Historial de Silvaria

Se recuperaron los ZIP originales de Alfa 0.1.0 y Alfa 0.1.1, y se reconstruyó Alfa 0.1.2 sobre el motor original. Se preparó un Git bundle completo con las siguientes instantáneas verificadas localmente.

| Versión | Archivos | Commit del bundle |
| --- | ---: | --- |
| Alfa 0.1.0 | 52 | `b026d5342da082dcc20f71d072c41e3ead2f2eb2` |
| Alfa 0.1.1 | 67 | `61ec10a13790c4718bdb38570c17d2d44e1354ec` |
| Alfa 0.1.2 — Manos del bosque | 89 | `ff5a7dadc557a9561b7229a0d2efac5a861c027a` |

Los dos originales fueron comparados byte por byte con sus archivos ZIP. Alfa 0.1.2 conserva los 32 archivos de recursos originales de Alfa 0.1.1; incluye diez acciones de recolección, ocho clases de recursos, personaje articulado, tercera persona, cuatro recetas e inventario. 21 pruebas locales superadas. La ejecución gráfica no se ha verificado.

**Estado de publicación:** este registro sí está publicado en GitHub; el bundle, los commits de la tabla y los recursos binarios aún no se han transferido al repositorio. El entorno no dispone de acceso Git de red ni de una vía de transferencia de binarios al conector. El autor dispone del bundle `Silvaria-Historial-0.1.0-0.1.2.bundle` y del script `Publicar-Silvaria.command` para completar la publicación de las tres ramas y etiquetas sin forzar referencias.

SHA-256 del bundle: `1e5430421d4eb4410ba13eb25482b5ac23cf1db1ee893635fc56d38f0060a867`.

La rama `versions/alpha-0.1.2-preview` es el prototipo independiente anterior y no corresponde a esta reconstrucción.
