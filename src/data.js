import { Clock, Calendar, RotateCcw, Smartphone, Trophy, Moon } from 'lucide-react';

export const GOLDEN_RULES = [
  { icon: Clock, title: "Morning = DSA", desc: "Do LeetCode when your brain is fresh. Never push it to late night when you're tired." },
  { icon: Calendar, title: "Never skip 2 days", desc: "One day off is rest. Two days off is a habit break. Three days and you're restarting from scratch." },
  { icon: RotateCcw, title: "Revise before new", desc: "Start every session with 1 revisit problem from your review list before touching anything new." },
  { icon: Smartphone, title: "No phone during sessions", desc: "Phone in another room. 90 min of real focus beats 3 hrs of distracted studying every time." },
  { icon: Trophy, title: "Sunday contest non-negotiable", desc: "LeetCode weekly contest, every Sunday. Even if you only solve 1 problem — you showed up." },
  { icon: Moon, title: "Sleep 7–8 hours", desc: "Patterns consolidate during sleep. Grinding until 2am and sleeping 5 hrs is net negative learning." }
];

export const SCHEDULE_DAYS = [
  {
    name: "Monday", short: "Mon", type: "New problems",
    blocks: [{ label: "Revisit", color: "bg-indigo-100 text-indigo-700" }, { label: "2 new problems", color: "bg-emerald-100 text-emerald-700" }],
    timeline: [
      { time: "6:30 – 7:00", title: "Warm up", desc: "Clear your 'Due for Review' queue. Re-solve blind without hints.", dot: "bg-indigo-400", tag: "spaced repetition" },
      { time: "7:00 – 8:00", title: "New problem #1", desc: "Read carefully → name pattern → brute force → optimize → dry run → code → complexity analysis.", dot: "bg-emerald-500", tag: "current pattern group" },
      { time: "8:00 – 8:30", title: "New problem #2", desc: "Same pattern as #1. If stuck at 20 min, watch NeetCode then rewrite blind.", dot: "bg-emerald-500", tag: "current pattern group" }
    ]
  },
  {
    name: "Tuesday", short: "Tue", type: "New + theory",
    blocks: [{ label: "Revisit", color: "bg-indigo-100 text-indigo-700" }, { label: "2 new problems", color: "bg-emerald-100 text-emerald-700" }, { label: "CS theory", color: "bg-amber-100 text-amber-800" }],
    timeline: [
      { time: "6:30 – 7:00", title: "Revisit", desc: "Clear your 'Due for Review' queue.", dot: "bg-indigo-400", tag: "spaced repetition" },
      { time: "7:00 – 8:30", title: "2 new problems", desc: "Continue current pattern group. Maintain 20-min rule strictly.", dot: "bg-emerald-500", tag: "current pattern group" },
      { time: "Evening 8:30 – 9:00", title: "CS fundamentals", desc: "30 min: OOP, OS, DBMS, or Networks. Rotate topics. Use Gate Smashers YouTube.", dot: "bg-amber-500", tag: "30 min" }
    ]
  },
  {
    name: "Wednesday", short: "Wed", type: "Deep practice",
    blocks: [{ label: "Revisit", color: "bg-indigo-100 text-indigo-700" }, { label: "2 new problems", color: "bg-emerald-100 text-emerald-700" }],
    timeline: [
      { time: "6:30 – 7:15", title: "Revisit x2", desc: "Clear your review queue. Timed — 20 min max per problem.", dot: "bg-indigo-400", tag: "spaced repetition" },
      { time: "7:15 – 8:30", title: "2 new problems", desc: "Keep grinding current pattern. If you finished the group, start the next one with 3 easy warmups.", dot: "bg-emerald-500", tag: "current pattern group" }
    ]
  },
  {
    name: "Thursday", short: "Thu", type: "New + project",
    blocks: [{ label: "Revisit", color: "bg-indigo-100 text-indigo-700" }, { label: "1–2 problems", color: "bg-emerald-100 text-emerald-700" }, { label: "Project work", color: "bg-rose-100 text-rose-700" }],
    timeline: [
      { time: "6:30 – 7:00", title: "Revisit", desc: "Clear your review queue.", dot: "bg-indigo-400", tag: "spaced repetition" },
      { time: "7:00 – 8:00", title: "1–2 new problems", desc: "Lighter day. Quality over quantity. Fully understand both, don't rush.", dot: "bg-emerald-500", tag: "current pattern group" },
      { time: "Evening 1 hr", title: "Project work", desc: "Work on your GitHub project. Even 1 hour weekly adds up to a strong portfolio by October.", dot: "bg-rose-500", tag: "portfolio building" }
    ]
  },
  {
    name: "Friday", short: "Fri", type: "New + mock prep",
    blocks: [{ label: "Revisit", color: "bg-indigo-100 text-indigo-700" }, { label: "2 new problems", color: "bg-emerald-100 text-emerald-700" }, { label: "Week review", color: "bg-lime-100 text-lime-800" }],
    timeline: [
      { time: "6:30 – 7:00", title: "Revisit", desc: "Clear your review queue. Measure how fast you recognize the pattern now.", dot: "bg-indigo-400", tag: "spaced repetition" },
      { time: "7:00 – 8:30", title: "2 new problems", desc: "Try a medium you'd normally skip. Discomfort = growth. Use the 20-min rule.", dot: "bg-emerald-500", tag: "push difficulty" },
      { time: "Evening 20 min", title: "Week review", desc: "Count problems solved, patterns covered. Log it in your tracker spreadsheet.", dot: "bg-lime-500", tag: "track metrics" }
    ]
  },
  {
    name: "Saturday", short: "Sat", type: "Mock interview day",
    blocks: [{ label: "Mock interview", color: "bg-amber-100 text-amber-800" }, { label: "Project 2hrs", color: "bg-rose-100 text-rose-700" }, { label: "Light revision", color: "bg-indigo-100 text-indigo-700" }],
    timeline: [
      { time: "10:00 – 11:00", title: "Mock interview on Pramp", desc: "Book a Pramp session. Full simulation — explain your thinking, state complexity, handle questions.", dot: "bg-amber-500", tag: "pramp.com" },
      { time: "11:00 – 1:00", title: "Project work", desc: "2 focused hours on your GitHub project. Treat it like a real job task.", dot: "bg-rose-500", tag: "portfolio" },
      { time: "Evening 30 min", title: "Light revision", desc: "Scroll through your solved problems. No new problems — just absorb what you learned.", dot: "bg-indigo-400", tag: "consolidation" }
    ]
  },
  {
    name: "Sunday", short: "Sun", type: "Contest + rest",
    blocks: [{ label: "LeetCode contest", color: "bg-red-100 text-red-700" }, { label: "Review mistakes", color: "bg-amber-100 text-amber-800" }, { label: "REST", color: "bg-slate-100 text-slate-700" }],
    timeline: [
      { time: "10:30 – 12:00", title: "LeetCode weekly contest", desc: "Non-negotiable. Timed, ranked, real pressure. Even finishing 1 problem is a win. Your rating will grow over months.", dot: "bg-red-500", tag: "[leetcode.com/contest](https://leetcode.com/contest)" },
      { time: "12:00 – 12:45", title: "Contest post-mortem", desc: "Read editorial for problems you couldn't solve. Understand the pattern.", dot: "bg-amber-500", tag: "learning moment" },
      { time: "Rest of day", title: "Full rest", desc: "No LeetCode. Walk, sleep, eat well. Your brain consolidates patterns during rest.", dot: "bg-slate-400", tag: "mandatory" }
    ]
  }
];

