# CV Template - adrianqac.github.io

Plantilla de CV ejecutivo-tech lista para GitHub Pages.

## Estructura

- `index.html`: layout principal.
- `assets/css/main.css`: estilos (incluye modo oscuro + impresion).
- `assets/js/main.js`: render dinamico desde JSON.
- `data/profile.json`: contenido editable del CV.
- `scripts/validate.sh`: verificacion rapida del JSON.

## Personalizar

1. Edita `data/profile.json` con tus datos reales.
2. Ajusta colores y estilo en `assets/css/main.css`.
3. Si quieres mas secciones, agregalas en `index.html` y renderizalas en `assets/js/main.js`.

## Probar local

```sh
cd /home/adrianvc/Documentos/personal/adrianqac.github.io
sh scripts/validate.sh
python3 -m http.server 8000
```

Abre `http://localhost:8000`.

## Deploy en GitHub Pages

Si este repo es `adrianqac.github.io`, publicar en `main` despliega automaticamente.

```sh
git add .
git commit -m "feat: plantilla cv ejecutivo-tech"
git push origin main
```
