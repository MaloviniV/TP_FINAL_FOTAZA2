**RF1: Sistema de Autenticación y Cuentas**
  * Usuarios anonimos solo pueden ver contenido publico (sin Copyright)
  * El sistema debe permitir el registro y login de usuarios.

**RF2: Gestión de Publicaciones (Album / post)**
  * Los usuarios pueden crear publicaciones con título, descripción (opcional), una o más imágenes, y una o más etiquetas.

**RF3: Gestión de Imagenes**
  * VALORIZACION: Los usuarios pueden valorar (votar) una imagen una única vez. El autor no puede valorar su propia imagen.
  * COPYRIGHT: El autor debe definir la licencia de cada imagen (con o sin Copyright). Debe permitir aplicar una marca de agua (con texto personalizado) a las imágenes protegidas por Copyright.
  * COMENTARIOS: Cualquier usuario puede comentar. El autor puede cerrar la sección de comentarios en cualquier momento (los previos deben seguir mostrándose) o borrar comentarios.
  * DENUNCIA: Los usuarios pueden denunciar comentarios (los maneja el autor) o imágenes (los maneja el validador), especificando un motivo y una descripcion.
  * ME INTERESA: Los usuarios pueden presionar un botón "me interesa" en una imagen para notificar al autor su intención de adquirirla. El sistema debe compartir el perfil del interesado con el autor y habilitar un canal de mensajería privada entre ambos.
  **Requerimiento**
    * El sistema debe calcular y mostrar el promedio de valoración y la cantidad total de votos.
    * Las publicaciones con 3 denuncias deben pasar al area de trabajo del validador (da de baja la publicacion / desestima la denuncia).
    * Suspender la cuenta cuando se llega a 3 publicaciones bajadas.
  **Restricciones**
    * El usuario no puede modificar la publicacion que tiene una denuncia


**RF5: Seguimiento de Usuarios (FOLLOWERS)**
  * Los usuarios pueden seguir y dejar de seguir a otros.
  **Restricciones**
  * Un usuario no se puede seguir a sí mismo o seguir a la misma persona más de una vez.
  **Requerimiento**
  * Cada perfil debe mostrar la cantidad de seguidores y seguidos.
  * Debe existir un feed/sección específica que muestre las "Publicaciones de usuarios que sigo".

**RF6: Motor de Búsqueda**
  * El sistema debe poseer un buscador potente con múltiples filtros/parámetros combinables.

**RF7: FAVORITOS Y COLECCIONES**
  * Los usuarios pueden guardar publicaciones ajenas como FAVORITOS (visibles solo para ellos).
  * Los usuarios pueden agrupar múltiples publicaciones creando carpetas como Colecciones (ej. "Paisajes").
  **Restricciones**
  * No se puede guardar una misma publicación dos veces dentro de la misma colección.

**RF8: NOTIFICACIONES**
  * El sistema debe generar alertas cuando: alguien comenta, valora, marca "me interesa", comienza a seguirlo.
  **Requerimiento**
  * La notificación debe detallar el tipo de evento, el usuario involucrado y la fecha, y permitir ser marcada como leída.