export const PATTERNS = [
  {
    id: "two-pointer", title: "Two Pointers", hint: "Sorted array, pair/triplet sum, palindrome",
    color: "bg-blue-100 text-blue-600", bar: "bg-blue-500",
    problems: [
      { id: "two-sum-ii", name: "Two Sum II – Input Array Is Sorted", diff: "easy", url: "[https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)" },
      { id: "valid-palindrome", name: "Valid Palindrome", diff: "easy", url: "[https://leetcode.com/problems/valid-palindrome/](https://leetcode.com/problems/valid-palindrome/)" },
      { id: "3sum", name: "3Sum", diff: "medium", url: "[https://leetcode.com/problems/3sum/](https://leetcode.com/problems/3sum/)" },
      { id: "container-water", name: "Container With Most Water", diff: "medium", url: "[https://leetcode.com/problems/container-with-most-water/](https://leetcode.com/problems/container-with-most-water/)" },
      { id: "trapping-rain", name: "Trapping Rain Water", diff: "hard", url: "[https://leetcode.com/problems/trapping-rain-water/](https://leetcode.com/problems/trapping-rain-water/)" }
    ]
  },
  {
    id: "sliding-window", title: "Sliding Window", hint: "Subarray/substring, max/min window, k elements",
    color: "bg-emerald-100 text-emerald-600", bar: "bg-emerald-500",
    problems: [
      { id: "best-time-stock", name: "Best Time to Buy and Sell Stock", diff: "easy", url: "[https://leetcode.com/problems/best-time-to-buy-and-sell-stock/](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)" },
      { id: "longest-substring", name: "Longest Substring Without Repeating Characters", diff: "medium", url: "[https://leetcode.com/problems/longest-substring-without-repeating-characters/](https://leetcode.com/problems/longest-substring-without-repeating-characters/)" },
      { id: "longest-repeating", name: "Longest Repeating Character Replacement", diff: "medium", url: "[https://leetcode.com/problems/longest-repeating-character-replacement/](https://leetcode.com/problems/longest-repeating-character-replacement/)" },
      { id: "min-window-substr", name: "Minimum Window Substring", diff: "hard", url: "[https://leetcode.com/problems/minimum-window-substring/](https://leetcode.com/problems/minimum-window-substring/)" }
    ]
  },
  {
    id: "hashing", title: "Hashing & Frequency Maps", hint: "Duplicates, frequency count, 'seen before'",
    color: "bg-indigo-100 text-indigo-600", bar: "bg-indigo-500",
    problems: [
      { id: "two-sum", name: "Two Sum", diff: "easy", url: "[https://leetcode.com/problems/two-sum/](https://leetcode.com/problems/two-sum/)" },
      { id: "contains-duplicate", name: "Contains Duplicate", diff: "easy", url: "[https://leetcode.com/problems/contains-duplicate/](https://leetcode.com/problems/contains-duplicate/)" },
      { id: "valid-anagram", name: "Valid Anagram", diff: "easy", url: "[https://leetcode.com/problems/valid-anagram/](https://leetcode.com/problems/valid-anagram/)" },
      { id: "group-anagrams", name: "Group Anagrams", diff: "medium", url: "[https://leetcode.com/problems/group-anagrams/](https://leetcode.com/problems/group-anagrams/)" },
      { id: "top-k-frequent", name: "Top K Frequent Elements", diff: "medium", url: "[https://leetcode.com/problems/top-k-frequent-elements/](https://leetcode.com/problems/top-k-frequent-elements/)" }
    ]
  },
  {
    id: "binary-search", title: "Binary Search", hint: "Sorted input, find min/max, search space reduction",
    color: "bg-orange-100 text-orange-600", bar: "bg-orange-500",
    problems: [
      { id: "binary-search-easy", name: "Binary Search", diff: "easy", url: "[https://leetcode.com/problems/binary-search/](https://leetcode.com/problems/binary-search/)" },
      { id: "search-2d-matrix", name: "Search a 2D Matrix", diff: "medium", url: "[https://leetcode.com/problems/search-a-2d-matrix/](https://leetcode.com/problems/search-a-2d-matrix/)" },
      { id: "koko-eating", name: "Koko Eating Bananas", diff: "medium", url: "[https://leetcode.com/problems/koko-eating-bananas/](https://leetcode.com/problems/koko-eating-bananas/)" },
      { id: "find-min-rotated", name: "Find Minimum in Rotated Sorted Array", diff: "medium", url: "[https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)" }
    ]
  }
];

export const REVIEW_INTERVALS = [1, 3, 7, 14, 30]; 
export const MS_PER_DAY = 1000 * 60 * 60 * 24;
