require('esbuild').buildSync({entryPoints:[__dirname+'/lab-entry.js'],bundle:true,minify:true,outfile:__dirname+'/lab-bundle.js',legalComments:'eof',define:{'process.env.NODE_ENV':'"production"'}})
