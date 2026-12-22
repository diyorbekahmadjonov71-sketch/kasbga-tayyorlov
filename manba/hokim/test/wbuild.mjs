import * as esbuild from 'esbuild';
await esbuild.build({entryPoints:['test/wtest.js'],bundle:true,outfile:'test/wtest.bundle.js',loader:{'.glb':'base64','.png':'dataurl'},format:'iife',logLevel:'warning'});
