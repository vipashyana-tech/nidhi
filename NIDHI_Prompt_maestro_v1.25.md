# PROMPT MAESTRO — NIDHI | BÚSQUEDA DEL TESORO

**Versión 1.25 — Identidad de la aplicación NIDHI**

## 1. OBJETIVO DEL PROYECTO

Desarrollar una aplicación web interactiva para organizar una búsqueda del tesoro que combine pruebas físicas, deportivas, mentales, cognitivas, de habilidad, coordinación y resolución de enigmas.

La actividad deberá ser dinámica, competitiva, cooperativa, motivadora e inmersiva, orientada a alumnado de formación profesional del ámbito deportivo.

### 1.1. Nombre e identidad de la aplicación

- Nombre oficial: **NIDHI**.
- Nombre técnico propuesto del proyecto React: `nidhi`.
- Título del navegador: NIDHI | Búsqueda del tesoro.
- Idioma de la interfaz: español.
- Identidad visual moderna, deportiva, competitiva e inmersiva, manteniendo el azul oscuro y el dorado del diseño anterior.
- El nombre NIDHI estará presente en la pantalla de acceso, la pantalla principal, los paneles de administración y jueces, la clasificación y la pantalla de finalización.
- Eslogan propuesto, pendiente de aprobación: «Explora. Supera. Descubre.».
- Icono propuesto, pendiente de aprobación: brújula.

## 2. CONTEXTO DE LA ACTIVIDAD

- Participantes: 24 alumnos.
- Distribución: 22 chicos y 2 chicas.
- Edad aproximada: 20 años.
- Número máximo de equipos: 8.
- Distribución prevista: 3 integrantes por equipo.
- Duración total: 40 minutos.
- Profesores disponibles: 2.
- Número de pruebas: 10.
- Pruebas digitales: 8.
- Pruebas físicas: 2.
- Palabras secretas diferentes: 8.
- Puntuación máxima de las pruebas: 2.000 puntos.
- Bonificación máxima por finalización: 200 puntos.
- Puntuación máxima total: 2.200 puntos.

### Espacios disponibles

- Gimnasio.
- Patio.
- Pistas deportivas.
- Biblioteca.
- Vestuarios.
- Escaleras.
- Otros espacios del centro educativo que puedan incorporarse posteriormente.

---

## 3. CARACTERÍSTICAS GENERALES DE LA APLICACIÓN WEB

La aplicación deberá disponer de:

- Diseño moderno, deportivo, competitivo e inmersivo.
- Interfaz optimizada para teléfonos móviles.
- Diseño adaptable a diferentes tamaños de pantalla.
- Navegación sencilla e intuitiva.
- Identificación de equipos mediante códigos QR.
- Lector de códigos QR mediante la cámara del dispositivo.
- Cronómetro general sincronizado.
- Sistema de pistas para localizar las pruebas.
- Sistema de desbloqueo de pruebas.
- Recorridos diferentes y preestablecidos para cada equipo.
- Validación automática de las pruebas digitales.
- Validación manual de las pruebas físicas.
- Indicador de progreso.
- Marcador acumulado.
- Registro de intentos y reintentos.
- Registro de penalizaciones.
- Sistema de recopilación de letras.
- Palabra secreta individual para cada equipo.
- Pantalla de resolución del código final.
- Clasificación general.
- Animaciones de éxito.
- Pantalla final de misión completada.
- Panel de administración.
- Panel independiente para el juez 1.
- Panel independiente para el juez 2.
- Compatibilidad con los sensores de movimiento de los dispositivos móviles.
- Sistema alternativo de control táctil en móviles sin sensores disponibles, sujeto a confirmación para la competición oficial.
- Modo de depuración en PC con simulación de QR y orientación mediante ratón.
- Conservación del progreso aunque se cierre o recargue la aplicación.

La aplicación deberá tener una estructura modular que permita añadir, eliminar, modificar o configurar pruebas de forma independiente.

---

## 4. FLUJO DE ACCESO Y FUNCIONAMIENTO

### 4.1. Acceso inicial

Los participantes accederán directamente a la aplicación web.

No existirá un sistema de registro convencional de usuarios o equipos.

La pantalla inicial incluirá un botón para escanear el código QR de identificación del equipo.

### 4.2. Identificación del equipo

- Cada equipo tendrá un código QR identificativo propio.
- El administrador mostrará los códigos QR de identificación de forma sucesiva.
- Los participantes escanearán el código QR correspondiente.
- La aplicación identificará automáticamente el equipo.
- Se solicitará el nombre de sus integrantes.
- Los participantes introducirán sus nombres y pulsarán el botón «VALIDAR».
- Una vez validado el equipo, aparecerá su pantalla principal.
- El panel de administración mostrará automáticamente el código QR del siguiente equipo disponible.

Se requerirá al menos un equipo registrado para poder iniciar la competición.

### 4.3. Sala de espera

Una vez identificado el equipo, aparecerá su pantalla principal.

Mientras el administrador no haya iniciado la competición:

- El cronómetro permanecerá detenido.
- No se mostrará la primera pista.
- No se podrá acceder a ninguna prueba.
- Aparecerá un mensaje indicando que la competición todavía no ha comenzado.

### 4.4. Inicio de la competición

El administrador dispondrá de un botón «EMPEZAR COMPETICIÓN» («Iniciar partida» en la interfaz), que únicamente se habilitará cuando exista al menos un equipo registrado.

Al pulsarlo:

- Comenzará el cronómetro general de 40 minutos.
- Se sincronizará el inicio para todos los equipos participantes.
- Se desbloqueará la primera pista correspondiente a cada equipo.
- Los equipos podrán comenzar sus respectivos recorridos.

### 4.5. Desarrollo de la competición

Cada equipo deberá completar las diez pruebas.

Todos los equipos realizarán las mismas pruebas, pero en un orden diferente y preestablecido.

El flujo será:

1. Visualizar la pista correspondiente.
2. Resolver la pista.
3. Localizar físicamente el código QR de la prueba.
4. Escanear el código QR.
5. Acceder a la prueba.
6. Realizar la prueba.
7. Validar la puntuación.
8. Recibir una letra de la palabra secreta.
9. Desbloquear la siguiente pista.
10. Repetir el proceso hasta completar las diez pruebas.
11. Resolver la palabra secreta individual.
12. Validar el código final.
13. Recibir la bonificación correspondiente.
14. Finalizar la actividad.

---

## 5. PANTALLA PRINCIPAL DEL EQUIPO

La pantalla principal deberá mostrar:

- Identificación del equipo.
- Nombre de sus integrantes.
- Cronómetro general con cuenta atrás.
- Posición actual y acceso a la clasificación general.
- Indicador de sincronización automática cada 3 segundos.
- Puntuación acumulada.
- Número de pruebas completadas.
- Número de pruebas pendientes.
- Barra de progreso.
- Letras conseguidas.
- Espacios correspondientes a las letras pendientes.
- Pista actual.
- Botón para escanear el código QR de la siguiente prueba.
- Estado de la competición.

### Cabecera

En la cabecera aparecerán tres botones:

- ADMIN.
- JUEZ 1.
- JUEZ 2.

Cada uno permitirá acceder a su panel correspondiente mediante una contraseña independiente.

Los participantes no podrán acceder a estos paneles sin introducir la contraseña correcta.

---

## 6. SISTEMA DE CÓDIGOS QR Y PISTAS

### Códigos QR de identificación

Existirán ocho códigos QR destinados a identificar a los equipos.

- Equipo 01.
- Equipo 02.
- Equipo 03.
- Equipo 04.
- Equipo 05.
- Equipo 06.
- Equipo 07.
- Equipo 08.

### Códigos QR de las pruebas

Cada prueba tendrá un código QR propio que se colocará físicamente en una ubicación del centro educativo.

Los equipos deberán localizar cada código QR mediante una pista.

La aplicación comprobará que el código escaneado corresponde a la siguiente prueba del recorrido asignado.

Si un equipo escanea un código QR correspondiente a una prueba que todavía no debe realizar:

- No se desbloqueará la prueba.
- No se modificará su recorrido.
- Se mostrará un aviso indicando que el código no corresponde a su prueba actual.

No se podrá acceder directamente a pruebas posteriores ni repetir pruebas previamente validadas.

### Recorridos

- Cada equipo tendrá un recorrido preestablecido.
- Todos los recorridos incluirán las diez pruebas.
- Cada prueba aparecerá una única vez en cada recorrido.
- Los recorridos tendrán órdenes diferentes.
- La siguiente pista únicamente aparecerá cuando se valide la prueba anterior.
- El administrador podrá configurar los recorridos y las pistas.
- Se procurará distribuir los recorridos para reducir la coincidencia de equipos en las pruebas físicas.

### Recorridos aprobados (rotación circular)

