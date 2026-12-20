---
slug: how-my-website-works
locale: es
title: ¿Cómo funciona mi sitio web?
description: Mi nuevo sitio web usa un stack fantástico y te explico cómo funciona mi área de juegos
publishedAt: 2024/06/21
readingTime: 5
tags:
  - web
---

Mi sitio web personal es un área de juegos sobrediseñada donde trasteo, exploro nuevas tecnologías, experimento con herramientas, rompo las reglas convencionales y satisfago mi profunda curiosidad por el software web.

Mientras todavía lo tengo fresco en la memoria, quise documentar cómo funciona esta versión del sitio, las herramientas que usé para construirla y los desafíos que superé para llevarla a su estado actual.

::prose-img
---
src: /writings/how-my-website-works/website.png
label: Website
caption: Captura de pantalla del sitio web
---
::

El sitio está disponible en tres idiomas: inglés, español y portugués de Brasil (pt-BR).

## 1 - Ideas y objetivos

La mayor parte del tiempo trabajo en mi sitio por diversión y sin ningún ánimo de lucro. Sin embargo, mientras construía esta última versión, logré tener presentes algunas ideas y objetivos clave:

### 1.1 -  Reducir la fricción al escribir

Esta nueva versión de mi sitio web se construyó con la idea de poder añadir, editar y eliminar contenido directamente desde el front-end. Esto significa que todo necesita estar respaldado por una base de datos o un CMS, lo que rápidamente añade complejidad. Pero, a fin de cuentas, añadir un marcador debería ser cuestión de pegar una URL y hacer clic en guardar. Escribir una entrada de blog debería ser cuestión de teclear algo de Markdown y hacer clic en publicar.

Cualquier fricción adicional en estos procesos haría menos probable que mantuviera las cosas al día o compartiera cosas nuevas.

### 1.2 - Un área de juegos para las ideas

Quiero que mi sitio web sea un área de juegos donde pueda experimentar con seguridad con nuevas tecnologías y paquetes, incluyendo probar frameworks (como el nuevo stack de Nuxt 4), mejorar los estilos CSS con Tailwind y descubrir nuevas tecnologías y frameworks, de una forma que permita aislarlos y eliminarlos fácilmente. Este requisito hizo de Nuxt.js una elección obvia, gracias a su soporte para estrategias híbridas de renderizado de páginas: estáticas, renderizadas en el servidor o en el cliente. Más sobre esto a continuación.

### 1.3 - Rápido

La nueva versión de mi sitio web es más rápida que la anterior, gracias a la última versión de Nuxt. Esta mejora enriquece la experiencia general del usuario y garantiza que el sitio siga siendo ágil y eficiente.

## 2 - FrontEnd y BackEnd con Nuxt 4

Quería que esta versión de mi sitio reflejara mi personalidad, sobre todo porque parecía un proyecto divertido. ¿Cómo sería una 'aplicación personal' que muestre todo lo que he creado? Busqué un diseño limpio y monocromático con muchos 'huevos de pascua' para mantener las cosas interesantes.

### 2.1 - Nuxt 4

Nuxt.js es el framework de front-end que elijo. Lo aprecio especialmente por su ecosistema completo y complementario de Vue y Nuxt. El enrutador basado en el sistema de archivos ofrece una abstracción intuitiva y potente para construir la jerarquía de rutas. Nuxt.js también se beneficia de una gran comunidad que ha probado a fondo el framework, abordando casos límite y desarrollando soluciones creativas para problemas comunes de Vue, de obtención de datos y de rendimiento. Cada vez que me encuentro con un problema, acudo a las discusiones de Nuxt.js en [GitHub](https://github.com/nuxt) o a su [servidor de Discord](https://go.nuxt.com/discord). Casi siempre descubro que otros ya han dado con soluciones innovadoras a desafíos similares.

Nuxt.js además es rápido. Optimiza el rendimiento acelerando las compilaciones locales, comprimiendo automáticamente los recursos estáticos y garantizando tiempos de despliegue rápidos. Las actualizaciones periódicas del proyecto hacen que mi sitio sea cada vez más rápido con el tiempo, ¡sin coste adicional!

### 2.2 - Estilos

#### Tailwind CSS

Tailwind es mi herramienta favorita para escribir CSS... de todos los tiempos. Es increíblemente eficaz. A menudo veo debates en Twitter sobre si Tailwind es lo mejor o lo peor que ha existido, y prefiero no entrar en esa discusión. Esta es mi opinión:

Tailwind es un conjunto de herramientas que hace que todo sea genial por defecto y rápido. La magia está en su sistema de tokens y en los valores predeterminados integrados en el framework. Una vez que comprendí la semántica de Tailwind, pude dar estilo a mis etiquetas a la velocidad del pensamiento.

Tailwind ofrece todo lo que necesito desde el primer momento, pero he ido añadiendo poco a poco algo de CSS personalizado para hacer las cosas más únicas.

#### Nuxt UI

Nuxt UI es una herramienta nueva que uso desde su lanzamiento para mejorar y agilizar mis proyectos con Nuxt. Es un módulo que ofrece una colección de componentes y composables de Vue construidos con Tailwind CSS y Headless UI, diseñado para ayudarte a crear interfaces de usuario bonitas y accesibles.

Nuxt UI pretende proporcionar todo lo que necesitas para la interfaz al construir una aplicación Nuxt, incluyendo componentes, iconos, colores, modo oscuro y atajos de teclado. Es una herramienta excelente tanto para principiantes como para desarrolladores experimentados.

### 2.3 - Base de datos y despliegue

#### Vercel

El sitio está desplegado en Vercel.

### 2.4 - Escritura

#### Nuxt Studio

::prose-img
---
src: /writings/how-my-website-works/nuxt-studio.png
label: Nuxt Studio
caption: Captura de pantalla de Nuxt Studio
---
::

Nuxt Studio introduce una experiencia de edición renovada para tu sitio con Nuxt Content, con personalización ilimitada y una interfaz fácil de usar. Edita tu sitio web sin esfuerzo con nuestro editor, que recuerda a Notion y favorece una colaboración fluida entre desarrolladores y redactores. Ofrece un editor de texto enriquecido, soporte para Markdown y vista previa en vivo, para que puedas crear y editar contenido con facilidad.

### Markdown

He abandonado el uso de editores de texto enriquecido en la web. Son demasiado complejos, cada uno con sus propias abstracciones intrincadas para bloques y elementos. Para evitar otra gran reescritura pronto, busqué la solución más simple y directa para publicar contenido en mi sitio: texto plano.

El artículo que estás leyendo es un archivo Markdown guardado en el repositorio y renderizado con Nuxt Content.

¡Las concesiones son inevitables! He decidido sacrificar algunas funciones a cambio de simplicidad y velocidad. Estoy contento con mi decisión, ya que se alinea con mi objetivo de reducir la fricción al escribir.

## 3 - Cuánto cuesta todo

A menudo me preguntan cuánto cuesta mantener mi sitio web. Este es el desglose de los costes:

- Vercel: 0€
- Nuxt Studio: 0€

Total: 0€ gracias al plan gratuito de Nuxt y al plan gratuito de Vercel

## 4 - Agradecimientos

Quiero agradecer al equipo de Nuxt su arduo trabajo y su dedicación al proyecto. También quiero agradecer a la comunidad su apoyo y el haberme proporcionado las herramientas que necesitaba para construir este sitio. Quiero añadir un agradecimiento especial a [Estéban](https://x.com/soubiran_) por resolver `All` mis problemas y por inspirarme a reescribir mi sitio web.
