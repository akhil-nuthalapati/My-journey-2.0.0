# [ ["Running Sum of 1d Array", 2], ["Range Sum Query - Immutable", 2], ["Find Pivot Index", 2], ["Product of Array Except Self", 2], ["Move Zeroes", 1], ["Remove Element", 1], ["Remove Duplicates from Sorted Array", 1], ["Merge Sorted Array", 1], ["Plus One", 0], ["Find Numbers with Even Number of Digits", 0], ["Spiral Matrix", 3], ["Transpose Matrix", 3], ["Rotate Image", 3], ].map callback

[Module](README.md) · [Source at line 35](../../../src/renderer/tracks.js#L35)

Callback supplied to [
    ["Running Sum of 1d Array", 2],
    ["Range Sum Query - Immut….

**Inputs** <code>[title, index]</code>

**Calls** <code>title.toLowerCase().replace(/ - /g, " ").replaceAll</code>, <code>title.toLowerCase().replace</code>, <code>title.toLowerCase</code>

**Return expressions** <code>{ title, index, url: "https://leetcode.com/problems/" + title.toLowerCase().replace(/ - /g, " ").replaceAll(" ", "-") +…</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
([title, index]) => ({
    title,
    index,
    url:
      "https://leetcode.com/problems/" +
      title.toLowerCase().replace(/ - /g, " ").replaceAll(" ", "-") +
      "/",
  })
~~~