| Equipo | Orden de pruebas |
|---|---|
| 01 | 001, 002, 003, 004, 005, 006, 007, 008, 009, 010 |
| 02 | 002, 003, 004, 005, 006, 007, 008, 009, 010, 001 |
| 03 | 003, 004, 005, 006, 007, 008, 009, 010, 001, 002 |
| 04 | 004, 005, 006, 007, 008, 009, 010, 001, 002, 003 |
| 05 | 005, 006, 007, 008, 009, 010, 001, 002, 003, 004 |
| 06 | 006, 007, 008, 009, 010, 001, 002, 003, 004, 005 |
| 07 | 007, 008, 009, 010, 001, 002, 003, 004, 005, 006 |
| 08 | 008, 009, 010, 001, 002, 003, 004, 005, 006, 007 |

La rotación evita coincidencias en la misma etapa, pero no garantiza que equipos con ritmos distintos no coincidan en las pruebas físicas. Mantener los recorridos originales si participan menos de ocho equipos. La asignación definitiva se configurará antes del inicio y no cambiará durante el juego.


---

## 7. SISTEMA DE PUNTUACIÓN

No existirá un sistema general de puntuación, bonificaciones o penalizaciones aplicable automáticamente a todas las pruebas.

Cada prueba definirá de forma independiente:

- Puntuación base.
- Puntuación máxima.
- Puntuación mínima.
- Puntuación por aciertos.
- Bonificaciones.
- Penalizaciones por errores.
- Penalizaciones por intentos fallidos.
- Penalizaciones por reintentos.
- Penalizaciones temporales.
- Número máximo de intentos.
- Condiciones para superar la prueba.
- Sistema de validación.

Únicamente se aplicarán las condiciones expresamente establecidas en cada prueba.

Una vez validada una prueba:

- Su puntuación se añadirá definitivamente al marcador del equipo.
- Se entregará la letra correspondiente.
- Se registrará como completada.
- Se desbloqueará la siguiente pista.
- No se permitirá repetirla para modificar su puntuación.

Todos los parámetros deberán poder configurarse individualmente desde el panel de administración.

---

# 8. PRUEBAS DE LA BÚSQUEDA DEL TESORO

## PRUEBA 001 — Reflejos de competición

**Tipo:** habilidad digital.

**Objetivo:** evaluar la velocidad de reacción, la coordinación óculo-manual, la atención selectiva y la capacidad de tomar decisiones rápidas.

### Funcionamiento

- Antes de comenzar, se indicará el color objetivo.
- Aparecerán círculos de diferentes colores en posiciones aleatorias de la pantalla.
- Cada círculo permanecerá visible durante 500 milisegundos.
- Los participantes deberán pulsar únicamente los círculos del color objetivo.
- Cada intento tendrá una duración de 30 segundos.
- Durante cada intento aparecerán exactamente 12 círculos del color objetivo, intercalados con círculos distractores.
- Cada círculo únicamente podrá contabilizar una pulsación.
- Los círculos deberán aparecer dentro de la zona útil de la pantalla.
- Al finalizar los 30 segundos, la prueba se detendrá automáticamente.

### Sistema de puntuación

- Pulsar un círculo del color objetivo: +15 puntos.
- Pulsar un círculo de otro color: −15 puntos.
- No pulsar un círculo: 0 puntos.
- Bonificación por pulsar correctamente los 12 círculos objetivo sin cometer errores: +20 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- No habrá bonificación por superar la prueba en el primer intento.
- No habrá penalizaciones adicionales por repetir la prueba.
- La bonificación por ejecución perfecta podrá conseguirse en cualquier intento.

### Finalización del intento

Se mostrará:

- Número de aciertos.
- Número de errores.
- Número de círculos objetivo no pulsados.
- Puntuación obtenida.
- Puntuación máxima posible.
- Número de intentos realizados.

Aparecerán dos botones:

**VALIDAR PUNTUACIÓN**

- Confirmará la puntuación obtenida.
- Registrará definitivamente los puntos.
- Dará por completada la prueba.
- Entregará la letra correspondiente.
- Desbloqueará la siguiente pista.
- Impedirá repetir posteriormente la prueba.

**REPETIR PRUEBA**

- Descartará la puntuación del intento anterior.
- Reiniciará los contadores.
- Generará una nueva secuencia aleatoria.
- Iniciará un nuevo intento de 30 segundos.
- No aplicará penalizaciones adicionales.

Los participantes podrán repetir la prueba tantas veces como deseen mientras no finalice el tiempo general.

Únicamente se contabilizará la puntuación del intento validado.

### Interfaz

- Indicador del color objetivo.
- Botón de inicio.
- Cronómetro de 30 segundos.
- Zona interactiva de aparición de círculos.
- Contador de aciertos.
- Contador de errores.
- Puntuación en tiempo real.
- Pantalla de resultados.
- Botón de validación.
- Botón de repetición.

### Validación

Automática mediante la aplicación, con confirmación definitiva por parte del equipo.

### Parámetros configurables

- Duración del intento: 30 segundos.
- Tiempo de aparición: 500 milisegundos.
- Número de círculos objetivo: 12.
- Número de círculos distractores.
- Colores disponibles.
- Tamaño de los círculos.
- Frecuencia de aparición.
- Puntuación por acierto: 15 puntos.
- Penalización por error: 15 puntos.
- Bonificación por ejecución perfecta: 20 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- Número de intentos: ilimitado.

---

## PRUEBA 002 — Puntería de élite

**Tipo:** habilidad física.

**Objetivo:** desarrollar la precisión, la coordinación óculo-manual, la estrategia y el trabajo en equipo.

**Ubicación:** pistas deportivas.

**Supervisión:** obligatoria por parte de un profesor.

### Materiales

- 10 balones.
- 4 aros.
- Línea de lanzamiento.
- Cinta métrica.

### Distribución de los aros

- 1 aro situado a 5 metros.
- 2 aros situados a 3 metros.
- 1 aro situado a 1 metro.

Las distancias se medirán desde la línea de lanzamiento.

### Funcionamiento

- Cada equipo dispondrá de 10 balones, independientemente de su número de integrantes.
- Todos los integrantes deberán participar.
- Los participantes podrán elegir libremente el aro al que lanzar.
- Los lanzamientos deberán realizarse desde detrás de la línea establecida.
- Para que un lanzamiento sea válido, el primer bote del balón deberá producirse dentro del aro.
- No será necesario que el balón permanezca dentro del aro.
- Cada balón permitirá realizar un único lanzamiento.
- La prueba finalizará después de realizar los 10 lanzamientos.

### Sistema de puntuación

- Aro situado a 5 metros: 20 puntos.
- Aros situados a 3 metros: 12 puntos.
- Aro situado a 1 metro: 5 puntos.
- Lanzamiento fallido: 0 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- No habrá bonificaciones adicionales.
- No habrá penalizaciones adicionales por lanzamientos fallidos.
- No será necesario alcanzar una puntuación mínima para continuar.

### Panel del juez

- Identificación del equipo.
- Contador de lanzamientos realizados.
- Contador de balones restantes.
- Botón de lanzamiento válido de 20 puntos.
- Botón de lanzamiento válido de 12 puntos.
- Botón de lanzamiento válido de 5 puntos.
- Botón de lanzamiento fallido de 0 puntos.
- Historial de los 10 lanzamientos.
- Cálculo automático de la puntuación.
- Opción para corregir el último lanzamiento.
- Botón de validación definitiva.

El botón de validación únicamente estará disponible cuando se hayan registrado los 10 lanzamientos.

### Validación

- Manual por parte del juez responsable.
- El juez supervisará los lanzamientos y registrará sus resultados.
- Una vez completados los 10 lanzamientos, validará la puntuación.
- Los puntos se añadirán definitivamente al marcador.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista.

### Parámetros configurables

- Número de balones: 10.
- Número de aros: 4.
- Distancias: 1, 3 y 5 metros.
- Puntuaciones: 5, 12 y 20 puntos.
- Tiempo máximo de realización.
- Número de intentos permitidos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.

---

## PRUEBA 003 — El laberinto imposible

**Tipo:** habilidad digital.

**Objetivo:** evaluar la coordinación, la precisión, el control motor y la concentración.

### Funcionamiento

- La aplicación mostrará un laberinto con una bola situada en el punto de salida.
- Los participantes deberán conducir la bola hasta la meta, señalizada en color verde.
- La bola se controlará inclinando el teléfono móvil mediante sus sensores de movimiento.
- Si el dispositivo no permite utilizar los sensores, se habilitará un sistema de control táctil alternativo.
- La bola no podrá atravesar las paredes.
- Cada contacto nuevo con una pared contabilizará como una colisión.
- Un contacto continuado con una misma pared no contabilizará varias colisiones.
- Cada intento tendrá una duración máxima de 60 segundos.
- Se permitirán un máximo de 5 colisiones por intento.
- Si se produce una sexta colisión o se agota el tiempo, el intento se considerará fallido.
- Se permitirán hasta 5 reintentos, además del intento inicial.
- El número máximo de intentos totales será de 6.
- Cada nuevo intento devolverá la bola al punto de salida.
- Se reiniciará el cronómetro y el contador de colisiones.
- Las penalizaciones por reintentos serán acumulativas.
- Todos los laberintos deberán ser resolubles y presentar una dificultad equivalente.

