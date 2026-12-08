# shared

[Module](README.md) · [Source at line 41](../../../scripts/neetcode_extras.py#L41)

Build helper in <code>neetcode_extras.py</code>.

**Inputs** <code>name, why, java_signature, cpp_signature, body</code>

**Calls** <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace('.next', '-&gt;next').replace('.val', '-&gt;val').replace('ListNode ', 'ListNode* ').replace('TreeNode ', 'TreeNode* ').replace('.left', '-&gt;left').replace</code>, <code>add</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace('.next', '-&gt;next').replace('.val', '-&gt;val').replace('ListNode ', 'ListNode* ').replace('TreeNode ', 'TreeNode* ').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace('.next', '-&gt;next').replace('.val', '-&gt;val').replace('ListNode ', 'ListNode* ').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace('.next', '-&gt;next').replace('.val', '-&gt;val').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace('.next', '-&gt;next').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace</code>, <code>body.replace('boolean ', 'bool ').replace</code>, <code>body.replace</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~python
def shared(name, why, java_signature, cpp_signature, body):
        cpp = (body.replace("boolean ", "bool ").replace("null", "nullptr")
               .replace("Math.min", "min").replace("Math.max", "max")
               .replace(".length", ".size()").replace(".next", "->next")
               .replace(".val", "->val").replace("ListNode ", "ListNode* ")
               .replace("TreeNode ", "TreeNode* ").replace(".left","->left").replace(".right","->right"))
        add(name,why,"    public "+java_signature+" {\n"+body+"\n    }",
            "    "+cpp_signature+" {\n"+cpp+"\n    }")
~~~
