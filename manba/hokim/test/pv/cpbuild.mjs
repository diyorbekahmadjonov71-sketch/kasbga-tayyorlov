import * as esbuild from "esbuild";
await esbuild.build({ entryPoints: ["test/pv/cp_entry.js"], bundle: true, outfile: "dist/cp.js", format: "iife", loader: { ".glb": "base64", ".png": "dataurl", ".json": "text" }, logLevel: "warning", nodePaths: ["node_modules"] });
