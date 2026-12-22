import * as esbuild from "esbuild";
await esbuild.build({ entryPoints: ["test/pv/min_entry.js"], bundle: true, outfile: "dist/mv.js", format: "iife", loader: { ".glb": "base64", ".png": "dataurl" }, logLevel: "warning", nodePaths: ["node_modules"] });
