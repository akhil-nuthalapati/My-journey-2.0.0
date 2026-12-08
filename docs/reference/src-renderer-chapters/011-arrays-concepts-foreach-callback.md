# arrays.concepts.forEach callback

[Module](README.md) · [Source at line 143](../../../src/renderer/chapters.js#L143)

Callback supplied to arrays.concepts.forEach.

**Inputs** <code>name</code>, <code>i</code>

**Assignments** <code>arrayChapter.lessons[name]</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(name, i) => {
  arrayChapter.lessons[name] = {
    points: [arrays.points[i]],
    questions: [arrays.questions[i]],
  };
}
~~~
