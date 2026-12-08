# extras

[Module](README.md) · [Source at line 2](../../../scripts/neetcode_extras.py#L2)

Build helper in <code>neetcode_extras.py</code>.

**Inputs** <code>slug</code>

**Calls** <code>methods.append</code>, <code>add</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace('.next', '-&gt;next').replace('.val', '-&gt;val').replace('ListNode ', 'ListNode* ').replace('TreeNode ', 'TreeNode* ').replace('.left', '-&gt;left').replace</code>, <code>shared</code>, <code>dict</code>, <code>java.replace('public List&lt;Integer&gt; partitionLabels(String s)', 'vector&lt;int&gt; partitionLabels(string s)').replace('List&lt;Integer&gt; parts = new ArrayList&lt;&gt;()', 'vector&lt;int&gt; parts').replace('int[] last = new int[26]', 'int last[26] = {}').replace('boolean', 'bool').replace('s.charAt(left)', 's[left]').replace('s.charAt(right)', 's[right]').replace('s.charAt(i)', 's[i]').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace('.next', '-&gt;next').replace('.val', '-&gt;val').replace('ListNode ', 'ListNode* ').replace('TreeNode ', 'TreeNode* ').replace</code>, <code>java.replace('public List&lt;Integer&gt; partitionLabels(String s)', 'vector&lt;int&gt; partitionLabels(string s)').replace('List&lt;Integer&gt; parts = new ArrayList&lt;&gt;()', 'vector&lt;int&gt; parts').replace('int[] last = new int[26]', 'int last[26] = {}').replace('boolean', 'bool').replace('s.charAt(left)', 's[left]').replace('s.charAt(right)', 's[right]').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace('.next', '-&gt;next').replace('.val', '-&gt;val').replace('ListNode ', 'ListNode* ').replace</code>, <code>java.replace('public List&lt;Integer&gt; partitionLabels(String s)', 'vector&lt;int&gt; partitionLabels(string s)').replace('List&lt;Integer&gt; parts = new ArrayList&lt;&gt;()', 'vector&lt;int&gt; parts').replace('int[] last = new int[26]', 'int last[26] = {}').replace('boolean', 'bool').replace('s.charAt(left)', 's[left]').replace</code>, <code>body.replace('boolean ', 'bool ').replace('null', 'nullptr').replace('Math.min', 'min').replace('Math.max', 'max').replace('.length', '.size()').replace('.next', '-&gt;next').replace('.val', '-&gt;val').replace</code>, <code>java.replace('public List&lt;Integer&gt; partitionLabels(String s)', 'vector&lt;int&gt; partitionLabels(string s)').replace('List&lt;Integer&gt; parts = new ArrayList&lt;&gt;()', 'vector&lt;int&gt; parts').replace('int[] last = new int[26]', 'int last[26] = {}').replace('boolean', 'bool').replace</code> (additional operations appear in the source below).

**Return expressions** <code>methods</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~python
def extras(slug):
    methods = []
    def add(name,why,java,cpp):
        methods.append(dict(name=name,explanation=why,java="class Solution {\n"+java+"\n}",cpp="class Solution {\npublic:\n"+cpp+"\n};"))
    if slug=="binary-search":
        add("Brute force · linear scan","Check each value until it matches. This uses O(n) time and O(1) extra space. Binary search uses the sorted order to discard half the remaining candidates per step.",
            """    public int search(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++)
            if (nums[i] == target) return i;
        return -1;
    }""","""    int search(vector<int>& nums, int target) {
        for (int i = 0; i < (int)nums.size(); i++)
            if (nums[i] == target) return i;
        return -1;
    }""")
    if slug=="partition-labels":
        for brute in (True,False):
            jbody = """boolean valid = true;
            for (int left = start; left <= end && valid; left++)
                for (int right = end + 1; right < s.length(); right++)
                    if (s.charAt(left) == s.charAt(right)) { valid = false; break; }""" if brute else """boolean valid = true;
            for (int i = start; i <= end && valid; i++)
                valid = last[s.charAt(i) - 'a'] <= end;"""
            pre="" if brute else """int[] last = new int[26];
        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
        """
            java="""    public List<Integer> partitionLabels(String s) {
        List<Integer> parts = new ArrayList<>();
        """+pre+"""int start = 0;
        for (int end = 0; end < s.length(); end++) {
            """+jbody+"""
            if (valid) { parts.add(end - start + 1); start = end + 1; }
        }
        return parts;
    }"""
            cpp=java.replace("public List<Integer> partitionLabels(String s)","vector<int> partitionLabels(string s)").replace("List<Integer> parts = new ArrayList<>()","vector<int> parts").replace("int[] last = new int[26]","int last[26] = {}").replace("boolean","bool").replace("s.charAt(left)","s[left]").replace("s.charAt(right)","s[right]").replace("s.charAt(i)","s[i]").replace("parts.add","parts.push_back")
            add("Brute force · test every cut" if brute else "Better · cache final occurrences",
                ("For each proposed cut, compare each character in the open partition to every character to its right. " if brute else "Cache the last occurrence of each letter. For each proposed cut, rescan the open partition for any letter whose final occurrence lies beyond the cut. ")+
                "Take the first legal cut to maximize the number of pieces. Worst-case time is "+("O(n³)" if brute else "O(n²)")+" with O(1) auxiliary space for a fixed alphabet. The linear greedy approach maintains the furthest required endpoint incrementally.",java,cpp)
    def shared(name, why, java_signature, cpp_signature, body):
        cpp = (body.replace("boolean ", "bool ").replace("null", "nullptr")
               .replace("Math.min", "min").replace("Math.max", "max")
               .replace(".length", ".size()").replace(".next", "->next")
               .replace(".val", "->val").replace("ListNode ", "ListNode* ")
               .replace("TreeNode ", "TreeNode* ").replace(".left","->left").replace(".right","->right"))
        add(name,why,"    public "+java_signature+" {\n"+body+"\n    }",
            "    "+cpp_signature+" {\n"+cpp+"\n    }")
    if slug=="container-with-most-water":
        shared("Better · skip dominated partners", "For each left wall, scan right walls from the outside inward. A right wall no taller than an earlier one has smaller width and cannot improve the area. Stop when a partner reaches the left height. O(n²) worst-case time and O(1) space. The two-pointer solution eliminates candidates on both sides in O(n).",
            "int maxArea(int[] height)", "int maxArea(vector<int>& height)", """        int best = 0;
        for (int left = 0; left < height.length; left++) {
            int tallest = 0;
            for (int right = height.length - 1; right > left; right--) {
                if (height[right] <= tallest) continue;
                tallest = height[right];
                best = Math.max(best, (right-left) * Math.min(height[left], tallest));
                if (tallest >= height[left]) break;
            }
        }
        return best;""")
    if slug=="linked-list-cycle":
        shared("Brute force · rescan the visited prefix","At step k, compare the current node by identity with the first k nodes. Revisiting any earlier node proves a cycle. The scan handles a self-loop and uses no extra storage. O(n²) time and O(1) space for n distinct reachable nodes.",
            "boolean hasCycle(ListNode head)", "bool hasCycle(ListNode* head)", """        int visited = 0;
        for (ListNode current = head; current != null; current = current.next) {
            ListNode previous = head;
            for (int i = 0; i < visited; i++) {
                if (previous == current) return true;
                previous = previous.next;
            }
            visited++;
        }
        return false;""")
    if slug=="reverse-linked-list":
        shared("Brute force · remove the tail repeatedly","Find the final node of the remaining list, disconnect it, and append it to the reversed result. O(n²) time and O(1) auxiliary space. Reversing links as you visit them reduces this to one traversal.",
            "ListNode reverseList(ListNode head)", "ListNode* reverseList(ListNode* head)", """        ListNode result = null;
        ListNode tail = null;
        while (head != null) {
            ListNode previous = null;
            ListNode node = head;
            while (node.next != null) { previous = node; node = node.next; }
            if (previous == null) head = null;
            else previous.next = null;
            if (tail == null) result = node;
            else tail.next = node;
            tail = node;
        }
        return result;""")
    if slug=="merge-two-sorted-lists":
        shared("Brute force · insert nodes individually","Insert each node from the second list into its sorted position in the first, starting each search at the head. O(m(n+m)) worst-case time, O(1) extra space. The one-pass merge remembers the frontier.",
            "ListNode mergeTwoLists(ListNode a, ListNode b)", "ListNode* mergeTwoLists(ListNode* a, ListNode* b)", """        while (b != null) {
            ListNode next = b.next;
            if (a == null || b.val <= a.val) { b.next = a; a = b; }
            else {
                ListNode p = a;
                while (p.next != null && p.next.val < b.val) p = p.next;
                b.next = p.next;
                p.next = b;
            }
            b = next;
        }
        return a;""")
    if slug=="merge-triplets-to-form-target-triplet":
        add("Brute force · enumerate witness triples","Each target coordinate needs one witness triplet. Enumerate three witnesses, allowing repetition, then check the coordinatewise maximum. O(n³) time and O(1) space. Greedy scanning tracks the three witnesses independently.",
            """    public boolean mergeTriplets(int[][] triplets, int[] target) {
        for (int[] a : triplets)
            for (int[] b : triplets)
                for (int[] c : triplets) {
                    boolean ok = true;
                    for (int i = 0; i < 3; i++)
                        if (Math.max(a[i],Math.max(b[i],c[i])) != target[i]) ok = false;
                    if (ok) return true;
                }
        return false;
    }""","""    bool mergeTriplets(vector<vector<int>>& triplets, vector<int>& target) {
        for (const auto& a : triplets)
            for (const auto& b : triplets)
                for (const auto& c : triplets) {
                    bool ok = true;
                    for (int i = 0; i < 3; i++)
                        if (max(a[i],max(b[i],c[i])) != target[i]) ok = false;
                    if (ok) return true;
                }
        return false;
    }""")
    return methods
~~~
