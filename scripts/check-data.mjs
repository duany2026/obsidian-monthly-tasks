import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source = readFileSync(new URL('../main.js', import.meta.url), 'utf8');
class File { constructor(name,text){ Object.assign(this,{name,path:name,text,extension:'md',basename:name.slice(0,-3),stat:{mtime:1}}); } }
const mock = new Proxy({TFile:File, Notice:class {}},{get:(a,k)=>a[k] || class {}});
const [Parser, View, month, group, Plugin] = new Function('require','module',source+'\nreturn [TaskParser,MonthlyView,generateMonthCalendar,groupTasksByDate,MonthlyTasksPlugin]')(()=>mock,{});
const line='- [ ] A 📅 2027-01-01';
const f=new File('Tasks 2027-01.md',''), dest=new File('Tasks 2027-02.md','## February 2027\n');
const files=[f,dest];
const vault={getMarkdownFiles:()=>files,getAbstractFileByPath:path=>files.find(x=>x.path===path),cachedRead:async x=>x.text,read:async x=>x.text,process:async(x,fn)=>{x.text=fn(x.text);}};
const p=new Parser({vault,metadataCache:{getFileCache:()=>null}},{settings:{taskFilePeriod:'month'}});
async function parse(text){f.text=text;p.invalidateFile(f);p.invalidateCache();return (await p.parseFile(f))[0];}
const original=line+'\n> first\n  - [ ] child 📅 2027-01-02\n';
let a=await parse(original);
f.text=f.text.replace('first','new');
assert.equal(await p.updateTaskNote(a,'old'),false);
assert.equal(await p.rewriteTask(a,{...a,content:'B'}),true);
assert.match(f.text,/> new/);
assert.equal(await p.rewriteTask(a,{...a,content:'C'}),false);
for(const eol of ['\n','\r\n']){
  const raw=original.replaceAll('\n',eol);
  a=await parse(raw);
  const del=await p.deleteTask(a);
  assert.ok(del.undo);assert.equal(await p.undoDelete(del.undo),true);assert.equal(f.text,raw);
  const second=await p.deleteTask(a); f.text+='changed';
  assert.equal(await p.undoDelete(second.undo),false);assert.ok(f.text.endsWith('changed'));
}
a=await parse(line+'\n> first\n'+line+'\n> second');f.text=line+'\n> second';
assert.equal(await p.deleteTask(a),false);assert.equal(await p.toggleTask(a),false);
for(const raw of ['---\ntitle: Y\n'+line,'\uFEFF---  \r\n----\r\n'+line]){
  assert.equal(await parse(raw),undefined);assert.equal(await p.createTask(f.path,'B','2027-01-01',true),false);assert.equal(f.text,raw);
}
assert.equal((await parse('---\ntitle: yaml\n---\n```\n'+line+'\n```\n'+line)).lineNumber,6);
a=await parse(line+' #work ^block\n> note');
assert.equal(await p.updateTaskSchedule(a,'2027-02-03','12:00'),true);
assert.ok(!f.text.includes('A'));assert.match(dest.text,/12:00.*2027-02-03 #work \^block\n> note/);
a=await parse(line);const prev=dest.text;
const processFile=vault.process;vault.process=async(x,cb)=>{await processFile(x,cb);if(x===dest)f.text='external';};
assert.equal(await p.updateTaskSchedule(a,'2027-02-04','12:00'),false);assert.equal(dest.text,prev);assert.equal(f.text,'external');vault.process=processFile;
a=await parse('## January 2027\n'+line+'\n> first');
assert.ok(await p.moveTask(a,{...a,startDate:'2027-01-07',dueDate:'2027-01-07'}));assert.equal((await p.parseFile(f)).length,1);assert.match(f.text,/01-07\n> first/);
await parse('');await Promise.all(['A','B','C'].map(x=>p.createTask(f.path,x,'2027-01-03',true)));assert.equal((await p.parseFile(f)).length,3);
a=await parse('text\n'+line); f.text='```\n'+line+'\n```';
assert.equal(await p.toggleTask(a),false);
a=await parse(line);f.text+='\n'+line;assert.equal(await p.deleteTask(a),false);
const feb=dest.text;
const family=original+'    - [x] nested ^sub\n  > child note\n- [ ] next 📅 2027-01-31\n';
a=await parse(family); f.text=f.text.replace('nested','changed');
assert.equal(await p.updateTaskSchedule(a,'2027-02-04','10:00'),false);assert.equal(dest.text,feb);
a=await parse(family);dest.text=feb+'\n- [ ] duplicate ^sub';assert.equal(await p.updateTaskSchedule(a,'2027-02-04','10:00'),false);assert.equal(f.text,family);
dest.text=feb.replaceAll('\n','\r\n');assert.equal(await p.updateTaskSchedule(a,'2027-02-04','10:00'),true);
assert.equal(f.text,'- [ ] next 📅 2027-01-31\n');assert.ok(dest.text.includes('> first\r\n  - [ ] child 📅 2027-01-02\r\n    - [x] nested ^sub\r\n  > child note'));
dest.text=feb;a=await parse(original);const child=(await p.parseFile(f))[1];
assert.ok(await p.updateTaskSchedule(child,'2027-02-04','10:00'));assert.ok(f.text.startsWith(line+'\n> first\n  - [ ] child'));assert.equal(dest.text,feb);
a=await parse(line);vault.process=async(x,cb)=>{await processFile(x,cb);if(x===dest)x.text='sync';};
assert.equal(await p.updateTaskSchedule(a,'2027-02-04','10:00'),false);assert.equal(f.text,line);assert.equal(dest.text,'sync');vault.process=processFile;dest.text=feb;
a=await parse(original);
const custom='* [X] [[project|custom]]  #one #two ⏰ 09:00~09:30 📅 2027-01-01 ^raw';
a=await parse(custom+'\r\n>  keep  \r\n');
assert.equal(await p.updateTaskTime(a,'23:59~23:59'),false);
assert.equal(await p.updateTaskSchedule(a,'2027-02-30','10:00'),false);
assert.equal(await p.updateTaskSchedule(a,null,'10:00'),false);
assert.ok(await p.updateTaskSchedule(a,'2027-02-01','23:59'));
assert.ok(dest.text.includes(custom.replace('09:00~09:30','23:59').replace('01-01','02-01')+'\n>  keep  '));
const annual=new File('Tasks 2027.md','## January 2027\n'+family);files.push(annual);p.plugin.settings.taskFilePeriod='year';
const parent=(await p.parseFile(annual))[0];assert.ok(await p.updateTaskSchedule(parent,'2027-02-05','11:00'));
assert.match(annual.text,/## January 2027[\s\S]*next[\s\S]*## February 2027[\s\S]*11:00[\s\S]*child[\s\S]*nested/);
assert.equal(annual.text.split('^sub').length,2);files.pop();p.plugin.settings.taskFilePeriod='month';
const adjust=View.prototype._tgAdjustRange;
assert.deepEqual(adjust(1439,1440,0,'move',true),[1439,1440]);
assert.deepEqual(adjust(1439,1440,-60,'move',true),[1379,1439]);
assert.deepEqual(adjust(1430,1439,0,'move'),[1430,1439]);
assert.deepEqual(adjust(1430,1439,60,'end'),[1430,1439]);
assert.equal(await p.moveTask(a,{...a,startDate:'2027-01-03',dueDate:'2027-01-03'}),false);
a=await parse(original);
assert.ok(await p.moveTask(a,{...a,startDate:'2027-01-03',dueDate:'2027-01-03'}));assert.ok(f.text.includes('\n  - [ ] child'));
await parse(line);await p.parseAllTasks(true);f.text=line.replace('A','fresh');
assert.ok((await p.parseAllTasks(true)).tasks.some(t=>t.content==='fresh'));
p.invalidateCache();await p.parseAllTasks();assert.equal(p.parsingPromise,null);
assert.deepEqual(View.prototype._tgParseRange('23:59'),{start:1439,end:1440,single:true,invalid:false});
assert.equal(await View.prototype.renderCalendarGrid.call({_renderCalendarGridCore:async()=>false}),false);
const long=Array.from({length:1000},(_,lineNumber)=>({lineNumber,startDate:'2027-01-01',dueDate:'2027-12-31'}));
for(const [days,last] of [[3,'01-03'],[7,'01-07'],[42,'02-11']]){
  const result=group([...long,{dueDate:'2026-12-31'}],'2027-01-01','2027-'+last);
  assert.equal(result.size,days);assert.ok([...result.values()].every(arr=>arr.length===1000));
}
for(let y=2000;y<=2100;y++)for(let m=0;m<12;m++)for(const start of [0,1]){
  const {days}=month(y,m,start);assert.equal(days[0].date.getDay(),start);
  assert.equal(days.filter(d=>d.isCurrentMonth).length,new Date(y,m+1,0).getDate());
}
globalThis.window=globalThis;
let calls=0;const plugin=Object.assign(Object.create(Plugin.prototype),{taskParser:p,refreshView:async()=>{calls++}});
for(const ms of [30,1,10,15])plugin.scheduleTaskRefresh(ms);
await new Promise(resolve=>setTimeout(resolve,45));assert.equal(calls,1);
plugin.app={vault};plugin.recentWrites=new Map();
plugin.onTaskWrite(f,f.text);plugin.onTaskWrite(f,f.text);
clearTimeout(plugin.refreshTimer);plugin.refreshTimer=null;
await plugin.onTaskFileChange(f);assert.equal(plugin.refreshTimer,null);
f.text+='\nexternal';await plugin.onTaskFileChange(f);assert.ok(plugin.refreshTimer);
assert.ok(!plugin.recentWrites.has(f.path));assert.ok(!p.fileTaskCache.has(f.path));
clearTimeout(plugin.echoTimer);clearTimeout(plugin.refreshTimer);plugin.refreshTimer=null;
plugin.unloaded=true;plugin.scheduleTaskRefresh(1);assert.equal(plugin.refreshTimer,null);
p.invalidateCache();let release;
const cached=vault.cachedRead;
vault.cachedRead=async x=>{const stale=x.text;await new Promise(r=>{release=r});return stale};
const pending=p.parseAllTasks();vault.cachedRead=cached;f.text=line.replace('A','newest');p.invalidateFile(f);release();
assert.ok((await pending).tasks.some(t=>t.content==='newest'));
console.log('PASS: data protection, archive, rollback, queue, cache, refresh, time, grouping, 2424 calendars');
