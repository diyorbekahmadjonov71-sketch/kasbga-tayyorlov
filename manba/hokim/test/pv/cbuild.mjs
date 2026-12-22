import * as esbuild from "esbuild";
await esbuild.build({ entryPoints: ["test/pv/cars_entry.js"], bundle: true, outfile: "dist/cv.js", format: "iife", loader: { ".glb": "base64", ".png": "dataurl" }, logLevel: "warning", nodePaths: ["node_modules"] });
