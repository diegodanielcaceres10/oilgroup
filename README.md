# oilgroup

## Entorno local con Docker

Ejecutá `docker compose up --build` desde la raíz del repositorio.

- Frontend: `http://localhost:4007`
- API: `http://localhost:6006/local/oilgroup/api/`
- MySQL: `localhost:3006` (base `oilgroup`, usuario `oilgroup`)

La base se inicializa automáticamente con el esquema reconstruido desde las consultas del backend y un usuario local `admin` / `admin123`. Esto es exclusivamente para desarrollo: cambiá las credenciales en `.env` y reemplazá el esquema con un respaldo real si está disponible. Para credenciales locales distintas, definí `MYSQL_PASSWORD`, `MYSQL_ROOT_PASSWORD` y `SECRETJWT` en un archivo `.env` en la raíz, que no se versiona.

### Datos de prueba

El seed idempotente está en `docker/mysql/seed/001-local-development.sql` y se carga automáticamente cuando se crea la base local por primera vez (volumen vacío), después del esquema.

Si el volumen de MySQL ya existe, el seed no se vuelve a ejecutar. Con los contenedores levantados, cargalo manualmente con:

```bash
docker compose exec -T db sh -c 'mysql -u root -p"$MYSQL_ROOT_PASSWORD" oilgroup < /seed/001-local-development.sql'
```

Incluye el usuario `devseller` / `test123`, dos clientes, un proveedor, tres artículos, inventario, compras, ventas y pagos con prefijo `DEV-`.

## Content-Security-Policy

En desarrollo (`npm start`) el servidor envía la política como `Content-Security-Policy-Report-Only`: no bloquea nada y la consola del navegador informa cada violación. Recorré el login, el panel, la apertura de un PDF y la subida de un comprobante antes de pasar a producción.

En producción, el servidor que sirve la app (no está en este repositorio) debe enviar la cabecera. Empezá con `Content-Security-Policy-Report-Only`, revisá la consola y, cuando no haya violaciones, cambiá el nombre a `Content-Security-Policy`:

```text
default-src 'self'; script-src 'self' 'sha256-LMY6wYoFV9I4wWzxaq1N/dTpl4iurQktw706UCHK3vM='; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://oilgroup.com.ar; object-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
```

El hash autoriza el único script en línea que Angular agrega al `index.html` para activar la hoja de estilos diferida. Si cambia la versión de Angular, recalculalo sobre el `index.html` generado por `npm run build-prd`:

```bash
node -e "const s=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];console.log('sha256-'+require('crypto').createHash('sha256').update(s).digest('base64'))"
```
