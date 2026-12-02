import {mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const url='https://raw.githubusercontent.com/lukaizj/car-mod-saas/2a4cbf3b06769d7dff84bfdd3d1f445ef672be1a/public/models/bmw-m4.web.glb';
const response=await fetch(url);if(!response.ok)throw new Error(`Model download failed: ${response.status}`);
const bytes=Buffer.from(await response.arrayBuffer());
if(createHash('sha256').update(bytes).digest('hex')!=='1a072ff0aee180b1c13d60c0ae47c93e7c151240c532b60101449a651531b3e1')throw new Error('Model integrity check failed');
const json=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString());
if(!json.asset.extras.license.includes('CC-BY-4.0'))throw new Error('Attribution missing');
await mkdir('public/models',{recursive:true});await writeFile('public/models/bmw-m4.glb',bytes);console.log('BMW M4 verified: 3,886,832 bytes, CC-BY-4.0 attribution retained');