### Condiciones para superar la prueba

- Llegar a la meta en un máximo de 60 segundos.
- No superar las 5 colisiones permitidas.

### Sistema de puntuación

- Superación de la prueba: 180 puntos.
- Bonificación por completar el laberinto sin colisiones: +20 puntos.
- Penalización por cada colisión del intento superado: −15 puntos.
- Penalización por cada reintento: −10 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- La bonificación por completar el laberinto sin colisiones podrá conseguirse en cualquiera de los intentos.
- No habrá bonificación específica por superar la prueba en el primer intento.

### Interfaz

- Instrucciones iniciales.
- Botón de inicio.
- Laberinto interactivo.
- Bola móvil.
- Punto de salida.
- Meta de color verde.
- Cronómetro con cuenta atrás.
- Contador de colisiones.
- Contador de intentos fallidos.
- Contador de reintentos disponibles.
- Indicador de puntuación disponible.
- Botón de reinicio.
- Pantalla de resultados.

### Validación

- Automática mediante la aplicación.
- Al superar la prueba, se registrará definitivamente la puntuación.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista.
- Los intentos y penalizaciones deberán conservarse aunque se cierre o recargue la aplicación.

### Parámetros configurables

- Dimensiones del laberinto.
- Diseño fijo o aleatorio.
- Nivel de dificultad.
- Anchura de los pasillos.
- Tamaño de la bola.
- Velocidad de desplazamiento.
- Sensibilidad de los sensores.
- Modalidad de control.
- Tiempo máximo por intento: 60 segundos.
- Número máximo de colisiones por intento: 5.
- Número máximo de reintentos: 5.
- Número máximo de intentos totales: 6.
- Puntuación base: 180 puntos.
- Bonificación por completar sin colisiones: 20 puntos.
- Penalización por colisión: 15 puntos.
- Penalización por reintento: 10 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.

---

## PRUEBA 004 — Memoria extrema

**Tipo:** habilidad cognitiva digital.

**Objetivo:** desarrollar la memoria visual, la concentración y la capacidad de retención de información.

### Funcionamiento

- La aplicación mostrará ocho esferas de diferentes colores colocadas en un orden determinado.
- La secuencia inicial se generará aleatoriamente.
- Las esferas permanecerán visibles durante exactamente 15 segundos.
- Durante la fase de memorización aparecerá una cuenta atrás.
- Transcurridos los 15 segundos, las esferas aparecerán desordenadas.
- Los participantes deberán colocarlas en el orden original mediante un sistema de arrastrar y soltar.
- La aplicación comprobará si la secuencia introducida es correcta.
- Si la secuencia es incorrecta, se activará una penalización temporal de 15 segundos.
- Durante la penalización no será posible realizar un nuevo intento.
- Finalizada la penalización, podrán volver a ordenar las esferas.
- No se volverá a mostrar la secuencia original.
- La prueba únicamente se superará cuando las ocho esferas estén colocadas en el orden correcto.

### Sistema de puntuación

- Superación de la prueba: 180 puntos.
- Bonificación por superar la prueba en el primer intento: +20 puntos.
- Penalización por cada reintento: −15 puntos.
- Penalización temporal por cada intento fallido: 15 segundos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- Las penalizaciones por reintentos serán acumulativas.

### Interfaz

- Ocho esferas de colores claramente diferenciables.
- Secuencia inicial aleatoria.
- Sistema de arrastrar y soltar.
- Cronómetro visual de memorización.
- Cronómetro visual de penalización.
- Botón de comprobación.
- Contador de reintentos.
- Indicador de puntuación disponible.
- Bloqueo de la interacción durante la penalización.
- Animación de éxito.
- Pantalla de resultados.

### Validación

- Automática mediante la aplicación.
- La prueba se dará por superada cuando las ocho esferas estén colocadas en el orden correcto.
- Se registrará definitivamente la puntuación.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista.
- La secuencia original, los intentos y las penalizaciones deberán conservarse aunque se cierre o recargue la aplicación.

### Parámetros configurables

- Número de esferas: 8.
- Tiempo de memorización: 15 segundos.
- Penalización temporal: 15 segundos.
- Colores disponibles.
- Número máximo de reintentos.
- Puntuación base: 180 puntos.
- Bonificación por primer intento: 20 puntos.
- Penalización por reintento: 15 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.

---

## PRUEBA 005 — El efecto Stroop

**Tipo:** habilidad cognitiva digital.

**Objetivo:** evaluar la atención selectiva, la velocidad de procesamiento, el control inhibitorio y la capacidad de tomar decisiones bajo presión.

### Funcionamiento

- La aplicación mostrará el nombre de un color mediante texto.
- El color objetivo se indicará exclusivamente mediante la palabra escrita.
- Aparecerán ocho opciones de respuesta.
- Cada opción tendrá un fondo de color y contendrá el nombre de un color escrito en su interior.
- Los participantes deberán seleccionar la opción cuyo color de fondo coincida con el color indicado en el texto objetivo.
- Deberán ignorar la palabra escrita dentro de cada opción.
- Únicamente existirá una respuesta correcta entre las ocho opciones.
- El tiempo máximo para responder será de 2 segundos.
- Los participantes deberán acertar tres veces consecutivas para superar la prueba.
- Las opciones deberán reorganizarse aleatoriamente en cada pregunta.

### Errores y penalizaciones

Se considerará fallo:

- Seleccionar una opción incorrecta.
- No responder dentro de los 2 segundos establecidos.

En caso de fallo:

- Se reiniciará el contador de respuestas correctas consecutivas.
- Se aplicará una penalización temporal de 15 segundos.
- Durante esos 15 segundos no se podrá interactuar con la prueba.
- Una vez finalizada la penalización, comenzará un nuevo intento.
- Los participantes deberán conseguir nuevamente tres aciertos consecutivos.

### Sistema de puntuación

- Superación de la prueba: 180 puntos.
- Bonificación por superar la prueba en el primer intento: +20 puntos.
- Penalización por cada reintento: −15 puntos.
- Penalización temporal por cada intento fallido: 15 segundos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- Las penalizaciones por reintentos serán acumulativas.

### Interfaz

- Texto con el nombre del color objetivo.
- Ocho opciones de respuesta con fondos de diferentes colores.
- Nombres de colores escritos dentro de las opciones.
- Cronómetro de 2 segundos.
- Indicador de aciertos consecutivos.
- Contador de intentos.
- Contador de reintentos.
- Indicador de puntuación disponible.
- Cronómetro de penalización.
- Animación de éxito.
- Pantalla de resultados.

### Validación

- Automática al conseguir tres respuestas correctas consecutivas dentro de los límites temporales establecidos.
- Se registrará definitivamente la puntuación.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista.
- Los intentos y las penalizaciones deberán conservarse aunque se cierre o recargue la aplicación.

### Parámetros configurables

- Número de opciones: 8.
- Número de respuestas correctas por pregunta: 1.
- Tiempo máximo de respuesta: 2 segundos.
- Aciertos consecutivos necesarios: 3.
- Penalización temporal: 15 segundos.
- Puntuación base: 180 puntos.
- Penalización por reintento: 15 puntos.
- Bonificación por primer intento: 20 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- Número máximo de reintentos.

---

## PRUEBA 006 — La caja fuerte

**Tipo:** habilidad digital y razonamiento lógico.

**Objetivo:** evaluar la capacidad de deducción, el razonamiento lógico, la resolución de problemas y el trabajo en equipo.

### Funcionamiento

- La aplicación mostrará una caja fuerte virtual protegida mediante un código secreto de tres cifras.
- Los participantes dispondrán de cinco pistas para descubrir la combinación correcta.
- Las pistas indicarán qué cifras son correctas, incorrectas o están mal colocadas.
- Cada acertijo deberá tener una única solución posible.
- Los participantes introducirán la combinación mediante un teclado numérico integrado.
- Se admitirán combinaciones que comiencen por cero.
- Los participantes podrán modificar las cifras antes de confirmar la combinación.
- Si la combinación es incorrecta, se contabilizará un intento fallido.
- No se revelará qué cifras han acertado al introducir una combinación incorrecta.
- Los intentos serán ilimitados.
- No existirá un límite de tiempo específico, salvo el tiempo general de la búsqueda del tesoro.
- Cada equipo podrá recibir un acertijo diferente de dificultad equivalente.
- El acertijo permanecerá invariable durante todos los intentos del mismo equipo.

### Errores y penalizaciones

Cuando los participantes introduzcan una combinación incorrecta:

- Se contabilizará un intento fallido.
- Se activará una cuenta atrás de 15 segundos.
- El teclado numérico y el botón de comprobación permanecerán bloqueados.
- Las cinco pistas permanecerán visibles.
- Una vez transcurridos los 15 segundos, se habilitará un nuevo intento.
- Las penalizaciones de puntuación serán acumulativas.
- Recargar o cerrar la aplicación no permitirá evitar las penalizaciones.

