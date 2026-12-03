/* =========================================================
   PYTHON QUICK START · 第五章
   py-05-06
========================================================= */

import {
    paragraph,
    heading,
    code,
    practice,
    thinking,
    note,
    callout,
    concepts,
    checklist,
    diagram,
    lesson
} from "../../shared/content_blocks.js";

export const py_05_06 =         lesson(
            "py-05-06",

            "字符串算法：从 API 到真正解决问题",

            "通过简单字符串算法重新练习循环、条件、List、Set、Dictionary 和函数。",

            [

                paragraph(
                    "前面几节主要学习的是 Python 已经提供给我们的字符串能力。但真正学习编程，不能只停留在“调用方法”。"
                ),

                paragraph(
                    "我们还需要学会：面对一个问题，自己设计解决方案。字符串题就是非常适合初学者练习算法思维的一类题目。"
                ),

                callout(
                    "本节目标",
                    "不是为了刷很多 LeetCode，而是利用几个经典的简单字符串问题，把前四章学过的循环、条件、函数、List、Dictionary、Set 真正串起来。"
                ),

                /* -----------------------------------------
                   算法 1
                ----------------------------------------- */

                paragraph(
                    "第一个问题非常简单：判断一个字符串是不是回文。所谓回文，就是正着读和反着读一样，例如 level、madam。"
                ),

                code(
                    `def is_palindrome(text):

    return text == text[::-1]


print(is_palindrome("level"))
print(is_palindrome("python"))
print(is_palindrome("madam"))`,
                    "算法 1：回文字符串"
                ),

                paragraph(
                    "这个问题使用了前面刚学过的字符串切片。"
                ),

                practice(
                    "算法练习 1：回文判断",
                    "实现一个函数，判断给定字符串是否为回文。可以先使用切片完成，然后尝试不用切片。"
                ),

                /* -----------------------------------------
                   算法 2
                ----------------------------------------- */

                paragraph(
                    "第二个问题：统计一个字符串中某个字符出现了多少次。"
                ),

                code(
                    `def count_char(text, target):

    count = 0

    for char in text:

        if char == target:
            count += 1

    return count


print(count_char("banana", "a"))
print(count_char("python", "o"))`,
                    "算法 2：字符统计"
                ),

                paragraph(
                    "这个问题看起来简单，但它非常重要，因为它让我们重新练习了“遍历 + 条件 + 计数器”。"
                ),

                /* -----------------------------------------
                   算法 3
                ----------------------------------------- */

                paragraph(
                    "第三个问题：判断两个字符串是否为字母异位词（anagram）。例如 listen 和 silent，它们包含完全相同的字母，只是顺序不同。"
                ),

                code(
                    `def is_anagram(a, b):

    return sorted(a) == sorted(b)


print(is_anagram("listen", "silent"))
print(is_anagram("python", "java"))`,
                    "算法 3：字母异位词"
                ),

                paragraph(
                    "这个版本使用 sorted()，非常简洁。然后我们再用 Dictionary 自己实现一次。"
                ),

                code(
                    `def char_count(text):

    counter = {}

    for char in text:

        if char not in counter:
            counter[char] = 0

        counter[char] += 1

    return counter


def is_anagram(a, b):

    return char_count(a) == char_count(b)


print(is_anagram("listen", "silent"))
print(is_anagram("python", "java"))`,
                    "使用 Dictionary 实现"
                ),

                /* -----------------------------------------
                   算法 4
                ----------------------------------------- */

                paragraph(
                    "第四个问题：找出字符串中第一个只出现一次的字符。"
                ),

                code(
                    `def first_unique_char(text):

    counter = {}

    for char in text:
        counter[char] = counter.get(char, 0) + 1

    for char in text:

        if counter[char] == 1:
            return char

    return None


print(first_unique_char("leetcode"))
print(first_unique_char("aabbcc"))
print(first_unique_char("python"))`,
                    "算法 4：第一个不重复字符"
                ),

                paragraph(
                    "这里出现了一个非常值得学习的算法套路：先统计，再遍历。第一遍遍历负责建立信息，第二遍遍历负责根据这些信息找到答案。"
                ),

                diagram(
                    "两遍扫描思维",
                    `
<div class="ds-diagram algorithm-two-pass">

    <div class="algorithm-step">
        <span>第一次遍历</span>
        <strong>统计信息</strong>
        <small>Dictionary</small>
    </div>

    <div class="algorithm-arrow">
        →
    </div>

    <div class="algorithm-step">
        <span>第二次遍历</span>
        <strong>寻找答案</strong>
        <small>根据统计结果</small>
    </div>

</div>
                    `,
                    "先收集信息，再利用信息解决问题。"
                ),

                /* -----------------------------------------
                   算法 5
                ----------------------------------------- */

                paragraph(
                    "第五个问题：找出两个字符串的公共字符。这个问题可以使用 Set。"
                ),

                code(
                    `def common_chars(a, b):

    return set(a) & set(b)


print(common_chars("python", "phone"))
print(common_chars("abc", "xyz"))`,
                    "算法 5：公共字符"
                ),

                paragraph(
                    "这个例子很好地说明了：算法不一定需要复杂代码，关键是选择合适的数据结构。"
                ),

                /* -----------------------------------------
                   算法 6
                ----------------------------------------- */

                paragraph(
                    "再来看一个稍微经典一点的问题：最长公共前缀。"
                ),

                code(
                    `def longest_common_prefix(words):

    if not words:
        return ""

    prefix = words[0]

    for word in words[1:]:

        while not word.startswith(prefix):

            prefix = prefix[:-1]

            if not prefix:
                return ""

    return prefix


words = [
    "flower",
    "flow",
    "flight"
]

print(longest_common_prefix(words))`,
                    "算法 6：最长公共前缀"
                ),

                paragraph(
                    "这个问题开始要求我们把字符串切片、循环、条件和函数组合起来。"
                ),

                practice(
                    "算法练习 2：最长公共前缀",
                    "给定多个字符串，找出它们共同拥有的最长前缀。",
                    `words = [
    "interview",
    "internet",
    "internal"
]

# 在这里完成代码
`
                ),

                /* -----------------------------------------
                   算法 7
                ----------------------------------------- */

                paragraph(
                    "最后做一个非常适合初学者的字符串压缩问题。例如：aaabbc → a3b2c1。"
                ),

                code(
                    `def compress(text):

    if not text:
        return ""

    result = []

    count = 1

    for i in range(1, len(text)):

        if text[i] == text[i - 1]:
            count += 1

        else:
            result.append(text[i - 1] + str(count))
            count = 1

    result.append(text[-1] + str(count))

    return "".join(result)


print(compress("aaabbc"))
print(compress("aabbbaaa"))`,
                    "算法 7：字符串压缩"
                ),

                paragraph(
                    "这个题非常值得练习，因为它综合使用了：循环、索引、条件、List、字符串拼接和函数。"
                ),

                practice(
                    "算法练习 3：字符串压缩",
                    "实现字符串压缩。例如 aaabbc → a3b2c1。",
                    `text = "aaabbc"

# 在这里完成代码
`
                ),

                concepts([
                    "算法不等于复杂代码",
                    "选择合适的数据结构非常重要",
                    "计数问题经常使用 Dictionary",
                    "去重和集合关系经常使用 Set",
                    "顺序处理问题经常使用循环",
                    "先统计、再寻找答案是常见算法套路",
                    "字符串切片可以解决很多基础问题"
                ]),

                note(
                    "LeetCode 思维",
                    "从这里开始，你已经可以逐渐接触 LeetCode Easy。不要追求刷题数量，重点是学会把题目转换成：输入是什么、输出是什么、需要什么数据结构、需要几次遍历。"
                )
            ]
        );

py_05_06.outcomes = [
    "能将字符串问题拆解为输入、输出、数据结构和遍历步骤",
    "能使用字典或集合解决字符计数、去重和公共字符问题",
    "能编写最长公共前缀和连续字符压缩等基础算法"
];

export default py_05_06;
