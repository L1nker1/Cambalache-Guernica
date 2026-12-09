# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Actualizar precios desde Google Sheets

La carta local puede conservar nombres, fotos y opciones mientras los precios se mantienen en una hoja separada:

1. Creá una hoja con estas columnas exactas: `producto_id`, `opcion_id`, `precio`.
2. Para cambiar el precio base de un producto simple, dejá `opcion_id` vacío. Para pizzas y cafetería, agregá una fila por tamaño usando el ID de la opción.
3. Publicá esa pestaña como CSV y pegá su URL en `STORE_CONFIG.googleSheets.pricesCsvUrl`, en `src/config/store.config.js`.

Ejemplo:

```csv
producto_id,opcion_id,precio
emp-docena,,42000
pz-muzza,size-grande,22000
pz-muzza,size-mediana,18000
pz-muzza,size-individual,12000
bg-simple,burger-medallon,3000
```

Los precios de opciones de tamaño son importes finales; los de opciones adicionales (como un medallón extra) son recargos. Usá números enteros en pesos, por ejemplo `22000`. Los productos que no estén en la hoja conservan el precio local. Los IDs de productos y opciones están en `src/data/menu.fallback.js`.

Si la hoja no se puede leer o contiene IDs inválidos, se mantienen los precios locales y se informa el problema en la consola del navegador. La configuración existente `productsCsvUrl` sigue disponible para reemplazar el catálogo completo.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
