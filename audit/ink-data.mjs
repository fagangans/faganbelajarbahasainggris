// Run from project root with raw UCI pendigits-orig.{tra,tes} decompressed to ../train and ../test.
import fs from 'node:fs'
import {raster} from '../src/utils/inkRaster.js'
for(const file of ['train','test']){
 const samples=fs.readFileSync('../'+file,'utf8').split('.SEGMENT DIGIT').slice(1).map(s=>{
  const paths=s.split('.PEN_DOWN').slice(1).map(l=>l.split('.PEN_UP')[0].trim().split(/\n/).map(row=>{
   const [x,y]=row.trim().split(/\s+/).map(Number)
   return {x,y:-y}
  }))
  return [+s.match(/"(\d)"/)[1],...raster(paths)]
 })
 fs.writeFileSync('../'+file+'.json',JSON.stringify(samples))
}