### Sistema de puntuación

- Superación de la prueba: 180 puntos.
- Bonificación por superar la prueba en el primer intento: +20 puntos.
- Penalización por cada reintento: −15 puntos.
- Penalización temporal entre reintentos: 15 segundos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.

Aunque la puntuación llegue a cero, será obligatorio resolver el acertijo para continuar.

### Interfaz

- Representación visual de una caja fuerte.
- Pantalla con tres espacios numéricos.
- Cinco pistas visibles durante toda la prueba.
- Teclado numérico del 0 al 9.
- Botón para borrar la última cifra.
- Botón para borrar toda la combinación.
- Botón «Abrir caja fuerte».
- Contador de intentos fallidos.
- Contador de reintentos.
- Indicador de puntuación disponible.
- Cronómetro de penalización temporal.
- Bloqueo del teclado durante la penalización.
- Animación de apertura de la caja fuerte.
- Pantalla de resultados.

### Validación

- Automática mediante la aplicación.
- Al introducir la combinación correcta, se registrará definitivamente la puntuación.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista.
- El acertijo, los intentos y las penalizaciones deberán conservarse aunque se cierre o recargue la aplicación.

### Parámetros configurables

- Número de cifras del código: 3.
- Número de pistas: 5.
- Banco de acertijos.
- Nivel de dificultad.
- Número máximo de intentos: ilimitado.
- Tiempo máximo de resolución.
- Puntuación base: 180 puntos.
- Bonificación por primer intento: 20 puntos.
- Penalización por reintento: 15 puntos.
- Penalización temporal entre reintentos: 15 segundos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.

---

## PRUEBA 007 — Apagar las luces

**Tipo:** habilidad digital y razonamiento lógico.

**Objetivo:** evaluar la capacidad de planificación, el razonamiento espacial, la resolución de problemas y el trabajo en equipo.

### Funcionamiento

- La aplicación mostrará un tablero de 5 × 5 casillas, compuesto por 25 luces.
- Las luces encendidas serán amarillas y las apagadas tendrán un color oscuro.
- Al pulsar una casilla, cambiará el estado de su luz y el de las casillas inmediatamente superior, inferior, izquierda y derecha.
- Las casillas diagonales no se verán afectadas.
- Las luces encendidas se apagarán y las apagadas se encenderán.
- El objetivo será apagar las 25 luces.
- Todos los equipos recibirán el mismo patrón inicial fijo.
- Las casillas estarán numeradas del 1 al 25, de izquierda a derecha y de arriba abajo.
- Los movimientos serán ilimitados.
- Los intentos serán ilimitados.
- Reiniciar el tablero contabilizará como un intento fallido.
- Cada reinicio restaurará el patrón inicial.
- No habrá penalización temporal entre intentos.
- No existirá un límite de tiempo específico, salvo el tiempo general.

### Patrón inicial fijo

El tablero se generará partiendo de las 25 luces apagadas y aplicando una pulsación a las siguientes casillas:

2, 5, 8, 11, 15, 18, 21 y 24.

### Solución reservada al profesor

Casillas que deben pulsarse:

2 — 5 — 8 — 11 — 15 — 18 — 21 — 24.

El orden de pulsación será indiferente.

La solución únicamente estará disponible en el panel de administración o del profesor. Nunca se mostrará a los participantes.

### Sistema de puntuación

- Puntuación base por superar la prueba: 180 puntos.
- Bonificación por resolver sin reiniciar: +20 puntos.
- Penalización por cada reinicio: −15 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- Los movimientos individuales no tendrán penalización.
- Las penalizaciones por reinicios serán acumulativas.
- No habrá penalización temporal entre reinicios.

Será obligatorio apagar todas las luces para avanzar, independientemente de la puntuación obtenida.

### Interfaz

- Tablero interactivo de 25 luces.
- Contador de luces encendidas.
- Contador de movimientos.
- Contador de reinicios.
- Indicador de puntuación disponible.
- Botón de reinicio con confirmación previa.
- Pantalla de prueba superada.
- Pantalla de resultados.

### Validación

- Automática al apagar las 25 luces.
- Se registrará definitivamente la puntuación.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista.
- El estado del tablero, los movimientos, los reinicios y las penalizaciones deberán conservarse aunque se cierre o recargue la aplicación.

### Parámetros configurables

- Dimensiones del tablero: 5 × 5.
- Patrón inicial.
- Solución.
- Colores de las luces.
- Número máximo de movimientos: ilimitado.
- Número máximo de intentos: ilimitado.
- Tiempo máximo de resolución.
- Puntuación base: 180 puntos.
- Bonificación por resolver sin reiniciar: 20 puntos.
- Penalización por reinicio: 15 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.

---

## PRUEBA 008 — Conexión total

**Tipo:** habilidad física cooperativa.

**Objetivo:** desarrollar la coordinación grupal, la comunicación, el equilibrio dinámico y el trabajo en equipo.

**Ubicación:** gimnasio o pistas deportivas.

**Supervisión:** obligatoria por parte de un profesor.

### Materiales

- 8 balones del mismo tamaño.
- 4 conos.
- 2 aros.
- Circuito de 5 metros de longitud.

### Funcionamiento

- Se establecerá un circuito de 5 metros con cuatro conos colocados para realizar un recorrido en zigzag.
- En el punto de salida habrá un aro con los ocho balones.
- Al final del recorrido habrá un segundo aro donde deberán depositarse los balones.
- Los participantes deberán transportar los balones por parejas, sujetándolos entre sus espaldas.
- Se permitirá utilizar las manos para colocar inicialmente el balón.
- Durante el desplazamiento no podrán utilizar las manos ni los brazos para sujetar el balón.
- Las parejas deberán superar los cuatro conos realizando el recorrido en zigzag.
- El desplazamiento deberá realizarse andando, sin correr.
- El balón deberá depositarse dentro del aro de llegada sin utilizar las manos.
- Si el balón cae durante el recorrido, se perderá esa oportunidad.
- Los balones correspondientes a recorridos fallidos no podrán reutilizarse.
- Cada equipo dispondrá de ocho balones, independientemente de su número de integrantes.
- La prueba finalizará cuando se hayan utilizado los ocho balones.
- Solo se permitirá un intento completo de la prueba.
- No habrá un límite de tiempo específico, salvo el tiempo general.

### Organización de las parejas

- No habrá un orden de rotación establecido.
- Cada equipo decidirá libremente cómo formar las parejas.
- Se permitirá repetir parejas.
- Todos los integrantes deberán participar al menos una vez en el transporte de un balón.
- Participar en un recorrido fallido también contabilizará como participación individual.
- El juez comprobará que todos los integrantes hayan participado antes de validar la prueba.

### Condiciones para considerar válido un balón

- Completar correctamente el recorrido en zigzag.
- No utilizar las manos ni los brazos durante el desplazamiento.
- No dejar caer el balón durante el recorrido.
- Depositar el balón dentro del aro de llegada sin utilizar las manos.

### Sistema de puntuación

- Cada balón transportado correctamente: +25 puntos.
- Cada balón correspondiente a un recorrido fallido: 0 puntos.
- Número total de balones: 8.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- No habrá bonificaciones adicionales.
- No habrá penalizaciones adicionales por recorridos fallidos.
- No será necesario alcanzar una puntuación mínima para continuar.

### Panel del juez

- Identificación del equipo.
- Listado de integrantes.
- Registro de participación individual.
- Contador de balones utilizados.
- Contador de balones restantes.
- Contador de balones válidos.
- Contador de balones fallidos.
- Botón «Balón válido: +25 puntos».
- Botón «Balón fallido: 0 puntos».
- Historial de los ocho recorridos.
- Cálculo automático de la puntuación.
- Opción para corregir el último registro.
- Botón de validación definitiva.

El botón de validación únicamente estará disponible cuando se hayan utilizado los ocho balones y todos los integrantes hayan participado al menos una vez.

### Validación

- Manual por parte del juez responsable.
- El juez supervisará cada recorrido y registrará su resultado.
- Comprobará la participación de todos los integrantes.
- Una vez validada la prueba, la puntuación se registrará definitivamente.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista.
- Los registros deberán conservarse aunque se cierre o recargue la aplicación.

### Parámetros configurables

- Número de balones: 8.
- Longitud del recorrido: 5 metros.
- Número de conos: 4.
- Número de aros: 2.
- Distribución del circuito.
- Formación de parejas: libre.
- Participación mínima individual: 1 recorrido.
- Puntuación por balón válido: 25 puntos.
- Puntuación por balón fallido: 0 puntos.
- Número de intentos completos: 1.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.

---

## PRUEBA 009 — El número objetivo

**Tipo:** habilidad mental digital.

