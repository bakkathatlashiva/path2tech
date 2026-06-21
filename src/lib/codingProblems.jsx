export const PROBLEMS = [
    // Beginner
    {
        id: "p1", title: "Two Sum", difficulty: "Beginner", topic: "Arrays", language: "javascript",
        description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers that add up to target.",
        examples: [{ input: "nums = [2,7,11,15], target = 9", output: "[0,1]" }],
        hints: ["Use a hash map to store seen values", "For each num, check if target-num exists in map"],
        starterCode: `function twoSum(nums, target) {
  // Your solution here
  
}

// Test
console.log(twoSum([2,7,11,15], 9)); // [0,1]
console.log(twoSum([3,2,4], 6));     // [1,2]`,
        solution: "Use a Map: for each num, check if (target - num) exists in map. If yes, return indices. Otherwise add num→index to map.",
        timeComplexity: "O(n)",
    },
    {
        id: "p2", title: "Reverse a String", difficulty: "Beginner", topic: "Strings", language: "javascript",
        description: "Write a function that reverses a string. The input string is given as an array of characters.",
        examples: [{ input: `s = ["h","e","l","l","o"]`, output: `["o","l","l","e","h"]` }],
        hints: ["Use two pointers from both ends", "Swap characters moving inward"],
        starterCode: `function reverseString(s) {
  // Your solution here
  
}

console.log(reverseString(["h","e","l","l","o"]));`,
        solution: "Two pointers: left=0, right=s.length-1. Swap and move inward.",
        timeComplexity: "O(n)",
    },
    {
        id: "p3", title: "FizzBuzz", difficulty: "Beginner", topic: "Basics", language: "javascript",
        description: "Print numbers 1 to n. For multiples of 3 print 'Fizz', multiples of 5 print 'Buzz', both print 'FizzBuzz'.",
        examples: [{ input: "n = 15", output: "1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz" }],
        hints: ["Check divisibility by 15 first", "Use modulo operator %"],
        starterCode: `function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    // Your solution here
    
  }
}

fizzBuzz(15);`,
        solution: "Check i%15==0 first, then i%3==0, then i%5==0, else print i.",
        timeComplexity: "O(n)",
    },
    {
        id: "p4", title: "Valid Parentheses", difficulty: "Intermediate", topic: "Stack", language: "javascript",
        description: "Given a string containing just '(', ')', '{', '}', '[', ']', determine if the input string is valid.",
        examples: [{ input: `"()[]{}"`, output: "true" }, { input: `"(]"`, output: "false" }],
        hints: ["Use a stack data structure", "Push opening brackets, pop and match on closing"],
        starterCode: `function isValid(s) {
  // Your solution here
  
}

console.log(isValid("()[]{}")); // true
console.log(isValid("(]"));     // false
console.log(isValid("{[]}"));   // true`,
        solution: "Stack approach: push open brackets. On close bracket, check if top of stack matches.",
        timeComplexity: "O(n)",
    },
    {
        id: "p5", title: "Binary Search", difficulty: "Intermediate", topic: "Searching", language: "javascript",
        description: "Implement binary search. Given a sorted array and target, return the index or -1.",
        examples: [{ input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" }],
        hints: ["Maintain left and right pointers", "Check mid element each iteration"],
        starterCode: `function search(nums, target) {
  // Your solution here
  
}

console.log(search([-1,0,3,5,9,12], 9));  // 4
console.log(search([-1,0,3,5,9,12], 2));  // -1`,
        solution: "left=0, right=n-1. mid=(left+right)/2. If nums[mid]==target return mid, else adjust pointers.",
        timeComplexity: "O(log n)",
    },
    {
        id: "p6", title: "Longest Substring", difficulty: "Intermediate", topic: "Strings", language: "javascript",
        description: "Find the length of the longest substring without repeating characters.",
        examples: [{ input: `"abcabcbb"`, output: "3 (abc)" }],
        hints: ["Sliding window technique", "Use a Set to track characters in window"],
        starterCode: `function lengthOfLongestSubstring(s) {
  // Your solution here
  
}

console.log(lengthOfLongestSubstring("abcabcbb")); // 3
console.log(lengthOfLongestSubstring("bbbbb"));    // 1`,
        solution: "Sliding window with Set. Expand right, shrink left when duplicate found.",
        timeComplexity: "O(n)",
    },
    {
        id: "p7", title: "Merge Sort", difficulty: "Advanced", topic: "Sorting", language: "javascript",
        description: "Implement the merge sort algorithm.",
        examples: [{ input: "[38, 27, 43, 3, 9, 82, 10]", output: "[3, 9, 10, 27, 38, 43, 82]" }],
        hints: ["Divide array into halves recursively", "Merge two sorted arrays"],
        starterCode: `function mergeSort(arr) {
  // Your solution here
  
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));`,
        solution: "Recursively split, then merge: compare elements from both halves, build sorted array.",
        timeComplexity: "O(n log n)",
    },
    {
        id: "p8", title: "HTML Portfolio Card", difficulty: "Beginner", topic: "Web Dev", language: "html",
        description: "Create a styled profile card with name, role, and a button using HTML & CSS.",
        examples: [{ input: "A card with name, role, avatar initials, and a button", output: "Styled card rendered in browser" }],
        hints: ["Use flexbox for centering", "Add box-shadow for card effect"],
        starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: Arial, sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; background: #f0f4f8; }
  /* Add your styles here */
</style>
</head>
<body>
  <!-- Build your profile card here -->
  <div class="card">
    <div class="avatar">JD</div>
    <h2>Jane Doe</h2>
    <p>Full Stack Developer</p>
    <button>Connect</button>
  </div>
</body>
</html>`,
        solution: "Use .card with border-radius, padding, box-shadow. Style avatar as circle with background color.",
        timeComplexity: "N/A",
    },
    {
        id: "p9", title: "SELECT Queries", difficulty: "Beginner", topic: "SQL", language: "sql",
        description: "Write SQL queries to filter employees earning more than 50000 and order by salary descending.",
        examples: [{ input: "Table: employees(id, name, department, salary)", output: "Employees with salary > 50000" }],
        hints: ["Use WHERE clause for filtering", "ORDER BY column DESC for descending"],
        starterCode: `-- Write your SQL query here
-- Table: employees(id, name, department, salary)

SELECT name, department, salary
FROM employees
WHERE salary > 50000
ORDER BY salary DESC;

-- Additional: Find avg salary per department
`,
        solution: "SELECT with WHERE for filtering, ORDER BY for sorting. GROUP BY department with AVG() for averages.",
        timeComplexity: "O(n)",
    },
    {
        id: "p10", title: "LRU Cache", difficulty: "Advanced", topic: "Design", language: "javascript",
        description: "Design a data structure that follows the LRU (Least Recently Used) cache constraints.",
        examples: [{ input: "capacity=2, put(1,1), put(2,2), get(1)→1, put(3,3), get(2)→-1", output: "-1 (evicted)" }],
        hints: ["Use a Map (insertion-order preserved)", "On access, delete and re-insert to move to end"],
        starterCode: `class LRUCache {
  constructor(capacity) {
    // Your implementation
    
  }
  
  get(key) {
    // Return value or -1
    
  }
  
  put(key, value) {
    // Insert or update
    
  }
}

const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
console.log(cache.get(1)); // 1
cache.put(3, 3);
console.log(cache.get(2)); // -1`,
        solution: "Use Map (ordered). On get: delete+reinsert. On put: if full, delete first entry (oldest).",
        timeComplexity: "O(1) for both get and put",
    },
];

export const TOPICS = [...new Set(PROBLEMS.map((p) => p.topic))];
export const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];
export const LANGUAGES = ["javascript", "html", "python", "sql", "c", "cpp"];