Casa Liber — Correcciones web y página "100 amigos para Casa MAgMA" 

# Casa Liber — Correcciones web y página "100 amigos para Casa MAgMA" 

Nov 30, 2026 · Nacho 

## Resumen para el programador 

Son dos trabajos sobre casaliber.com.ar: unas correcciones chicas a la home (Parte A) y una página nueva, **casaliber.com.ar/100amigos** , para la campaña "100 amigos para Casa MAgMA" (Parte B). La campaña corre hasta el 6 de enero (Reyes) y es independiente del Club de Amigos. 

- **Urgente, hoy:** A1. Ocultar la sección de empresas, que hoy muestra texto interno de borrador. 

- **Para el lanzamiento (jueves 3 de diciembre):** el resto de la Parte A y la página nueva entera. 

- **Lo que necesitás de Nacho** está en el checklist del final: links de Mercado Pago, Instagram, WhatsApp, texto de la historia e imagen. 

Si el sitio está en Vercel, la página nueva va en el mismo proyecto como `/100amigos/index.html` . No hace falta un dominio ni un deploy aparte. 

## Parte A — Correcciones a la home 

Cinco cambios. El A1 es el único urgente: hoy la sección de empresas muestra texto interno de borrador, y por ahora la web se enfoca en el aportante individual. 

|#|Sección|Qué hay hoy|Qué hacer|
|---|---|---|---|
|A1|Sumá tu empresa +<br>"Por qué asociarse"|Niveles Aliado / Sostén /<br>Fundador con "Aporte a<br>definir" y una nota interna<br>de borrador|**Ocultar por ahora las dos**<br>**secciones enteras**y el link<br>"Sumá tu empresa" del menú<br>y del footer. No borrar el<br>código: comentarlo o ponerle<br>`display:none`, porque se va a<br>volver a usar cuando esté<br>definido. El foco de la web<br>pasa a ser el aportante<br>individual.|



Page 1 of 7 

Casa Liber — Correcciones web y página "100 amigos para Casa MAgMA" 