**Objetivo:** desarrollar el cálculo mental, el razonamiento matemático, la planificación y la resolución cooperativa de problemas.

### Funcionamiento

- La aplicación mostrará cuatro números iniciales y un número objetivo.
- Los participantes deberán conseguir exactamente el número objetivo utilizando los cuatro números iniciales una única vez.
- Se permitirán las operaciones de suma, resta, multiplicación y división.
- Los resultados intermedios podrán utilizarse en operaciones posteriores.
- Los participantes seleccionarán un número, una operación matemática y un segundo número.
- Los dos números utilizados desaparecerán y serán sustituidos por el resultado de la operación.
- Se permitirán resultados intermedios negativos y decimales.
- No se permitirá dividir entre cero.
- Será obligatorio utilizar los cuatro números iniciales.
- Todos los ejercicios tendrán al menos una solución válida.
- Los intentos serán ilimitados.
- No habrá penalización temporal entre reintentos.
- No existirá un límite de tiempo específico, salvo el tiempo general.
- Se mantendrán los mismos números y el mismo objetivo durante los reintentos.

### Sistema de puntuación

- Puntuación por conseguir el número objetivo: 180 puntos.
- Bonificación por superar la prueba en el primer intento: +20 puntos.
- Penalización por cada reintento: −10 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- Las penalizaciones por reintentos serán acumulativas.
- Reiniciar voluntariamente el ejercicio contabilizará como un intento fallido.
- No se aplicará una doble penalización al reiniciar un ejercicio cuyo fallo ya haya sido registrado.

Será obligatorio resolver el ejercicio para continuar, aunque la puntuación disponible sea de 0 puntos.

### Ejercicio establecido

Números disponibles:

3 — 5 — 7 — 8.

Número objetivo: 60.

### Solución reservada al profesor

(7 + 8 + 5) × 3 = 60.

Secuencia de operaciones:

1. 7 + 8 = 15.
2. 15 + 5 = 20.
3. 20 × 3 = 60.

La aplicación aceptará cualquier combinación de operaciones que cumpla las condiciones y consiga el número objetivo.

La solución nunca se mostrará a los participantes.

### Interfaz

- Número objetivo destacado.
- Cuatro tarjetas numéricas iniciales.
- Botones de suma, resta, multiplicación y división.
- Indicador de números y operaciones seleccionados.
- Actualización automática de las tarjetas numéricas.
- Historial de operaciones realizadas.
- Botón de reinicio.
- Contador de intentos fallidos.
- Indicador de puntuación disponible.
- Animación de éxito.
- Pantalla de resultados.

### Requisitos técnicos

- Cada tarjeta numérica tendrá un identificador independiente.
- Cada operación válida reducirá en uno el número de tarjetas disponibles.
- Será necesario realizar exactamente tres operaciones válidas.
- Alcanzar el número objetivo antes de utilizar todos los números no supondrá superar la prueba.
- En las restas y divisiones se respetará el orden de selección.
- Se utilizará aritmética racional exacta para evitar errores de redondeo.
- Las divisiones entre cero serán rechazadas sin modificar las tarjetas.
- Todos los ejercicios del banco deberán comprobarse previamente para garantizar que sean resolubles.

### Validación

- Automática cuando únicamente quede una tarjeta numérica.
- Si el resultado coincide con el número objetivo, se superará la prueba.
- Si el resultado es incorrecto, se contabilizará un intento fallido.
- Al superar la prueba, se registrará definitivamente la puntuación.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista.
- Las tarjetas, operaciones, intentos y penalizaciones deberán conservarse aunque se cierre o recargue la aplicación.

### Parámetros configurables

- Números iniciales.
- Número objetivo.
- Cantidad de números disponibles: 4.
- Operaciones permitidas.
- Banco de ejercicios.
- Nivel de dificultad.
- Número máximo de intentos: ilimitado.
- Tiempo máximo de resolución.
- Puntuación base: 180 puntos.
- Bonificación por primer intento: 20 puntos.
- Penalización por reintento: 10 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.

---

## PRUEBA 010 — La balanza misteriosa

**Tipo:** habilidad mental digital.

**Objetivo:** desarrollar el razonamiento deductivo, la lógica matemática y la capacidad de resolución de problemas.

### Funcionamiento

- Se mostrarán tres balanzas equilibradas con figuras geométricas de diferentes pesos.
- Cada tipo de figura tendrá un valor numérico fijo.
- Los participantes deberán deducir el valor de cada figura utilizando las equivalencias de las balanzas.
- Una vez deducidos los valores, deberán resolver una operación matemática final.
- Se respetará la prioridad de las operaciones matemáticas.
- Los participantes introducirán el resultado mediante un teclado numérico.
- Todos los ejercicios tendrán una solución única.
- No habrá un límite de tiempo específico, salvo el tiempo general.
- Los intentos serán ilimitados.
- Se mantendrá el mismo ejercicio durante los reintentos.
- No habrá penalización temporal entre intentos.
- No se proporcionarán pistas adicionales después de una respuesta incorrecta.

### Ejercicio establecido

- Balanza 1: 2 círculos = 3 cuadrados.
- Balanza 2: 1 cuadrado + 1 triángulo = 1 círculo.
- Balanza 3: 3 triángulos = 6.

Operación matemática final:

Círculo + cuadrado × triángulo = ?

### Solución reservada al profesor

A partir de la tercera balanza:

3 triángulos = 6.

Triángulo = 2.

A partir de la segunda balanza:

Círculo = cuadrado + 2.

Sustituyendo en la primera balanza:

2 × (cuadrado + 2) = 3 × cuadrado.

Cuadrado = 4.

Círculo = 6.

Valores definitivos:

- Triángulo = 2.
- Cuadrado = 4.
- Círculo = 6.

Resolución de la operación final:

6 + 4 × 2 = 14.

Respuesta correcta: 14.

Los valores de las figuras, el procedimiento de resolución y la respuesta correcta únicamente estarán disponibles en el panel del profesor o de administración.

### Sistema de puntuación

- Superación de la prueba: 180 puntos.
- Bonificación por superar la prueba al primer intento: +20 puntos.
- Penalización por cada intento fallido: −15 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.
- Las penalizaciones por intentos fallidos serán acumulativas.
- No habrá penalización temporal.

Será obligatorio resolver correctamente el ejercicio para continuar, aunque la puntuación disponible sea de 0 puntos.

### Interfaz

- Representación gráfica de las tres balanzas.
- Figuras geométricas diferenciadas por forma y color.
- Operación matemática final.
- Campo de respuesta numérica.
- Teclado numérico.
- Botón de comprobación.
- Contador de intentos fallidos.
- Indicador de puntuación disponible.
- Animación de éxito.
- Pantalla de resultados.

### Validación

- Automática mediante la aplicación.
- Cada respuesta incorrecta contabilizará como un intento fallido.
- Al introducir la respuesta correcta, se registrará definitivamente la puntuación.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista.
- El ejercicio, los intentos y las penalizaciones deberán conservarse aunque se cierre o recargue la aplicación.

### Parámetros configurables

- Número de balanzas: 3.
- Número de tipos de figuras geométricas.
- Valores numéricos de las figuras.
- Operación matemática final.
- Banco de ejercicios.
- Nivel de dificultad.
- Número máximo de intentos: ilimitado.
- Tiempo máximo de resolución.
- Puntuación base: 180 puntos.
- Bonificación por primer intento: 20 puntos.
- Penalización por intento fallido: 15 puntos.
- Puntuación máxima: 200 puntos.
- Puntuación mínima: 0 puntos.

---

# 9. SISTEMA DE LETRAS Y PALABRAS SECRETAS

## 9.1. Obtención de letras

Cada prueba completada y validada proporcionará una letra al equipo.

- Cada equipo tendrá su propia palabra secreta.
- Cada palabra estará formada por exactamente diez letras.
- Las palabras tendrán sentido en español.
- Las palabras deberán presentar una dificultad de resolución similar.
- Las letras se entregarán desordenadas.
- Una misma prueba podrá proporcionar letras diferentes a distintos equipos.
- Cada equipo únicamente podrá consultar sus propias letras.
- No se podrá obtener más de una letra por prueba.
- Las letras permanecerán guardadas aunque se cierre o recargue la aplicación.
- La entrega de letras será independiente de la puntuación obtenida en la prueba.
- La palabra secreta permanecerá oculta para los participantes.
- El administrador podrá configurar las palabras y la asignación de letras.

## 9.2. Palabras secretas individuales

| Equipo | Palabra secreta |
|---|---|
| 01 | CAMPEONATO |
| 02 | RESISTENTE |
| 03 | EQUILIBRIO |
| 04 | MOTIVACIÓN |
| 05 | SUPERACIÓN |
| 06 | ESTRATEGIA |
| 07 | DISCIPLINA |
| 08 | DEPORTISTA |

## 9.3. Asignación de letras por prueba

La siguiente distribución será configurable desde el panel de administración.

