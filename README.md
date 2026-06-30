# Articles.com
Página web donde usuarios pueden registrarse o iniciar sesión y generar o leer ensayos. Proyecto desarrollado en React con consumo de una API Rest generada con node js y express js.

## Sobre la app
Posee opcion de inicio de sesión o registro en caso de que el usuario no tenga una cuenta. Para agilizar este paso
se puede ingresar con las siguientes credenciales para comenzar a utilizar la página:
> Email: maria@gmail.com
> Contraseña: pepe123

En el home el usuario accede a una vista previa de todos sus artículos pudiendo clickear en cualquiera para leerlo.
Una vez seleccionado el ensayo puede actualizarlo o eliminarlo si lo desea.
Solo el usuario que haya creado el artículo o el administrador podrá acceder a estas funcionalidades.

## Tecnologías utilizadas
- HTML - Maquetación del sitio web.
- CSS - Estilos para cada componente.
- JavaScript - Lógica interna y manipulación de datos.
- React - Uso de estados y funciones globales, desarrollo de interfaces dinámicas.

## Instalación
Para ejecutar el proyecto de manera local es necesario primero clonar el respositorio:
```
git clone https://github.com/mai-vr/proyecto-final-frontend.git
```
Luego, ingresar a la carpeta del archivo con:
```
cd proyecto-final-frontend
```
Despues es necesario instalar las dependencias con:
```
npm install
```
Por último ejecutar el proyecto en el navegador:
```
npm run dev
```

## Deploy
Se puede ingresar al sitio web desplyeado a través de este [link](https://articles-webpage.vercel.app/welcome)