# eventArt

[Module](README.md) · [Source at line 38](../../../src/renderer/companions.js#L38)

Produces <code>dot(102,61,2)+dot(110,59,2)+dot(118,55,2)</code>.

**Inputs** <code>cue</code>

**Calls** <code>dot</code>, <code>words</code>, <code>line</code>, <code>[0,1,2].map(i=&gt;rect(113,42-i*7,18,4)).join</code>, <code>[0,1,2].map</code>, <code>rect</code>

**Return expressions** <code>dot(102,61,2)+dot(110,59,2)+dot(118,55,2)</code>, <code>words(89,23,'{ }')</code>, <code>line('M88 42q0-13 12-15-1 12-12 15')</code>, <code>[0,1,2].map(i=&gt;rect(113,42-i*7,18,4)).join('')</code>, <code>dot(84,51,5)</code>, <code>line('M12 51Q45 12 81 40T148 32')</code>, <code>rect(107,40,13,9)</code>, <code>dot(122,35,5)+dot(105,32,5)</code>, <code>line('m133 50 4 5 10-13')</code>, <code>line('M32 53q16-5 36 0')</code>, <code>rect(104,44,10,10)</code>, <code>line('M55 22h28v21h23')</code> (additional operations appear in the source below).

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function eventArt(cue){
 switch(cue){
 case 'footprints':return dot(102,61,2)+dot(110,59,2)+dot(118,55,2);
 case 'braces':return words(89,23,'{  }');
 case 'sprout':return line('M88 42q0-13 12-15-1 12-12 15');
 case 'rows':return [0,1,2].map(i=>rect(113,42-i*7,18,4)).join('');
 case 'return':return dot(84,51,5);
 case 'packet':case 'request':case 'failover':case 'shortcut':case 'beam':return line('M12 51Q45 12 81 40T148 32');
 case 'cargo':return rect(107,40,13,9);
 case 'replica':return dot(122,35,5)+dot(105,32,5);
 case 'gate':return line('m133 50 4 5 10-13');
 case 'ink':return line('M32 53q16-5 36 0');
 case 'weight':return rect(104,44,10,10);
 case 'draft':return line('M55 22h28v21h23');
 case 'span':return rect(70,32,43,9);
 case 'job':return rect(133,48,8,8);
 default:return rect(114,39,13,13)
 }
}
~~~