| Prueba | Eq. 01 | Eq. 02 | Eq. 03 | Eq. 04 | Eq. 05 | Eq. 06 | Eq. 07 | Eq. 08 |
|---|---|---|---|---|---|---|---|---|
| 001 | P | T | I | T | R | T | I | P |
| 002 | A | E | B | O | A | A | P | T |
| 003 | T | S | E | I | S | E | D | D |
| 004 | C | R | O | M | Ó | G | A | A |
| 005 | O | I | L | N | P | R | C | O |
| 006 | M | N | I | A | N | I | I | I |
| 007 | A | E | R | C | U | S | N | R |
| 008 | N | T | Q | I | C | A | S | E |
| 009 | E | S | U | V | I | T | L | S |
| 010 | O | E | I | Ó | E | E | I | T |

Antes de iniciar la competición, la aplicación deberá comprobar que las diez letras asignadas a cada equipo coinciden exactamente con las letras de su palabra secreta, incluyendo las letras repetidas.

Si existe alguna discrepancia, deberá advertir al administrador para que pueda corregirla.

## 9.4. Visualización de las letras

En la pantalla principal aparecerán diez espacios destinados a las letras.

- Los espacios correspondientes a letras todavía no obtenidas permanecerán ocultos o bloqueados.
- Cada vez que se complete una prueba, aparecerá la nueva letra.
- Las letras se mostrarán sin revelar su posición correcta dentro de la palabra.
- Se mostrará el número de letras conseguidas y pendientes.
- Se podrá consultar esta información durante toda la actividad.

---

# 10. DESAFÍO FINAL — LA PALABRA SECRETA

## 10.1. Desbloqueo

La pantalla del desafío final únicamente se desbloqueará cuando el equipo haya completado y validado las diez pruebas.

No será posible introducir ni validar el código final antes de ese momento.

## 10.2. Funcionamiento

- Se mostrarán las diez letras conseguidas.
- Los participantes deberán descubrir la palabra secreta.
- Introducirán la palabra mediante un campo de texto.
- Pulsarán el botón «VALIDAR CÓDIGO FINAL».
- La aplicación comprobará si la palabra coincide con la asignada al equipo.
- Introducir correctamente la palabra de otro equipo no permitirá finalizar la actividad.

## 10.3. Normalización y validación del código

El sistema de validación:

- No distinguirá entre mayúsculas y minúsculas.
- Aceptará las vocales con tilde o sin ella.
- Admitirá combinaciones de mayúsculas y minúsculas.
- Mantendrá la distinción entre N y Ñ.
- Exigirá que el orden de las letras sea correcto.
- No admitirá letras adicionales, incorrectas o ausentes.

La aplicación normalizará tanto el código introducido como la palabra secreta antes de compararlos.

Por ejemplo, para el equipo 04 serán válidas:

- MOTIVACIÓN.
- motivación.
- MOTIVACION.
- motivacion.
- MotivAción.

La palabra DEPORTISTA no será válida para el equipo 04, puesto que corresponde al equipo 08.

## 10.4. Interfaz

- Título «DESAFÍO FINAL».
- Diez letras conseguidas.
- Campo de introducción de la palabra.
- Teclado alfabético del dispositivo.
- Botón «VALIDAR CÓDIGO FINAL».
- Cronómetro general.
- Puntuación acumulada.
- Mensaje de respuesta correcta o incorrecta.
- Animación de éxito al resolver la palabra.

---

# 11. BONIFICACIÓN POR ORDEN DE FINALIZACIÓN

Los equipos recibirán una puntuación adicional en función del orden en el que validen correctamente su palabra secreta.

| Orden de validación | Bonificación |
|---|---:|
| Primer equipo | 200 puntos |
| Segundo equipo | 175 puntos |
| Tercer equipo | 150 puntos |
| Cuarto equipo | 125 puntos |
| Quinto equipo | 100 puntos |
| Sexto equipo | 75 puntos |
| Séptimo equipo | 50 puntos |
| Octavo equipo | 25 puntos |

### Condiciones

- La posición se determinará por el momento exacto en el que cada equipo valide correctamente su palabra secreta.
- No se tendrá en cuenta únicamente el momento de finalización de la décima prueba.
- Cada equipo podrá recibir esta bonificación una única vez.
- La bonificación se añadirá automáticamente a la puntuación acumulada.
- No podrán existir dos equipos con la misma posición en el orden de validación.
- Si participan menos de ocho equipos, se mantendrá la misma escala de bonificaciones.
- El registro del orden de finalización deberá realizarse de forma centralizada.
- La puntuación y el tiempo no podrán modificarse desde los dispositivos de los participantes.

---

# 12. FINALIZACIÓN DE LA ACTIVIDAD

Cuando un equipo valide correctamente su palabra secreta:

- Se registrará su tiempo total de realización.
- Se registrará su posición en el orden de finalización.
- Se asignará la bonificación correspondiente.
- Se calculará su puntuación definitiva.
- Se bloqueará la modificación de sus resultados.
- Se mostrará una animación de misión completada.
- Se mostrará una pantalla con el resumen de sus resultados.

El cronómetro general continuará activo para los equipos que todavía no hayan finalizado.

### Pantalla final del equipo

Mostrará:

- Mensaje «MISIÓN COMPLETADA».
- Identificación del equipo.
- Nombre de los integrantes.
- Palabra secreta resuelta.
- Número de pruebas completadas.
- Puntuación obtenida en cada prueba.
- Puntuación acumulada de las diez pruebas.
- Posición en el orden de finalización.
- Bonificación por finalización.
- Puntuación total definitiva.
- Tiempo total empleado.

---

# 13. CLASIFICACIÓN GENERAL

El equipo ganador será aquel que consiga la mayor puntuación total al finalizar la búsqueda del tesoro.

### Cálculo de la puntuación definitiva

Puntuación total = puntuación acumulada de las diez pruebas + bonificación por orden de validación del código final.

### Criterios de clasificación

1. Mayor puntuación total.
2. Menor tiempo total de realización en caso de igualdad de puntos.

Ser el primer equipo en finalizar no garantizará ganar la competición.

### Ejemplo

| Equipo | Puntos en pruebas | Orden de llegada | Bonificación | Total |
|---|---:|---:|---:|---:|
| Equipo 01 | 1.750 | 1.º | 200 | 1.950 |
| Equipo 02 | 1.850 | 2.º | 175 | 2.025 |
| Equipo 03 | 1.900 | 3.º | 150 | 2.050 |

En este ejemplo, el equipo 03 será el ganador por haber conseguido la mayor puntuación total, aunque haya finalizado en tercera posición.

### Desempate

Si dos equipos obtienen exactamente la misma puntuación total, ganará el equipo que haya empleado menos tiempo desde el inicio de la competición hasta la validación correcta de su palabra secreta.

---

# 14. PANEL DE ADMINISTRACIÓN

El panel de administración estará protegido mediante una contraseña independiente.

## 14.1. Gestión de equipos

- Generación de los ocho códigos QR de identificación.
- Visualización sucesiva de los códigos QR.
- Identificación de equipos registrados.
- Nombre de los integrantes.
- Número de equipos participantes.
- Estado de cada equipo.
- Visualización del siguiente código QR disponible.

Se requerirá al menos un equipo registrado para comenzar la competición.

## 14.2. Control de la competición por fases

El panel de administración se adaptará a la fase actual de la competición:

- **Pendiente (registro secuencial)**: muestra el código QR del primer equipo no registrado, el contador de equipos registrados y el botón «EMPEZAR COMPETICIÓN» («Iniciar partida»), que solo se habilitará con al menos un equipo registrado.
- **En curso**: muestra únicamente el botón «FINALIZAR COMPETICIÓN» («Finalizar partida»), el cronómetro general y el estado de la competición.
- **Finalizada**: muestra directamente la clasificación general.

Además, se mostrará:

- Cronómetro general.
- Estado de la competición.
- Equipos activos.
- Equipos pendientes de finalizar.
- Equipos que han completado la actividad.
- Tiempo empleado por cada equipo.

## 14.3. Seguimiento en tiempo real

Para cada equipo se mostrará:

- Identificación.
- Integrantes.
- Prueba actual.
- Recorrido asignado.
- Pruebas completadas.
- Pruebas pendientes.
- Puntuación de cada prueba.
- Puntuación acumulada.
- Intentos realizados.
- Penalizaciones aplicadas.
- Letras conseguidas.
- Palabra secreta asignada.
- Estado de validación del código final.
- Orden de finalización.
- Bonificación obtenida.
- Puntuación total.
- Tiempo empleado.

## 14.4. Configuración de pruebas

El administrador podrá configurar individualmente:

- Parámetros de cada prueba.
- Puntuaciones.
- Bonificaciones.
- Penalizaciones.
- Tiempos.
- Número de intentos.
- Niveles de dificultad.
- Ejercicios.
- Soluciones.
- Códigos QR.
- Ubicaciones.
- Pistas.

## 14.5. Configuración de recorridos

