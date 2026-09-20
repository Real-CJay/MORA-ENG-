const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const fixture=require('./curriculum-fixture.cjs');
const context={window:{}};vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/curriculum_content_metadata.js'),'utf8'),context);
const api=context.window.MoraCurriculumContent;
const catalog=()=>({...fixture.contentSnapshot(),visibility:'admin'});
test('selectors preserve shared module identity, optional streams and unplaced modules',()=>{
 const data=catalog();api.validate(data,true);
 const s={semesterId:'sem1',departmentId:'',streamId:'',moduleKey:'math',bucket:'pastUnit',entryId:'unit_math_one'};
 assert.equal(api.resolve(data,s).unitOrPaper,'1');assert.equal(api.resolve(data,s).idPrefix,'unit_math_one');
 const shared={...s,semesterId:'sem2',departmentId:'mechanical',streamId:'mechatronics'};
 assert.equal(api.resolve(data,shared).idPrefix,api.resolve(data,s).idPrefix);
 assert.equal(api.resolve(data,{...shared,streamId:''}),null);
 data.modules.push({id:'unplaced',label:'Unplaced',status:'draft',sort_order:0});
 assert.ok(api.options(data,{...s,semesterId:'all'}).modules.some(m=>m.id==='unplaced'));
 assert.ok(!api.options(data,s).modules.some(m=>m.id==='unplaced'));
 data.units[0].label='Renamed';assert.equal(api.resolve(data,s).idPrefix,'unit_math_one');
 assert.equal(api.resolve(data,{...s,bucket:'pastPaper',entryId:'paper_math_2024'}).year,'2024 Batch A');
 data.units[0].status='archived';assert.equal(api.resolve(data,s),null);
 data.modules.find(m=>m.id==='math').status='archived';assert.equal(api.options(data,shared).entries.length,0);
});
test('metadata capability gate and malformed/duplicate keys are rejected',()=>{
 const old=fixture.identitySnapshot();api.validate(old);assert.throws(()=>api.validate(old,true),/REQUIRED/);
 for(const mutate of [d=>d.units.push({...d.units[0],id:'duplicate'}),d=>d.units[0].module_id='missing',d=>d.units[0].unit_key='1',d=>d.papers[0].paper_key='',d=>delete d.units[0].id,d=>d.visibility='published']){
  const data=catalog();mutate(data);assert.throws(()=>api.validate(data,true),/INVALID/);
 }
});
