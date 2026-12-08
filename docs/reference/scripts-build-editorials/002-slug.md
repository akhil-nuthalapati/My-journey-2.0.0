# slug

[Module](README.md) · [Source at line 11](../../../scripts/build-editorials.py#L11)

Build helper in <code>build-editorials.py</code>.

**Inputs** <code>name</code>

**Calls** <code>re.sub('[^a-z0-9]+', '-', name.lower().replace("'", '')).strip</code>, <code>re.sub</code>, <code>name.lower().replace</code>, <code>name.lower</code>

**Return expressions** <code>re.sub('[^a-z0-9]+', '-', name.lower().replace("'", '')).strip('-')</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~python
def slug(name):return re.sub(r"[^a-z0-9]+","-",name.lower().replace("'","")).strip("-")
~~~
