import * as esbuild from 'esbuild';
await esbuild.build({entryPoints:['test/preview.js'],bundle:true,outfile:'test/preview.bundle.js',loader:{'.glb':'base64','.png':'dataurl'},format:'iife'});
