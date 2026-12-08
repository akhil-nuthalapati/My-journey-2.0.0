"""Regenerate release evidence with javac, java and g++ on PATH."""
import json, random, subprocess, tempfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
slug = 'binary-search'
methods = json.loads((root / 'public/neetcode' / (slug+'.json')).read_text('utf8'))['methods']
rng = random.Random(150)
cases = [([1],1), ([1],0), ([-4,0,3,10],10)]
for _ in range(160):
    a = sorted(rng.sample(range(-100,101),rng.randint(1,30)))
    cases.append((a,rng.choice([rng.choice(a),rng.randint(-101,101)])))
cases.sort(key=lambda case:len(case[0]))
payload=''.join(f'{len(a)} {t} '+ ' '.join(map(str,a))+'\n' for a,t in cases)
results={m['name']:{} for m in methods}
with tempfile.TemporaryDirectory() as folder:
    d=Path(folder)
    for lang in ['java','cpp']:
        classes='\n'.join(m[lang].replace('public class Solution','class Solution').replace('class Solution',f'class S{i}') for i,m in enumerate(methods))
        if lang=='java':
            checks='\n'.join(f'System.out.println(new S{i}().search(a.clone(),t));' for i in range(len(methods)))
            src='import java.util.*;\n'+classes+'\nclass Main { public static void main(String[] args){Scanner s=new Scanner(System.in);while(s.hasNextInt()){int n=s.nextInt(),t=s.nextInt();int[] a=new int[n];for(int i=0;i<n;i++)a[i]=s.nextInt();'+checks+'}}}'
            (d/'Main.java').write_text(src,'utf8')
            compile_cmd=['javac','Main.java']; run=['java','-cp','.','Main']
        else:
            checks='\n'.join(f'cout<<S{i}().search(a,t)<<endl;' for i in range(len(methods)))
            src='#include <bits/stdc++.h>\nusing namespace std;\n'+classes+'\nint main(){int n,t;while(cin>>n>>t){vector<int>a(n);for(int &x:a)cin>>x;'+checks+'}}'
            (d/'main.cpp').write_text(src,'utf8')
            compile_cmd=['g++','-std=c++14','main.cpp','-o','test.exe'];run=[str(d/'test.exe')]
        subprocess.run(compile_cmd,cwd=d,check=True)
        output=list(map(int,subprocess.check_output(run,input=payload,text=True,cwd=d).split()))
        assert len(output)==len(cases)*len(methods)
        for i,m in enumerate(methods):
            failures=[]
            for j,(a,t) in enumerate(cases):
                expected=a.index(t) if t in a else -1
                sample=dict(nums=a,target=t,expected=expected,actual=output[j*len(methods)+i])
                if j==0:first=sample
                if expected!=sample['actual']:failures.append(sample)
            results[m['name']][lang]=dict(total=len(cases),passed=len(cases)-len(failures),sample=first,failure=next(iter(failures),None))
(root/'src/data/accuracy-results.json').write_text(json.dumps({slug:results},indent=2),'utf8')
