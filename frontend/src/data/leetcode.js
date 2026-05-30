const leetcodeData = [
  {
    id: 'arrays-hashing',
    title: 'Arrays & Hashing',
    questions: [
      {
        id: 'lc-4d',
        name: 'Concatenation of Array',
        difficulty: 'Easy',
        description: 'Return an array formed by concatenating the given array with itself.',
        example: 'Input: [1,2,1] → Output: [1,2,1,1,2,1]',
        url: 'https://leetcode.com/problems/concatenation-of-array/'
      },
      {
        id: 'lc-4e',
        name: 'Remove Element',
        difficulty: 'Easy',
        description: 'Remove all occurrences of a value in-place and return the new length.',
        example: 'Input: nums=[3,2,2,3], val=3 → Output: 2',
        url: 'https://leetcode.com/problems/remove-element/'
      },
      {
        id: 'lc-4f',
        name: 'Number of Good Pairs',
        difficulty: 'Easy',
        description: 'Count pairs where nums[i] == nums[j] and i < j.',
        example: 'Input: [1,2,3,1,1,3] → Output: 4',
        url: 'https://leetcode.com/problems/number-of-good-pairs/'
      },
      {
        id: 'lc-4g',
        name: 'Ransom Note',
        difficulty: 'Easy',
        description: 'Check if a ransom note can be constructed using magazine letters.',
        example: 'Input: ransomNote="aa", magazine="aab" → Output: true',
        url: 'https://leetcode.com/problems/ransom-note/'
      },
      {
        id: 'lc-4h',
        name: 'Find Lucky Integer in an Array',
        difficulty: 'Easy',
        description: 'Find an integer whose value equals its frequency.',
        example: 'Input: [2,2,3,4] → Output: 2',
        url: 'https://leetcode.com/problems/find-lucky-integer-in-an-array/'
      },
      {
        id: 'lc-4i',
        name: 'Monotonic Array',
        difficulty: 'Easy',
        description: 'Determine if the array is entirely increasing or decreasing.',
        example: 'Input: [1,2,2,3] → Output: true',
        url: 'https://leetcode.com/problems/monotonic-array/'
      },
      {
        id: 'lc-4j',
        name: 'Height Checker',
        difficulty: 'Easy',
        description: 'Count students not standing in non-decreasing height order.',
        example: 'Input: [1,1,4,2,1,3] → Output: 3',
        url: 'https://leetcode.com/problems/height-checker/'
      },
      {
        id: 'lc-4k',
        name: "Pascal's Triangle II",
        difficulty: 'Easy',
        description: 'Return the rowIndex-th row of Pascal’s Triangle.',
        example: 'Input: rowIndex=3 → Output: [1,3,3,1]',
        url: 'https://leetcode.com/problems/pascals-triangle-ii/'
      },
      {
        id: 'lc-4l',
        name: 'Destination City',
        difficulty: 'Easy',
        description: 'Find the city with no outgoing path.',
        example: 'Input: [["A","B"],["B","C"]] → Output: "C"',
        url: 'https://leetcode.com/problems/destination-city/'
      },
      {
        id: 'lc-4m',
        name: 'Largest 3-Same-Digit Number in String',
        difficulty: 'Easy',
        description: 'Find the largest substring of length 3 with identical digits.',
        example: 'Input: "6777133339" → Output: "777"',
        url: 'https://leetcode.com/problems/largest-3-same-digit-number-in-string/'
      },
      {
        id: 'lc-4n',
        name: 'Find Words That Can Be Formed by Characters',
        difficulty: 'Easy',
        description: 'Sum lengths of words that can be formed from given characters.',
        example: 'Input: words=["cat","bt","hat"], chars="atach" → Output: 6',
        url: 'https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/'
      },
      {
        id: 'lc-4o',
        name: 'Count the Number of Consistent Strings',
        difficulty: 'Easy',
        description: 'Count words containing only allowed characters.',
        example: 'Input: allowed="ab", words=["ad","bd","aaab"] → Output: 2',
        url: 'https://leetcode.com/problems/count-the-number-of-consistent-strings/'
      },
      {
        id: 'lc-4p',
        name: 'Circular Sentence',
        difficulty: 'Easy',
        description: 'Check if the last character of each word matches the first of the next.',
        example: 'Input: "leetcode exercises sound delightful" → Output: true',
        url: 'https://leetcode.com/problems/circular-sentence/'
      },
      {
        id: 'lc-4q',
        name: 'Path Crossing',
        difficulty: 'Easy',
        description: 'Check whether a path crosses itself.',
        example: 'Input: "NESWW" → Output: true',
        url: 'https://leetcode.com/problems/path-crossing/'
      },
      {
        id: 'lc-4r',
        name: 'Minimum Changes To Make Alternating Binary String',
        difficulty: 'Easy',
        description: 'Find minimum changes required for alternating binary pattern.',
        example: 'Input: "0100" → Output: 1',
        url: 'https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/'
      },
      {
        id: 'lc-4s',
        name: 'Redistribute Characters to Make All Strings Equal',
        difficulty: 'Easy',
        description: 'Check if characters can be redistributed equally among strings.',
        example: 'Input: ["abc","aabc","bc"] → Output: true',
        url: 'https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/'
      },
      {
        id: 'lc-4t',
        name: 'Longest Palindrome',
        difficulty: 'Easy',
        description: 'Find the maximum palindrome length buildable from characters.',
        example: 'Input: "abccccdd" → Output: 7',
        url: 'https://leetcode.com/problems/longest-palindrome/'
      },
      {
        id: 'lc-4u',
        name: 'Largest Substring Between Two Equal Characters',
        difficulty: 'Easy',
        description: 'Find the maximum length substring between equal characters.',
        example: 'Input: "abca" → Output: 2',
        url: 'https://leetcode.com/problems/largest-substring-between-two-equal-characters/'
      },
      {
        id: 'lc-4v',
        name: 'First Unique Character in a String',
        difficulty: 'Easy',
        description: 'Find the index of the first non-repeating character.',
        example: 'Input: "leetcode" → Output: 0',
        url: 'https://leetcode.com/problems/first-unique-character-in-a-string/'
      },
      {
        id: 'lc-4w',
        name: 'Intersection of Two Arrays',
        difficulty: 'Easy',
        description: 'Return unique common elements between two arrays.',
        example: 'Input: [1,2,2,1], [2,2] → Output: [2]',
        url: 'https://leetcode.com/problems/intersection-of-two-arrays/'
      },
      {
        id: 'lc-4x',
        name: 'Find Common Characters',
        difficulty: 'Easy',
        description: 'Find all common characters across all strings.',
        example: 'Input: ["bella","label","roller"] → Output: ["e","l","l"]',
        url: 'https://leetcode.com/problems/find-common-characters/'
      },
      {
        id: 'lc-4y',
        name: 'Number of Students Unable to Eat Lunch',
        difficulty: 'Easy',
        description: 'Simulate lunch distribution and count remaining students.',
        example: 'Input: students=[1,1,0,0], sandwiches=[0,1,0,1] → Output: 0',
        url: 'https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/'
      },
      {
        id: 'lc-4z',
        name: 'Time Needed to Buy Tickets',
        difficulty: 'Easy',
        description: 'Calculate total time for a person to finish buying tickets.',
        example: 'Input: tickets=[2,3,2], k=2 → Output: 6',
        url: 'https://leetcode.com/problems/time-needed-to-buy-tickets/'
      },

      // Medium Starts Here

      {
        id: 'lc-5a',
        name: 'Longest Common Prefix',
        difficulty: 'Easy',
        description: 'Find the longest prefix shared among all strings.',
        example: 'Input: ["flower","flow","flight"] → Output: "fl"',
        url: 'https://leetcode.com/problems/longest-common-prefix/'
      },
      {
        id: 'lc-5b',
        name: 'Majority Element',
        difficulty: 'Easy',
        description: 'Find the element appearing more than n/2 times.',
        example: 'Input: [3,2,3] → Output: 3',
        url: 'https://leetcode.com/problems/majority-element/'
      },
      {
        id: 'lc-5c',
        name: 'Design HashSet',
        difficulty: 'Easy',
        description: 'Implement a HashSet without built-in libraries.',
        example: 'Operations: add(1), contains(1) → Output: true',
        url: 'https://leetcode.com/problems/design-hashset/'
      },
      {
        id: 'lc-5d',
        name: 'Design HashMap',
        difficulty: 'Easy',
        description: 'Implement a HashMap without built-in libraries.',
        example: 'put(1,1), get(1) → Output: 1',
        url: 'https://leetcode.com/problems/design-hashmap/'
      },
      {
        id: 'lc-5e',
        name: 'Sort an Array',
        difficulty: 'Medium',
        description: 'Sort an array using efficient algorithms.',
        example: 'Input: [5,2,3,1] → Output: [1,2,3,5]',
        url: 'https://leetcode.com/problems/sort-an-array/'
      },
      {
        id: 'lc-5f',
        name: 'Sort Colors',
        difficulty: 'Medium',
        description: 'Sort an array of 0s, 1s, and 2s in-place.',
        example: 'Input: [2,0,2,1,1,0] → Output: [0,0,1,1,2,2]',
        url: 'https://leetcode.com/problems/sort-colors/'
      },
      {
        id: 'lc-5g',
        name: 'Range Sum Query 2D Immutable',
        difficulty: 'Medium',
        description: 'Efficiently calculate submatrix sums using prefix sums.',
        example: 'sumRegion(2,1,4,3) → Output: 8',
        url: 'https://leetcode.com/problems/range-sum-query-2d-immutable/'
      },
      {
        id: 'lc-5h',
        name: 'Valid Sudoku',
        difficulty: 'Medium',
        description: 'Check if a Sudoku board configuration is valid.',
        example: 'Input: valid sudoku board → Output: true',
        url: 'https://leetcode.com/problems/valid-sudoku/'
      },
      {
        id: 'lc-5i',
        name: 'Best Time to Buy And Sell Stock II',
        difficulty: 'Medium',
        description: 'Find maximum profit with multiple transactions.',
        example: 'Input: [7,1,5,3,6,4] → Output: 7',
        url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/'
      },
      {
        id: 'lc-5j',
        name: 'Majority Element II',
        difficulty: 'Medium',
        description: 'Find all elements appearing more than n/3 times.',
        example: 'Input: [3,2,3] → Output: [3]',
        url: 'https://leetcode.com/problems/majority-element-ii/'
      },
      {
        id: 'lc-5k',
        name: 'Subarray Sum Equals K',
        difficulty: 'Medium',
        description: 'Count continuous subarrays whose sum equals k.',
        example: 'Input: nums=[1,1,1], k=2 → Output: 2',
        url: 'https://leetcode.com/problems/subarray-sum-equals-k/'
      },
      {
        id: 'lc-5l',
        name: 'Special Array I',
        difficulty: 'Easy',
        description: 'Check whether adjacent elements alternate parity.',
        example: 'Input: [1,2,3] → Output: true',
        url: 'https://leetcode.com/problems/special-array-i/'
      },
      {
        id: 'lc-5m',
        name: 'Check if Array Is Sorted and Rotated',
        difficulty: 'Easy',
        description: 'Determine if array is sorted then rotated.',
        example: 'Input: [3,4,5,1,2] → Output: true',
        url: 'https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/'
      },
      {
        id: 'lc-5n',
        name: 'Divide Array Into Equal Pairs',
        difficulty: 'Easy',
        description: 'Check if array can be divided into equal pairs.',
        example: 'Input: [3,2,3,2,2,2] → Output: true',
        url: 'https://leetcode.com/problems/divide-array-into-equal-pairs/'
      },
      {
        id: 'lc-5o',
        name: 'Maximum Product Difference Between Two Pairs',
        difficulty: 'Easy',
        description: 'Find max product difference between two pairs.',
        example: 'Input: [5,6,2,7,4] → Output: 34',
        url: 'https://leetcode.com/problems/maximum-product-difference-between-two-pairs/'
      },
      {
        id: 'lc-5p',
        name: 'Maximum Score After Splitting a String',
        difficulty: 'Medium',
        description: 'Split binary string to maximize zeros left and ones right.',
        example: 'Input: "011101" → Output: 5',
        url: 'https://leetcode.com/problems/maximum-score-after-splitting-a-string/'
      },
      {
        id: 'lc-5q',
        name: 'Set Mismatch',
        difficulty: 'Easy',
        description: 'Find duplicated and missing numbers in a set.',
        example: 'Input: [1,2,2,4] → Output: [2,3]',
        url: 'https://leetcode.com/problems/set-mismatch/'
      },
      {
        id: 'lc-5r',
        name: 'Special Array with X Elements Greater than or Equal X',
        difficulty: 'Easy',
        description: 'Find x such that exactly x numbers are >= x.',
        example: 'Input: [3,5] → Output: 2',
        url: 'https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/'
      },

      // Hard Starts Here

      {
        id: 'lc-5s',
        name: 'Encode and Decode Strings',
        difficulty: 'Hard',
        description: 'Design algorithms to encode and decode string lists.',
        example: 'Input: ["neet","code"] → Output: Encoded and decoded successfully',
        url: 'https://leetcode.com/problems/encode-and-decode-strings/'
      },
      {
        id: 'lc-5t',
        name: 'Longest Consecutive Sequence',
        difficulty: 'Medium',
        description: 'Find the length of the longest consecutive sequence.',
        example: 'Input: [100,4,200,1,3,2] → Output: 4',
        url: 'https://leetcode.com/problems/longest-consecutive-sequence/'
      },
    ]
  },

  {
    id: 'binary-search',
    title: 'Binary Search',
    questions: [
      {
        id: 'lc-5',
        name: 'Binary Search',
        difficulty: 'Easy',
        description: 'Search target in sorted array using binary search.',
        example: 'Input: nums=[-1,0,3,5,9,12], target=9 → Output: 4',
        url: 'https://leetcode.com/problems/binary-search/'
      },
      {
        id: 'lc-6',
        name: 'Search a 2D Matrix',
        difficulty: 'Medium',
        description: 'Search target efficiently in sorted 2D matrix.',
        example: 'Input: matrix=[[1,3,5],[7,9,11]], target=9 → Output: true',
        url: 'https://leetcode.com/problems/search-a-2d-matrix/'
      },
      {
        id: 'lc-7',
        name: 'Find Minimum in Rotated Sorted Array',
        difficulty: 'Medium',
        description: 'Find the minimum element in rotated sorted array.',
        example: 'Input: [3,4,5,1,2] → Output: 1',
        url: 'https://leetcode.com/problems/find-min-in-rotated-sorted-array/'
      },
      {
        id: 'lc-7b',
        name: 'Search in Rotated Sorted Array',
        difficulty: 'Medium',
        description: 'Search target in rotated sorted array.',
        example: 'Input: nums=[4,5,6,7,0,1,2], target=0 → Output: 4',
        url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/'
      }
    ]
  },

  {
    id: 'sliding-window',
    title: 'Sliding Window & Two Pointers',
    questions: [
      {
        id: 'lc-8',
        name: 'Valid Palindrome',
        difficulty: 'Easy',
        description: 'Check if a string is palindrome after removing symbols.',
        example: 'Input: "A man, a plan, a canal: Panama" → Output: true',
        url: 'https://leetcode.com/problems/valid-palindrome/'
      },
      {
        id: 'lc-9',
        name: 'Two Sum II - Input Array Is Sorted',
        difficulty: 'Medium',
        description: 'Find two numbers adding up to target in sorted array.',
        example: 'Input: [2,7,11,15], target=9 → Output: [1,2]',
        url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/'
      },
      {
        id: 'lc-10',
        name: 'Best Time to Buy and Sell Stock',
        difficulty: 'Easy',
        description: 'Find maximum profit from one stock transaction.',
        example: 'Input: [7,1,5,3,6,4] → Output: 5',
        url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'
      },
      {
        id: 'lc-11',
        name: 'Longest Substring Without Repeating Characters',
        difficulty: 'Medium',
        description: 'Find longest substring without duplicate characters.',
        example: 'Input: "abcabcbb" → Output: 3',
        url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/'
      },
      {
        id: 'lc-11b',
        name: 'Minimum Window Substring',
        difficulty: 'Hard',
        description: 'Find the minimum substring containing all target chars.',
        example: 'Input: s="ADOBECODEBANC", t="ABC" → Output: "BANC"',
        url: 'https://leetcode.com/problems/minimum-window-substring/'
      }
    ]
  },

  {
    id: 'graphs',
    title: 'Graphs',
    questions: [
      {
        id: 'lc-12',
        name: 'Number of Islands',
        difficulty: 'Medium',
        description: 'Count connected groups of land in a grid.',
        example: 'Input: grid with islands → Output: number of islands',
        url: 'https://leetcode.com/problems/number-of-islands/'
      },
      {
        id: 'lc-13',
        name: 'Clone Graph',
        difficulty: 'Medium',
        description: 'Create a deep copy of a graph.',
        example: 'Input: connected graph → Output: cloned graph',
        url: 'https://leetcode.com/problems/clone-graph/'
      },
      {
        id: 'lc-13b',
        name: 'Pacific Atlantic Water Flow',
        difficulty: 'Medium',
        description: 'Find cells where water can flow to both oceans.',
        example: 'Input: heights matrix → Output: reachable coordinates',
        url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/'
      }
    ]
  },

  {
    id: 'dp',
    title: 'Dynamic Programming',
    questions: [
      {
        id: 'lc-14',
        name: 'Climbing Stairs',
        difficulty: 'Easy',
        description: 'Count ways to climb stairs taking 1 or 2 steps.',
        example: 'Input: n=3 → Output: 3',
        url: 'https://leetcode.com/problems/climbing-stairs/'
      },
      {
        id: 'lc-15',
        name: 'Min Cost Climbing Stairs',
        difficulty: 'Easy',
        description: 'Find minimum cost to reach the top.',
        example: 'Input: [10,15,20] → Output: 15',
        url: 'https://leetcode.com/problems/min-cost-climbing-stairs/'
      },
      {
        id: 'lc-15b',
        name: 'Coin Change',
        difficulty: 'Medium',
        description: 'Find minimum coins needed to make target amount.',
        example: 'Input: coins=[1,2,5], amount=11 → Output: 3',
        url: 'https://leetcode.com/problems/coin-change/'
      }
    ]
  }
];

export default leetcodeData;