- Asignación del orden de las diez pruebas a cada equipo.
- Configuración de pistas.
- Asociación de cada pista a su código QR.
- Comprobación de que todos los recorridos incluyen las diez pruebas.
- Configuración de la ubicación de cada código QR.

## 14.6. Configuración de palabras secretas

- Palabra secreta de cada equipo.
- Asignación de letras por prueba.
- Comprobación de que cada palabra contiene diez letras.
- Comprobación de que las letras asignadas permiten formar exactamente la palabra correspondiente.
- Visualización de las soluciones.
- Configuración de las bonificaciones por orden de finalización.

## 14.7. Clasificación

El administrador dispondrá de una tabla general con:

- Posición en la clasificación.
- Equipo.
- Integrantes.
- Pruebas completadas.
- Letras obtenidas.
- Puntuación de cada prueba.
- Puntuación acumulada.
- Orden de finalización.
- Bonificación.
- Puntuación total.
- Tiempo empleado.
- Estado de finalización.

La clasificación se actualizará automáticamente.

Al finalizar la competición (manual o por tiempo), la clasificación general se mostrará directamente en el panel de administración.

---

# 15. PANEL DEL JUEZ 1

El juez 1 dispondrá de una pantalla independiente protegida mediante contraseña.

Estará destinada a la gestión de la prueba física que tenga asignada.

La asignación definitiva de la prueba se establecerá posteriormente.

### Funcionalidades

- Identificación del equipo que realiza la prueba.
- Consulta de sus integrantes.
- Comprobación de que la prueba corresponde al recorrido actual del equipo.
- Registro de resultados.
- Contadores específicos de la prueba.
- Cálculo automático de la puntuación.
- Historial de resultados.
- Corrección del último registro.
- Validación definitiva.
- Consulta de equipos que ya han completado su prueba.

Al validar la puntuación:

- Se actualizará el marcador del equipo.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista en el dispositivo del equipo.

---

# 16. PANEL DEL JUEZ 2

El juez 2 dispondrá de una pantalla independiente protegida mediante una contraseña diferente.

Estará destinada a la gestión de la otra prueba física.

La asignación definitiva se establecerá posteriormente.

### Funcionalidades

- Identificación del equipo que realiza la prueba.
- Consulta de sus integrantes.
- Comprobación de que la prueba corresponde al recorrido actual del equipo.
- Registro de resultados.
- Contadores específicos de la prueba.
- Cálculo automático de la puntuación.
- Historial de resultados.
- Corrección del último registro.
- Validación definitiva.
- Consulta de equipos que ya han completado su prueba.

Al validar la puntuación:

- Se actualizará el marcador del equipo.
- Se entregará la letra correspondiente.
- Se desbloqueará la siguiente pista en el dispositivo del equipo.

Cada juez únicamente tendrá acceso a las funciones de la prueba que tenga asignada.

---

# 17. REQUISITOS TÉCNICOS

## 17.0. Arquitectura y tecnologías

- Frontend: React, Vite y Tailwind CSS.
- Comunicación mediante API REST y JSON. La tecnología del backend y la base de datos quedan pendientes.
- Aplicación responsive, sin instalación, compatible con Android, iOS y PC.
- Cámara mediante MediaDevices API y lector QR multiplataforma (ZXing como propuesta).
- Orientación mediante Device Orientation API; solicitar permisos mediante interacción del usuario cuando el navegador lo requiera.
- HTTPS en producción. Comprobar la compatibilidad real en Android e iOS.
- Diseño aprobado: fondo #0F172A, tarjetas #1E293B, acciones #EAB308, destacados #FBBF24, texto blanco, secundario #94A3B8, éxito #22C55E y error #EF4444. Tarjetas redondeadas, icono de brújula, barra de diez segmentos y diez casillas de letras, botones táctiles grandes y cabecera ADMIN / JUEZ 1 / JUEZ 2.
- Antes del inicio, sustituir la tarjeta de pista por el mensaje ESPERANDO EL INICIO; después, mostrar únicamente la pista vigente y el botón de escaneo.

### Modo PC de desarrollo y depuración

- No utilizar cámara ni giroscopio.
- Sustituir cada escaneo por un botón CONTINUAR que simule la lectura del QR esperado. Para la identificación inicial, permitir seleccionar el equipo de prueba.
- Simular la inclinación con la posición del ratón respecto al centro de la zona de juego: centro neutro, desplazamiento proporcional en ambos ejes. Mantener el mismo motor físico y las mismas reglas del laberinto.
- Separar sesiones y resultados de depuración de los oficiales mediante controles del servidor; no habilitar la simulación en competición oficial.

### Estructura modular propuesta

- src/components: componentes reutilizables.
- src/pages: pantallas de equipo, administración y jueces.
- src/challenges: un componente independiente por prueba.
- src/services: cliente API.
- src/hooks: sincronización, cámara, orientación y cronómetros.
- src/context: sesión y estado compartido.
- src/utils, src/config y src/assets: utilidades, configuración y recursos.
- Variables públicas de Vite: VITE_API_URL, VITE_POLLING_INTERVAL=3000 y VITE_DEBUG_MODE. No incluir contraseñas ni secretos en ellas.

## 17.1. Sincronización

La aplicación deberá utilizar un sistema centralizado de almacenamiento y sincronización de datos.

Deberá permitir la comunicación entre:

- Dispositivos de los equipos.
- Panel de administración.
- Panel del juez 1.
- Panel del juez 2.

Las puntuaciones, validaciones, letras, pistas y estados deberán actualizarse automáticamente.

- Todos los perfiles consultarán la API cada 3.000 milisegundos mediante polling, sin necesidad de WebSockets.
- Enviar inmediatamente las acciones y resultados, sin esperar al siguiente ciclo de consulta.
- La API será la fuente de verdad y devolverá únicamente la información autorizada para cada perfil: estado general, hora del servidor, clasificación, progreso, pista actual, letras obtenidas, QR identificativo pendiente o evaluaciones pendientes, según corresponda.
- Evitar consultas solapadas y respuestas antiguas que sobrescriban estados nuevos. La sincronización no reiniciará minijuegos ni formularios.
- Ante desconexión, mostrar aviso, conservar el estado local y reintentar las operaciones pendientes sin duplicar resultados. Solo los resultados confirmados por la API serán oficiales.
- Conservar la sesión al recargar; la API verificará los permisos y el recorrido en cada operación.
- El cronómetro de cuenta atrás se calculará desde la hora oficial de inicio y la duración de 40 minutos, no contando las consultas.

### Endpoints propuestos (contrato definitivo pendiente)

| Método | Endpoint | Finalidad |
|---|---|---|
| POST | /api/team/identify | Identificar equipo por QR |
| POST | /api/team/validate | Validar integrantes |
| POST | /api/auth/login | Autenticar administrador o juez |
| GET | /api/sync | Sincronizar estado autorizado cada 3 segundos |
| GET | /api/ranking | Consultar clasificación |
| POST | /api/admin/start | Iniciar competición |
| POST | /api/qr/validate | Validar QR de prueba |
| POST | /api/challenges/attempt | Registrar intento y penalizaciones |
| POST | /api/challenges/result | Validar resultado digital |
| POST | /api/judge/result | Validar resultado físico |
| POST | /api/game/finish | Validar palabra y asignar bonificación |

La API deberá permitir asimismo la configuración administrativa de pruebas, pistas, recorridos y palabras. Las operaciones de escritura deberán ser idempotentes cuando corresponda.

## 17.2. Persistencia de datos

La aplicación deberá conservar:

- Identificación del equipo.
- Integrantes.
- Recorrido asignado.
- Prueba actual.
- Pruebas completadas.
- Puntuaciones.
- Intentos.
- Reintentos.
- Penalizaciones.
- Estado de las pruebas.
- Letras obtenidas.
- Tiempo de inicio.
- Tiempo de finalización.
- Bonificación final.
- Clasificación.

Cerrar o recargar la aplicación no permitirá reiniciar la competición ni eliminar penalizaciones.

## 17.3. Seguridad

- Las contraseñas de administración y jueces deberán gestionarse de forma segura.
- Las soluciones no deberán estar disponibles en el código enviado al navegador de los participantes.
- Las palabras secretas deberán almacenarse de forma protegida.
- Las puntuaciones definitivas deberán validarse mediante el sistema centralizado.
- Los participantes no podrán modificar directamente sus puntos, tiempos o recorridos.
- No se permitirá validar dos veces una misma prueba.
- No se permitirá obtener dos veces una misma letra.
- No se permitirá obtener dos veces la bonificación final.
- La asignación del orden de finalización deberá realizarse mediante una operación atómica para evitar posiciones duplicadas.

## 17.4. Cronómetro

- Duración general: 40 minutos.
- Inicio controlado por el administrador.
- Referencia temporal centralizada.
- Sincronización entre dispositivos.
- Conservación del tiempo al recargar la aplicación.
- Registro del instante exacto de validación del código final.
- Cálculo del tiempo empleado utilizando la referencia temporal centralizada.
- Al finalizar la competición (manual o por tiempo), el cronómetro se congelará en la hora de cierre.