|#|Sección|Qué hay hoy|Qué hacer|
|---|---|---|---|
|A2|Arriba del todo (antes<br>del header)|Nada|Franja fina, color miel<br>(#E8A44A), texto ink:<br>**"Campaña de fin de año: 100**<br>**amigos para Casa MAgMA.**<br>**Llevamos {N} de 100. Sumate**<br>**→"**. Toda la franja linkea a<br>/100amigos. {N} sale de<br>`amigos.json`(ver Parte C).<br>Se saca el 7 de enero.|
|A3|Footer|Sin redes sociales|Agregar ícono y link de<br>Instagram (usuario: lo pasa<br>Nacho).|
|A4|`<head>`|Sin vista previa al<br>compartir|Agregar Open Graph: og:title<br>"Casa Liber — Todos los<br>vínculos importan",<br>og:description<br>"Acompañamos a mujeres y a<br>sus hijos en la salida del<br>encierro.", og:image 1200×630.<br>Es lo que se ve cuando alguien<br>manda el link por WhatsApp.|
|A5|Club de Amigos|Botón "Quiero ser<br>Amigo/a" con modal|No se toca. La campaña va por<br>separado.|



## Parte B — Página nueva: casaliber.com.ar/100amigos 

Una sola página, pensada primero para celular, porque casi todo el tráfico va a llegar desde WhatsApp. Acá abajo están los bloques en orden y los textos exactos. Lo que va entre llaves {así} es un dato variable. 

### Imágenes de la campaña 

Nacho te pasa 7 archivos. Las 6 de la serie son 1080×1350 (formato vertical 4:5); no se recortan, porque el cartel de papel rayado forma parte de cada imagen. 

Page 2 of 7 

Casa Liber — Correcciones web y página "100 amigos para Casa MAgMA" 

|Archivo|Dónde va|Cómo|
|---|---|---|
|06_aca_hay_lugar.jpg|B1 Hero|En escritorio, a la derecha<br>del título y el contador. En<br>celular, debajo del botón.<br>Bordes levemente<br>redondeados y una sombra<br>suave.|
|01_aca_jugamos.jpg,<br>02_aca_vivimos.jpg,<br>03_aca_crecemos.jpg,<br>04_aca_cuidamos.jpg|Entre B2b (el dato) y<br>B3 (los montos)|Galería de 4. En escritorio,<br>en fila; en celular, carrusel<br>horizontal que se desliza<br>con el dedo. Sin títulos ni<br>textos encima.|
|05_aca_empieza_el_dia.jpg|B5 Cómo funciona|Al lado de los tres pasos en<br>escritorio, arriba de ellos en<br>celular.|
|og_100amigos.jpg|`<head>`de<br>/100amigos|og:image (1200×630). Es la<br>vista previa al compartir por<br>WhatsApp.|



Optimizar todas a WebP (o JPG al 80%), con ancho máximo de 1080 px, y `loading="lazy"` en todas menos la del hero. Texto alternativo: "Dibujo infantil de [descripción] sobre una foto del jardín de Casa MAgMA". 

### B1. Hero 

- Antetítulo: **Campaña de fin de año · hasta el 6 de enero** Título: **100 amigos para Casa MAgMA** 

- Bajada: **En Casa MAgMA viven mamás que salieron de la cárcel con sus hijos chicos. Queremos que estas fiestas las pasen juntas, acompañadas por sus familias, y que el año que viene la casa pueda recibir a más. Para eso buscamos 100 personas que aporten todos los meses.** 

- Contador grande: **{N} de 100 amigos** , con una barra de progreso debajo. 

- Botón: **Quiero ser uno de los 100** . Baja a B3. 

### B2. La cuenta 

Un bloque destacado, corto: 

#### **100 amigos × $6.000 por mes = una casa sostenida todo el año.** 

Page 3 of 7 

Casa Liber — Correcciones web y página "100 amigos para Casa MAgMA" 

#### Debajo, en chico: **Hoy los aportes que llegan no alcanzan para cubrir el mes completo. Con 100 amigos alcanzan, y podemos acompañar a más familias.** 

### B2b. El dato 

Bloque propio, con el número muy grande y el texto debajo: 

- Número: **0** 

- Texto: **Desde 2020 acompañamos a más de 30 mujeres. Ninguna volvió a delinquir.** (Dato confirmado por el equipo.) 

- Debajo, en chico: **Así trabajamos: uno a uno, sosteniendo el vínculo entre cada mamá y sus hijos.** 

### B3. Elegí tu aporte 

#### Título: **Elegí cuánto sumar por mes** 

Tres tarjetas iguales, cada una con su botón de Mercado Pago (link de suscripción propio): 

|Tarjeta|Monto|Texto|Botón|
|---|---|---|---|
|1|$6.000 por|Sos uno de los 100.|Sumarme con|
|(destacada)|mes||$6.000|
|2|$15.000 por|Sos uno de los 100 y cubrís el lugar de|Sumarme con|
||mes|alguien que hoy no puede.|$15.000|
|3|$30.000 por|Sos uno de los 100 y sostenés la casa|Sumarme con|
||mes|por cinco.|$30.000|



Debajo de las tarjetas: **El pago se renueva solo cada mes con Mercado Pago. Podés darte de baja cuando quieras. ¿Querés aportar otro monto o por transferencia? Escribinos por WhatsApp.** ("Escribinos por WhatsApp" linkea al número de la asociación.) 

Debajo, separado de las tarjetas mensuales, un bloque más chico: 

- Título: **¿Preferís aportar una sola vez?** 

- Texto: **Para estas fiestas, también podés hacer un aporte único.** 

- Tres botones: **$20.000** · **$50.000** · **Otro monto** . Los dos primeros van a un link de pago único de Mercado Pago. "Otro monto" va a "Tu link" de Mercado Pago, donde la persona escribe el monto que quiere. Debajo, en chico, el alias de la asociación con un botón para copiar (para quien prefiere transferir) y el texto: **Si querés, avisanos por** 

#### **WhatsApp para poder agradecerte.** 

- Los aportes únicos no suman al contador de 100: el contador cuenta solo a quienes aportan todos los meses. 

Page 4 of 7 

Casa Liber — Correcciones web y página "100 amigos para Casa MAgMA" 

### B4. La historia 

- Título: **La lógica del entorno** 

- Bajada (en chico): **Luz tuvo a su hija Chiara estando presa, en plena pandemia. Pasó más de tres años entre pabellones con ella en brazos. Hoy vive en Casa MAgMA con cuatro de sus cinco hijos.** 

- Fragmento (en cita destacada): _Mamá Luz quiere hacer en un día todo lo que no pudo hacer en tres años y medio de encierro con los chicos que conviven con ella: peinarlos, jugar, bañarlos, volver a peinarlos, cocinarles el desayuno, el almuerzo, la merienda, la cena, el postre, hacer pochoclos, mirar una peli, o sus programas favoritos, jugar, enojarse, retarlos, abrazarlos. Se cansa de pensar todo lo que tiene que hacer en un día. Y le encanta._ 

- Cita de Luz, aparte y más grande: _"Nunca tuve este entorno. Entorno que te escuche, que te dé amor, que no haya gritos, que se preocupe por vos. Con cero violencia."_ 

- Link: **Leer la historia completa →** a https://medium.com/@nchampane/lal%C3%B3gica-del-entorno-f798108f5c55 

### B5. Cómo funciona 

Tres pasos numerados: 

1. **Elegís tu aporte** y pagás con Mercado Pago. 

2. **Se renueva solo** cada mes. No tenés que hacer nada más. 

3. **Te contamos cómo va la casa** , una vez por mes. 

### B6. Quiénes somos 

**Casa Liber (Asociación Civil Casa Libertad) acompaña desde 2020 a mujeres y a sus hijos en la salida del encierro. Casa MAgMA es nuestra casa convivencial: una alternativa a la prisión para madres con hijos pequeños, donde la crianza y el vínculo se sostienen.** Link: **Conocé más sobre Casa Liber →** (a la home). 

### B7. Compartir 

- Texto: **¿No podés aportar ahora? Nos ayudás igual: mandáselo a alguien que sí.** 

- Botón: **Compartir por WhatsApp** , con este mensaje precargado: _Estoy apoyando a Casa MAgMA, una casa donde mamás que salieron de la cárcel viven con sus hijos chicos. Buscan 100 amigos que aporten por mes. Mirá: casaliber.com.ar/100amigos_ 

### B8. Footer 

El mismo de la home: contacto, Instagram y "Todos los vínculos importan". 

Page 5 of 7 

Casa Liber — Correcciones web y página "100 amigos para Casa MAgMA" 

## Parte C — Especificaciones técnicas y de diseño 

### Contador (compartido entre home y /100amigos) 

Un archivo en la raíz del proyecto, `amigos.json` , que leen las dos páginas: 

```
{ "amigos": 0, "meta": 100 }
```

- Se actualiza a mano, una o dos veces por semana. Lo ideal es que Nacho pueda editarlo él mismo desde GitHub (si el proyecto está conectado a Vercel, se publica solo). 

- Si el fetch falla, que la franja y el contador no muestren el número (no mostrar "0" ni "undefined"). 

- La barra de progreso es simplemente `amigos / meta` , con tope en 100%. 

### Pagos 

- Tres links de suscripción de Mercado Pago, uno por monto, más dos links de pago único ($20.000 y $50.000). Los crea Nacho (Mercado Pago → Suscripciones → Crear plan) con nombres como "100 amigos Casa MAgMA – $6.000". 

- Tienen que ser planes distintos de los del Club de Amigos, así se puede contar quién entró por la campaña. 

- Los botones abren el link en una pestaña nueva. 

### Compartir y vista previa 

- Botón de WhatsApp: `https://wa.me/?text=` + el mensaje de B7, con URL encode. Open Graph de /100amigos: og:title "100 amigos para Casa MAgMA", og:description "Buscamos 100 personas que aporten por mes para sostener la casa donde viven mamás con sus hijos al salir de la cárcel.", og:image og_100amigos.jpg (1200×630, ya está hecha). 

### Diseño 

- Seguir la identidad de la home: paleta tierra #C4622D, verde #2D6A4F, verde oscuro #1E4A38, miel #E8A44A, crema #F7F0E6, ink #2B211B. 

- Tipografías: Quattrocento para títulos, Source Sans 3 u Open Sans para texto. El contador es el elemento central: grande, arriba, legible de un vistazo en celular. 

- Botones de pago grandes, fáciles de tocar con el pulgar. Nada de modales: cada botón va directo a Mercado Pago. 

- Fotos: nunca caras de las mamás ni de los chicos. Manos, la casa, objetos. 

Page 6 of 7 

Casa Liber — Correcciones web y página "100 amigos para Casa MAgMA" 

### Medición 

- Activar Vercel Analytics (o el que ya tengan) para ver visitas a /100amigos. 

- Opcional: agregar `?ref=` a los links que se compartan (por ejemplo `? ref=parroquias` ) para saber qué canal trae más gente. 

## Checklist antes de publicar 

Para lanzar el jueves 3 de diciembre, esto tiene que estar resuelto el miércoles. 

#### **Nacho / equipo** 

- Crear en Mercado Pago los 3 planes de suscripción ($6.000, $15.000, $30.000) y 2 links de pago único ($20.000, $50.000), más "Tu link" para otro monto, y pasarle al programador los 6 links y el alias 

- Pasar el usuario de Instagram 

- Pasar el número de WhatsApp para "otro monto o transferencia" 

- Revisar el fragmento de "La lógica del entorno" que está en B4 

- Pasarle al programador las 7 imágenes (6 de la serie + og_100amigos.jpg) 

- Confirmar con Luz que está de acuerdo con que su historia se use en la campaña 

- Las ~10 personas de equipo y comisión se suscriben antes del lanzamiento, para que el contador no arranque en 0 

#### **Programador** 

- A1 hoy 

- A2 a A4 y la página /100amigos completa 

- `amigos.json` andando y editable por Nacho 

- Probar un pago real de punta a punta desde un celular, con cada uno de los 5 links Probar que la vista previa se vea bien al mandar el link por WhatsApp 

- El 7 de enero: sacar la franja de la home 

Page 7 of 7 

