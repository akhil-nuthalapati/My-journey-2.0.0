# capture().catch callback

[Module](README.md) · [Source at line 45](../../../scripts/capture-docs.cjs#L45)

Callback supplied to capture().catch.

**Inputs** <code>error</code>

**Calls** <code>console.error</code>

**Assignments** <code>process.exitCode</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
error=>{console.error(error);process.exitCode=1;}
~~~