## 17.5. Cámara y sensores

- Compatibilidad con el lector de códigos QR mediante la cámara.
- Escáner QR multiplataforma basado en `html5-qrcode` (compatible con iOS, Firefox y Chrome).
- Solicitud de los permisos necesarios.
- Compatibilidad con los sensores de movimiento del dispositivo.
- Solicitud de permisos de orientación cuando sea necesario.
- Control táctil alternativo para el laberinto en móviles sin sensores: NO permitido en competición oficial (solo como apoyo de depuración en PC, donde se utilizará el ratón).
- Utilización de HTTPS para facilitar el acceso seguro a la cámara y a los sensores.
- Compatibilidad con los navegadores móviles habituales.

---

# 18. RESUMEN DE PRUEBAS Y PUNTUACIONES

| Código | Prueba | Tipo | Puntuación máxima |
|---|---|---|---:|
| 001 | Reflejos de competición | Digital | 200 |
| 002 | Puntería de élite | Física | 200 |
| 003 | El laberinto imposible | Digital | 200 |
| 004 | Memoria extrema | Digital | 200 |
| 005 | El efecto Stroop | Digital | 200 |
| 006 | La caja fuerte | Digital | 200 |
| 007 | Apagar las luces | Digital | 200 |
| 008 | Conexión total | Física | 200 |
| 009 | El número objetivo | Digital | 200 |
| 010 | La balanza misteriosa | Digital | 200 |
| | Total de las pruebas | | 2.000 |
| | Bonificación final máxima | | 200 |
| | **TOTAL MÁXIMO** | | **2.200** |

## Resumen de bonificaciones y penalizaciones

| Prueba | Bonificación | Penalización | Espera |
|---|---|---|---|
| 001 | +20 ejecución perfecta | −15 por error | Ninguna |
| 002 | Ninguna | Ninguna adicional | Ninguna |
| 003 | +20 sin colisiones | −15 por colisión y −10 por reintento | Ninguna |
| 004 | +20 primer intento | −15 por reintento | 15 segundos |
| 005 | +20 primer intento | −15 por reintento | 15 segundos |
| 006 | +20 primer intento | −15 por reintento | 15 segundos |
| 007 | +20 sin reiniciar | −15 por reinicio | Ninguna |
| 008 | Ninguna | Ninguna adicional | Ninguna |
| 009 | +20 primer intento | −10 por reintento | Ninguna |
| 010 | +20 primer intento | −15 por fallo | Ninguna |

Este cuadro es exclusivamente informativo. No establece un sistema general de bonificaciones o penalizaciones.

---

# 19. DECISIONES ADOPTADAS (versión 1.25)

## Organización general

- **Backend**: Django 5.1 + Django REST Framework + PostgreSQL (proyecto `samatha_api`, app `src/nidhi`).
- **Control táctil alternativo en competición oficial**: NO permitido (solo en modo de depuración en PC).
- **Mínimo de equipos para iniciar**: 1.
- **Integrantes por equipo**: de 2 a 4 (variable).
- **Ubicaciones**: ver tabla al final de esta sección.
- **Pistas**: generadas y asociadas a cada ubicación.
- **Orden de las pruebas**: rotación circular aprobada (sección 6.3).
- **Pruebas físicas por juez**: juez 1 → PRUEBA 002 (Puntería); juez 2 → PRUEBA 008 (Conexión).
- **Contraseñas**: administración `admin1234` · juez 1 `juez11234` · juez 2 `juez21234`.
- **Esperas en pruebas físicas**: los equipos esperan mientras el cronómetro sigue corriendo.
- **Incorporación tras el inicio**: no permitida (no se pueden añadir equipos una vez comenzada la actividad).
- **Al finalizar la competición** (por tiempo o de forma anticipada por el administrador): la actividad finaliza, se detiene el tiempo y se muestra la clasificación general.
- **Pruebas no validadas al finalizar**: quedan sin completar y sin puntos.
- **Clasificación de equipos sin completar las 10 pruebas**: puntos acumulados hasta ese momento.
- **Clasificación de equipos sin resolver la palabra secreta**: igual que el anterior.
- **Desempate exacto en puntuación y tiempo**: piedra-papel-tijera (resolución manual).
- **Palabra secreta incorrecta**: sin pérdida de puntos; espera de 15 segundos antes de reintentar.
- **Dificultad de las palabras secretas**: validadas tal como están.

## Parámetros de pruebas

- **001**: 28 círculos distractores (12 objetivo), aparición cada 750 ms (visible 500 ms), tamaño 64 px.
- **002**: sin límite de tiempo específico; 1 intento completo (10 lanzamientos).
- **003**: reintentos ilimitados (puntuación a 0), laberinto aleatorio (generado y resoluble), sin penalización temporal entre reintentos.
- **004**: reintentos ilimitados.
- **005**: reintentos ilimitados.
- **006**: banco de 4 acertijos con solución única, cifras distintas.
- **008**: la validación se bloquea si no han participado todos los integrantes.
- **009**: banco de 4 ejercicios resolubles, diferente por equipo.
- **010**: banco de 4 ejercicios con solución única, diferente por equipo.

## Ubicaciones de las pruebas

| Prueba | Ubicación |
|---|---|
| 001 | Gimnasio |
| 002 | Pistas deportivas |
| 003 | Pabellón |
| 004 | Aula |
| 005 | Biblioteca |
| 006 | Vestuarios |
| 007 | Escaleras |
| 008 | Gimnasio |
| 009 | Cafetería |
| 010 | Patio (canasta) |

---

# 20. INSTRUCCIONES PARA LA CONTINUACIÓN DEL PROYECTO

El presente documento funcionará como prompt maestro acumulativo.

Cada nueva modificación deberá incorporarse manteniendo las condiciones previamente establecidas.

Cada prueba deberá definir, cuando corresponda:

- Código identificativo.
- Nombre.
- Tipo de habilidad.
- Objetivos.
- Ubicación.
- Supervisión.
- Materiales.
- Funcionamiento.
- Normas.
- Condiciones para superar la prueba.
- Sistema de puntuación independiente.
- Bonificaciones.
- Penalizaciones.
- Límites de tiempo.
- Número de intentos.
- Interfaz.
- Panel del juez.
- Sistema de validación.
- Solución reservada al profesorado.
- Requisitos técnicos.
- Parámetros configurables.

No deberán modificarse las condiciones previamente establecidas sin autorización expresa.

Cada modificación deberá incorporarse al prompt maestro y actualizar su número de versión.

Cuando se añadan o modifiquen pruebas, deberá recalcularse la puntuación máxima acumulada.

## ESTADO DEL PROYECTO

El desarrollo definitivo ha sido autorizado. La aplicación web completa (backend Django + frontend React) está implementada e integra todas las pruebas y funcionalidades aprobadas. Este documento sigue siendo el prompt maestro acumulativo de referencia.

## HISTORIAL DE VERSIONES

### Versión 1.25

- Definidas las tecnologías: backend Django 5.1 + DRF + PostgreSQL; frontend React + Vite + Tailwind.
- Contraseñas de paneles: administración `admin1234`, juez 1 `juez11234`, juez 2 `juez21234`.
- Control táctil alternativo: NO permitido en competición oficial (solo depuración en PC).
- Mínimo de equipos para iniciar: 1. Integrantes por equipo: de 2 a 4 (variable).
- Recorridos rotativos aprobados (sección 6.3).
- Ubicaciones y pistas de las 10 pruebas definidas (sección 19).
- Bancos de ejercicios definidos y verificados (006: 042, 594, 164, 835 · 009: 4 ejercicios · 010: 14, 39, 11, 16), diferentes por equipo.
- Parámetros menores de las pruebas 001-005 confirmados.
- Penalización por palabra secreta incorrecta: espera de 15 segundos sin pérdida de puntos.
- Desempate exacto en puntuación y tiempo: piedra-papel-tijera.
- Asignación de jueces: juez 1 → PRUEBA 002, juez 2 → PRUEBA 008.
- Comportamiento al finalizar (por tiempo o de forma anticipada por el administrador): la actividad finaliza, se detiene el tiempo y se muestra la clasificación general.
- Pruebas no validadas al finalizar: quedan sin completar y sin puntos.
- Registro secuencial de equipos mediante QR antes del inicio (el administrador muestra el QR de cada equipo por turnos).
- Panel de administración por fases: pendiente (registro) → en curso (solo finalizar) → finalizada (clasificación).
- Botón «Iniciar partida» habilitado únicamente con al menos 1 equipo registrado.
- Escáner QR multiplataforma con `html5-qrcode` (compatible con iOS, Firefox y Chrome).

### Versión 1.24

- Versión anterior: identidad de la aplicación y definición de las diez pruebas.

**FIN DEL PROMPT MAESTRO — VERSIÓN 1.25**