f=require('fs');f.writeFileSync((p=f.globSync`/input/*`[0]).replace(/in/g,'out'),(''+f.readFileSync(p)).replace(/^.+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
