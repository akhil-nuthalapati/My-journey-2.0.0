export const platforms={
 LeetCode:"https://leetcode.com/problemset/",GitHub:"https://github.com/",GeeksforGeeks:"https://www.geeksforgeeks.org/explore",
 CodeChef:"https://www.codechef.com/practice",Codeforces:"https://codeforces.com/problemset",CodeTantra:"https://codetantra.com/",
 HackerRank:"https://www.hackerrank.com/dashboard",AtCoder:"https://atcoder.jp/contests/",CSES:"https://cses.fi/problemset/"
};
export function platformHome(button){
 return '<div class="platform-grid">'+Object.keys(platforms).map(p=>button(p,"platform",p)).join('')+'</div><section class="panel"><h2>Live lookup</h2><form id="lookup"><label>Provider<select name="provider"><option>LeetCode</option><option>GitHub</option></select></label><label>Problem slug or repository search<input name="query" required maxlength="120" placeholder="two-sum or java interview"></label><button>Search</button></form><div id="lookup-results" role="status"></div></section>'
}
