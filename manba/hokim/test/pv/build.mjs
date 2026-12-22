import * as esbuild from "esbuild";
await esbuild.build({ entryPoints: ["test/pv/entry.js"], bundle: true, outfile: "dist/pv.js", format: "iife", loader: { ".glb": "base64", ".png": "dataurl", ".css": "text", ".json": "text" }, logLevel: "warning", nodePaths: ["node_modules"] });
