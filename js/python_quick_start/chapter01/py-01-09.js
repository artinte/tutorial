/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-09 · 字符串索引与切片
   ---------------------------------------------------------
   本章第 9 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_09 = {
    id: "py-01-09",
    title: "字符串索引与切片",
    description:
        "理解字符串其实是一个有顺序的字符序列，掌握正索引、负索引、切片和步长，为后面的列表、元组等序列操作打下基础。",
    objectives: [
        "用正索引和负索引取出单个字符",
        "用切片取出子串，并说明「含头不含尾」",
        "用步长实现隔位取值和反转字符串",
    ],
    outcomes: [
        "使用字符串常见操作处理姓名、标题或用户输入的文本。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "前面我们已经学会了如何创建字符串，也学习了 len()、replace()、startswith()、in 等常用操作。接下来要解决一个非常重要的问题：如果一个字符串里有很多字符，我们怎样准确地取出其中某一个字符，或者取出其中的一部分？"
        },
        {
            type: "paragraph",
            text:
                "Python 提供了两种非常重要的操作：索引（index）和切片（slice）。索引可以取出一个位置上的字符，切片则可以取出一段连续的字符。"
        },
        {
            type: "callout",
            title: "这一节要掌握什么？",
            content:
                "这一节不只是记住 text[0]、text[1:4] 这样的写法，更重要的是理解 Python 是怎样给字符串中的每一个字符编号的，以及 start、stop、step 三个参数分别控制什么。"
        },
        {
            type: "heading",
            text: "字符串是有顺序的"
        },
        {
            type: "paragraph",
            text:
                "字符串不是一整块无法拆分的数据。对于 Python 来说，字符串可以看成是一串按照顺序排列的字符。例如字符串 Python 实际上包含 6 个字符：P、y、t、h、o、n。"
        },
        {
            type: "code",
            language: "python",
            title: "一个字符串包含多个字符",
            content:
                `text = "Python"

print(text)

print(len(text))`
        },
        {
            type: "paragraph",
            text:
                "len(text) 的结果是 6，因为 Python 这个字符串中一共有 6 个字符。既然这些字符是按照顺序排列的，那么我们就需要一种方法表示每个字符的位置。这个位置就是索引。"
        },
        {
            type: "heading",
            text: "什么是索引？"
        },
        {
            type: "paragraph",
            text:
                "索引可以简单理解为字符的位置编号。Python 的索引从 0 开始，而不是从 1 开始。"
        },
        {
            type: "paragraph",
            text:
                "因此，对于字符串 Python，第一个字符 P 的索引是 0，第二个字符 y 的索引是 1，第三个字符 t 的索引是 2，以此类推。"
        },
        {
            type: "code",
            language: "python",
            title: "使用索引访问字符",
            content:
                `text = "Python"

print(text[0])
print(text[1])
print(text[2])
print(text[3])
print(text[4])
print(text[5])`
        },
        {
            type: "paragraph",
            text:
                "text[0] 表示取出索引为 0 的字符，也就是第一个字符。text[1] 表示第二个字符。这里最容易出现的错误就是把索引和人的自然计数方式混在一起：人通常从第 1 个开始数，而 Python 从索引 0 开始。"
        },
        {
            type: "note",
            title: "记住这一点",
            content:
                "索引是位置编号，不是第几个。Python 的第一个字符，索引是 0。"
        },
        {
            type: "heading",
            text: "为什么索引从 0 开始？"
        },
        {
            type: "paragraph",
            text:
                "刚开始学习 Python 时，索引从 0 开始可能会觉得奇怪。你可以先把它理解成一种约定：第一个元素的位置偏移量是 0，第二个元素相对于第一个元素向后移动了 1 个位置，因此索引是 1。"
        },
        {
            type: "paragraph",
            text:
                "这个约定背后其实有很实际的理由。计算机要找一个字符，算的不是“第几个”，而是“从起点走多远”。起点就是 0 号位置，所以第一个字符的偏移量自然是 0，第二个是 1。很多语言把这个偏移量直接当成索引，于是就从 0 数起了。"
        },
        {
            type: "paragraph",
            text:
                "如果觉得抽象，可以想想楼层编号。有些建筑没有 0 层，一楼就是地面；有些建筑有地面层（0 层），二楼才是“上一层”。索引从 0 开始，等于把“地面层”算作第 0 层——它确实存在，但高度是 0。"
        },
        {
            type: "code",
            language: "python",
            title: "用索引取出每个字符",
            content:
                `text = "Python"

print(text[0])     # P
print(text[1])     # y
print(text[5])     # n

# 用 len() 配合循环，可以遍历所有位置
for i in range(len(text)):
    print(i, text[i])`
        },
        {
            type: "paragraph",
            text:
                "从这里可以推出一件很有用的事：因为索引从 0 开始，长度为 6 的字符串，最后一个字符的索引是 5，而不是 6。记住“最大索引 = 长度 - 1”，能避免一大批越界错误。"
        },
        {
            type: "heading",
            text: "负索引：从字符串末尾开始数"
        },
        {
            type: "paragraph",
            text:
                "除了从左边开始编号，Python 还提供了负索引。负索引从字符串的最后一个字符开始向前数。"
        },
        {
            type: "code",
            language: "python",
            title: "负索引",
            content:
                `text = "Python"

print(text[-1])
print(text[-2])
print(text[-3])

print(text[-6])`
        },
        {
            type: "paragraph",
            text:
                "text[-1] 表示最后一个字符，text[-2] 表示倒数第二个字符。因此，当我们只关心字符串末尾的数据时，负索引非常方便。"
        },
        {
            type: "paragraph",
            text:
                "负索引不是另一套编号，而是同一个位置换了个说法。长度为 6 的字符串里，text[-1] 和 text[5] 指的是同一个字符。可以这样换算：负索引加上长度，就是对应的正索引。-1 + 6 = 5，-6 + 6 = 0，正好对上两端。"
        },
        {
            type: "code",
            language: "python",
            title: "两种写法指的是同一个字符",
            content:
                `text = "Python"

print(text[-1] == text[5])     # True
print(text[-6] == text[0])     # True

# 提取文件扩展名时，负索引特别好用
filename = "report.pdf"
print(filename[-3:])`
        },
        {
            type: "callout",
            title: "正索引和负索引",
            content:
                "对于 Python 这个长度为 6 的字符串，正索引范围是 0 到 5，负索引范围是 -6 到 -1。最后一个字符既可以写成 text[5]，也可以写成 text[-1]。"
        },
        {
            type: "heading",
            text: "索引越界"
        },
        {
            type: "paragraph",
            text:
                "索引必须落在有效范围内。如果字符串长度是 6，那么正索引最大只能是 5。如果访问不存在的位置，Python 会产生 IndexError。"
        },
        {
            type: "code",
            language: "python",
            title: "索引越界",
            content:
                `text = "Python"

print(text[5])

# print(text[6])`
        },
        {
            type: "paragraph",
            text:
                "实际编程时，如果你不确定字符串是否足够长，可以先使用 len() 获取长度，再决定访问哪个位置。"
        },
        {
            type: "paragraph",
            text:
                "这里有一个很大的坑，也是初学者经常困惑的地方：索引越界会报错，但切片越界不会。text[6] 会抛出 IndexError，而 text[0:100] 却安安静静地返回整个字符串。原因在于两者的语义不同——索引是“我要这一个字符”，拿不到就是错误；切片是“我要这一段范围”，范围超出实际长度时，取到哪儿算哪儿更合理。"
        },
        {
            type: "code",
            language: "python",
            title: "索引会报错，切片不会",
            content:
                `text = "Python"

print(text[0:100])    # Python  ← 超出长度也不报错
print(text[10:20])    # 空字符串

# 下面这行会报错
# print(text[6])      # IndexError

print(len(text))      # 6
print(len(text[0:100]))`
        },
        {
            type: "attention",
            title: "空字符串是合法的，越界索引不是",
            content:
                "切片从越界位置开始时，返回的是空字符串，而不是报错。所以用 text[10:20] 做判断时，不能只看“有没有报错”，还要检查结果是不是空。这类“静默失败”比报错更危险，因为它不会打断程序，只会悄悄给你一个空值。"
        },
        {
            type: "heading",
            text: "什么是切片？"
        },
        {
            type: "paragraph",
            text:
                "索引解决的是“取一个字符”的问题。切片解决的是“取一段字符”的问题。"
        },
        {
            type: "paragraph",
            text:
                "切片使用一对方括号，并在里面写 start 和 stop。基本形式是 sequence[start:stop]。"
        },
        {
            type: "paragraph",
            text:
                "这里有一条必须刻在脑子里的规则：切片包含 start，但不包含 stop。text[0:3] 取到的是第 0、1、2 三个字符，第 3 个不要。所以 stop 其实标的是“停在这里，别把它拿进来”。"
        },
        {
            type: "paragraph",
            text:
                "这个规则第一次见会觉得很别扭，但它其实很实用。想一想：如果你知道起点是 0，要取 3 个字符，直接写 text[0:3] 就行——因为 3 减 0 正好等于 3。用“结束位置减开始位置”就能算出长度，这是“含头不含尾”最大的好处。如果把两头都算进去，取 3 个字符就得写 text[0:2]，反而更费脑子。"
        },
        {
            type: "code",
            language: "python",
            title: "含头不含尾",
            content:
                `text = "Python"

print(text[0:3])    # Pyt   取 0、1、2
print(text[2:5])    # tho   取 2、3、4

print(len(text[0:3]))   # 3，正好等于 3 - 0
print(len(text[2:5]))   # 3，正好等于 5 - 2`
        },
        {
            type: "paragraph",
            text:
                "可以用尺子来理解：索引标在字符之间的“缝隙”上，而不是字符中心。text[0:3] 是从第 0 个缝隙到第 3 个缝隙之间夹住的那一段，自然就覆盖了三个字符。这样想，越界和边界情况都会变得直观。"
        },
        {
            type: "animation",
            title:
                "切片：从 start 到 stop，但不包含 stop",
            duration:
                2800,
            html:
                `
                <div class="slice-animation">

                    <div class="slice-word">

                        <span>P</span>
                        <span>y</span>
                        <span>t</span>
                        <span>h</span>
                        <span>o</span>
                        <span>n</span>

                    </div>

                    <div class="slice-index">

                        <span>0</span>
                        <span>1</span>
                        <span>2</span>
                        <span>3</span>
                        <span>4</span>
                        <span>5</span>

                    </div>

                    <div class="slice-range">
                        text[1:4]
                    </div>

                    <div class="slice-result">
                        yth
                    </div>

                </div>
                `,
            css:
                `
                .slice-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 34px 20px;
                    text-align: center;
                    background: #ffffff;
                }

                .slice-word,
                .slice-index {
                    display: flex;
                    justify-content: center;
                }

                .slice-word span,
                .slice-index span {
                    width: 50px;
                    text-align: center;
                }

                .slice-word span {
                    color: #263544;
                    font-size: 25px;
                    font-weight: 600;
                }

                .slice-index {
                    margin-top: 10px;
                    color: #7b8794;
                    font-size: 13px;
                }

                .slice-word span.selected {
                    color: #3776ab;
                    transform: translateY(-4px);
                }

                .slice-range {
                    margin-top: 18px;
                    color: #3776ab;
                    font-family: Consolas, monospace;
                    font-size: 15px;
                    font-weight: 700;
                }

                .slice-result {
                    margin-top: 10px;
                    color: #263544;
                    font-size: 17px;
                    font-weight: 600;
                    opacity: 0;
                }

                .slice-result.show {
                    opacity: 1;
                }
                `,
            js:
                `
                const chars =
                    animationRoot.querySelectorAll(
                        ".slice-word span"
                    );

                const result =
                    animationRoot.querySelector(
                        ".slice-result"
                    );

                chars.forEach(
                    (char, index) => {

                        if (
                            index >= 1 &&
                            index < 4
                        ) {

                            setTimeout(
                                () => {
                                    char.classList.add(
                                        "selected"
                                    );
                                },
                                index * 300
                            );

                        }

                    }
                );

                setTimeout(
                    () => {
                        result.classList.add(
                            "show"
                        );
                    },
                    1600
                );
                `
        },
        {
            type: "code",
            language: "python",
            title: "基本切片",
            content:
                `text = "Python"

print(text[0:2])
print(text[0:4])
print(text[2:6])`
        },
        {
            type: "paragraph",
            text:
                "text[0:2] 表示从索引 0 开始，一直到索引 2 之前。因此得到的是 Py，而不是 Pyt。这里有一个非常重要的规则：start 包含，stop 不包含。"
        },
        {
            type: "note",
            title: "切片最重要的规则",
            content:
                "text[start:stop] 中，start 会被包含，stop 不会被包含。也可以把它理解成左闭右开：[start, stop)。"
        },
        {
            type: "heading",
            text: "省略 start 和 stop"
        },
        {
            type: "paragraph",
            text:
                "切片非常方便的一点是，start 和 stop 都可以省略。省略 start 表示从开头开始，省略 stop 表示一直取到结尾。"
        },
        {
            type: "code",
            language: "python",
            title: "省略切片参数",
            content:
                `text = "Python"

print(text[:3])
print(text[3:])
print(text[:])`
        },
        {
            type: "paragraph",
            text:
                "text[:3] 表示从开头取到索引 3 之前；text[3:] 表示从索引 3 一直取到字符串末尾；text[:] 则表示整个字符串。"
        },
        {
            type: "animation",
            title:
                "切片范围可以从开头或结尾开始",
            duration:
                2600,
            html:
                `
                <div class="slice-short-animation">

                    <div class="slice-short-word">

                        <span>P</span>
                        <span>y</span>
                        <span>t</span>
                        <span>h</span>
                        <span>o</span>
                        <span>n</span>

                    </div>

                    <div class="slice-short-code">
                        text[:3]
                    </div>

                    <div class="slice-short-result">
                        Pyt
                    </div>

                </div>
                `,
            css:
                `
                .slice-short-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 34px 20px;
                    text-align: center;
                    background: #ffffff;
                }

                .slice-short-word {
                    display: flex;
                    justify-content: center;
                }

                .slice-short-word span {
                    width: 50px;
                    color: #263544;
                    font-size: 25px;
                    font-weight: 600;
                }

                .slice-short-word span.active {
                    color: #3776ab;
                    transform: translateY(-4px);
                }

                .slice-short-code {
                    margin-top: 18px;
                    color: #3776ab;
                    font-family: Consolas, monospace;
                    font-weight: 700;
                }

                .slice-short-result {
                    margin-top: 9px;
                    color: #263544;
                    opacity: 0;
                }

                .slice-short-result.show {
                    opacity: 1;
                }
                `,
            js:
                `
                const chars =
                    animationRoot.querySelectorAll(
                        ".slice-short-word span"
                    );

                const result =
                    animationRoot.querySelector(
                        ".slice-short-result"
                    );

                [0, 1, 2].forEach(
                    (index) => {

                        setTimeout(
                            () => {

                                chars[index]
                                    .classList.add(
                                        "active"
                                    );

                            },
                            index * 300
                        );

                    }
                );

                setTimeout(
                    () => {
                        result.classList.add(
                            "show"
                        );
                    },
                    1300
                );
                `
        },
        {
            type: "paragraph",
            text:
                "省略参数的写法不只是省字，它表达的是一种意图。text[:3] 明确说“我要前三个字符”，比 text[0:3] 更能表明“我不关心开头在哪，反正从最前面开始”。同理 text[3:] 说的是“从第三个字符到结尾”，比手算长度写 text[3:6] 更稳——字符串变长时，这个写法依然正确。"
        },
        {
            type: "code",
            language: "python",
            title: "省略写法的实际好处",
            content:
                `filename = "report.pdf"

print(filename[:6])      # report   前 6 个
print(filename[7:])      # pdf      从第 7 个到结尾

# 换个更长的文件名，取扩展名的写法仍然有效
other = "annual-report-2026.pdf"
print(other[-3:])        # pdf
print(other[:len(other) - 4])   # 只剩主文件名

# 但用 rsplit 更清楚（后面会学）
print(filename[7:], other[-3:])`
        },
        {
            type: "paragraph",
            text:
                "text[:] 有个特别之处：它返回一个完整副本。对字符串来说看不出区别（字符串本来就不能改），但以后学列表时会发现，list[:] 常用来“复制一份再操作”，避免改动原数据。这个习惯现在可以先埋在心里。"
        },
        {
            type: "attention",
            title: "省略 stop 时别和负索引搞混",
            content:
                "text[3:] 是从 3 到结尾；text[:-1] 是从开头到倒数第二个（不含最后一个）。一个省略前面、一个省略后面，方向完全相反。看切片时先确认冒号在哪一侧，再确认剩下的那个数字是正还是负。"
        },
        {
            type: "heading",
            text: "切片的第三个参数：step"
        },
        {
            type: "paragraph",
            text:
                "切片实际上不只有 start 和 stop 两个参数。完整形式是 sequence[start:stop:step]。第三个参数 step 表示每次向前移动多少个位置。"
        },
        {
            type: "code",
            language: "python",
            title: "步长",
            content:
                `text = "Python"

print(text[::2])
print(text[1::2])
print(text[::-1])`
        },
        {
            type: "paragraph",
            text:
                "text[::2] 表示从头开始，每隔一个字符取一个。text[1::2] 表示从索引 1 开始，每隔一个字符取一个。"
        },
        {
            type: "animation",
            title:
                "step = 2：每隔一个字符取一个",
            duration:
                2600,
            html:
                `
                <div class="step-animation">

                    <div class="step-word">

                        <span>P</span>
                        <span>y</span>
                        <span>t</span>
                        <span>h</span>
                        <span>o</span>
                        <span>n</span>

                    </div>

                    <div class="step-index">

                        <span>0</span>
                        <span>1</span>
                        <span>2</span>
                        <span>3</span>
                        <span>4</span>
                        <span>5</span>

                    </div>

                    <div class="step-code">
                        text[::2]
                    </div>

                    <div class="step-result">
                        Pto
                    </div>

                </div>
                `,
            css:
                `
                .step-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 34px 20px;
                    text-align: center;
                    background: #ffffff;
                }

                .step-word,
                .step-index {
                    display: flex;
                    justify-content: center;
                }

                .step-word span,
                .step-index span {
                    width: 50px;
                    text-align: center;
                }

                .step-word span {
                    color: #263544;
                    font-size: 25px;
                    font-weight: 600;
                }

                .step-index {
                    margin-top: 10px;
                    color: #7b8794;
                    font-size: 13px;
                }

                .step-word span.active {
                    color: #3776ab;
                    transform: translateY(-4px);
                }

                .step-code {
                    margin-top: 18px;
                    color: #3776ab;
                    font-family: Consolas, monospace;
                    font-weight: 700;
                }

                .step-result {
                    margin-top: 9px;
                    color: #263544;
                    opacity: 0;
                }

                .step-result.show {
                    opacity: 1;
                }
                `,
            js:
                `
                const chars =
                    animationRoot.querySelectorAll(
                        ".step-word span"
                    );

                const indexes = [
                    0,
                    2,
                    4
                ];

                const result =
                    animationRoot.querySelector(
                        ".step-result"
                    );

                indexes.forEach(
                    (index, position) => {

                        setTimeout(
                            () => {

                                chars[index]
                                    .classList.add(
                                        "active"
                                    );

                            },
                            position * 400
                        );

                    }
                );

                setTimeout(
                    () => {
                        result.classList.add(
                            "show"
                        );
                    },
                    1500
                );
                `
        },
        {
            type: "paragraph",
            text:
                "step 还可以是负数。最常见的例子就是 text[::-1]，它表示从后向前读取字符串，因此可以非常方便地得到一个反转后的字符串。"
        },
        {
            type: "animation",
            title:
                "负步长：从后向前",
            duration:
                2600,
            html:
                `
                <div class="reverse-animation">

                    <div class="reverse-word">

                        <span>P</span>
                        <span>y</span>
                        <span>t</span>
                        <span>h</span>
                        <span>o</span>
                        <span>n</span>

                    </div>

                    <div class="reverse-code">
                        text[::-1]
                    </div>

                    <div class="reverse-result">
                        nohtyP
                    </div>

                </div>
                `,
            css:
                `
                .reverse-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 34px 20px;
                    text-align: center;
                    background: #ffffff;
                }

                .reverse-word {
                    display: flex;
                    justify-content: center;
                }

                .reverse-word span {
                    width: 50px;
                    color: #263544;
                    font-size: 25px;
                    font-weight: 600;
                }

                .reverse-word span.active {
                    color: #3776ab;
                    transform: translateY(-4px);
                }

                .reverse-code {
                    margin-top: 18px;
                    color: #3776ab;
                    font-family: Consolas, monospace;
                    font-weight: 700;
                }

                .reverse-result {
                    margin-top: 9px;
                    color: #263544;
                    font-weight: 600;
                    opacity: 0;
                }

                .reverse-result.show {
                    opacity: 1;
                }
                `,
            js:
                `
                const chars =
                    animationRoot.querySelectorAll(
                        ".reverse-word span"
                    );

                const result =
                    animationRoot.querySelector(
                        ".reverse-result"
                    );

                const order = [
                    5,
                    4,
                    3,
                    2,
                    1,
                    0
                ];

                order.forEach(
                    (index, position) => {

                        setTimeout(
                            () => {

                                chars[index]
                                    .classList.add(
                                        "active"
                                    );

                            },
                            position * 250
                        );

                    }
                );

                setTimeout(
                    () => {
                        result.classList.add(
                            "show"
                        );
                    },
                    1700
                );
                `
        },
        {
            type: "callout",
            title:
                "切片的完整形式",
            content:
                "sequence[start:stop:step]。start 决定从哪里开始，stop 决定在哪里结束（不包含 stop），step 决定每次移动多少个位置。"
        },
        {
            type: "heading",
            text: "索引和切片有什么区别？"
        },
        {
            type: "paragraph",
            text:
                "可以把索引理解成“拿一个”，把切片理解成“拿一段”。索引最终得到的是一个字符，而切片得到的是一个新的字符串。"
        },
        {
            type: "code",
            language: "python",
            title: "索引和切片",
            content:
                `text = "Python"

character = text[1]
part = text[1:4]

print(character)
print(part)`
        },
        {
            type: "concepts",
            items: [
                {
                    title: "索引",
                    description:
                        "使用一个位置编号访问单个字符，例如 text[0]。"
                },
                {
                    title: "负索引",
                    description:
                        "从字符串末尾开始访问，例如 text[-1] 表示最后一个字符。"
                },
                {
                    title: "切片",
                    description:
                        "使用 start:stop 取得一段字符串，start 包含，stop 不包含。"
                },
                {
                    title: "步长",
                    description:
                        "使用 step 控制切片每次移动多少个位置。"
                }
            ]
        },
        {
            type: "paragraph",
            text:
                "两者最实际的区别在于返回类型和容错方式。索引返回的是单个字符，切片返回的是一段字符串——哪怕只取一个字符，text[1:2] 得到的也是长度为 1 的字符串，而不是字符本身。可以在 Python 里用 type() 验证这一点。"
        },
        {
            type: "code",
            language: "python",
            title: "一个字符，还是一段字符串",
            content:
                `text = "Python"

print(type(text[1]))       # <class 'str'>
print(type(text[1:2]))     # <class 'str'>

print(repr(text[1]))       # 'y'
print(repr(text[1:2]))     # 'y'

print(len(text[1]))        # 1
print(len(text[1:2]))      # 1`
        },
        {
            type: "paragraph",
            text:
                "看起来结果一样，但它们的“身份”不同：一个是长度为 1 的字符，一个是长度为 1 的切片结果。什么时候需要区分？当你把结果传进别的函数时就会发现——比如有些操作接受字符串，有些则期望单个字符。理解这层区别，比记住语法更重要。"
        },
        {
            type: "paragraph",
            text:
                "容错方式也不一样。索引越界会立刻抛 IndexError，让你知道出问题了；切片越界则安静地返回空字符串或截断后的结果。前者吵，后者静——而“安静的错误”往往更难排查。所以如果一段数据可能不够长，用切片比用索引更安全；反过来，如果某个位置必须存在，用索引能让问题及早暴露。"
        },
        {
            type: "heading",
            text: "切片在实际程序中的应用"
        },
        {
            type: "paragraph",
            text:
                "索引和切片并不是为了做字符串游戏。在实际程序中，我们经常需要从一段文本中提取固定格式的信息。"
        },
        {
            type: "code",
            language: "python",
            title: "提取年份",
            content:
                `date = "2026-10-06"

year = date[:4]
month = date[5:7]
day = date[8:]

print("年份：", year)
print("月份：", month)
print("日期：", day)`
        },
        {
            type: "paragraph",
            text:
                "类似的操作在处理日期、文件名、编号、账号、商品编码等数据时非常常见。"
        },
        {
            type: "code",
            language: "python",
            title: "处理用户名",
            content:
                `username = "python_student"

prefix = username[:6]
suffix = username[-7:]

print(prefix)
print(suffix)`
        },
        {
            type: "heading",
            text: "一个重要细节：字符串不能直接修改"
        },
        {
            type: "paragraph",
            text:
                "字符串支持索引和切片，但字符串本身不能通过索引直接修改。也就是说，下面这种写法是不允许的。"
        },
        {
            type: "code",
            language: "python",
            title: "字符串不能通过索引直接修改",
            content:
                `text = "Python"

# text[0] = "J"`
        },
        {
            type: "paragraph",
            text:
                "如果我们想得到一个修改后的字符串，通常需要创建一个新的字符串。例如，可以通过切片和字符串拼接完成。"
        },
        {
            type: "code",
            language: "python",
            title: "通过创建新字符串完成修改",
            content:
                `text = "Python"

text = "J" + text[1:]

print(text)`
        },
        {
            type: "callout",
            title: "为什么要知道这个？",
            content:
                "索引和切片可以读取字符串，但不能直接修改字符串中的某一个字符。理解这一点，可以避免以后学习字符串处理时产生很多困惑。"
        },
        {
            type: "heading",
            text: "把索引和切片放在一起理解"
        },
        {
            type: "paragraph",
            text:
                "现在回头看 Python 这个字符串，我们已经可以从多个方向理解它：可以通过正索引从左向右访问，也可以通过负索引从右向左访问，还可以使用切片一次取得一段字符。"
        },
        {
            type: "animation",
            title:
                "一个字符串的完整索引体系",
            duration:
                3200,
            html:
                `
                <div class="full-index-animation">

                    <div class="full-row full-negative">

                        <span>-6</span>
                        <span>-5</span>
                        <span>-4</span>
                        <span>-3</span>
                        <span>-2</span>
                        <span>-1</span>

                    </div>

                    <div class="full-row full-word">

                        <span>P</span>
                        <span>y</span>
                        <span>t</span>
                        <span>h</span>
                        <span>o</span>
                        <span>n</span>

                    </div>

                    <div class="full-row full-positive">

                        <span>0</span>
                        <span>1</span>
                        <span>2</span>
                        <span>3</span>
                        <span>4</span>
                        <span>5</span>

                    </div>

                    <div class="full-expression">
                        text[1:5]
                    </div>

                    <div class="full-result">
                        ytho
                    </div>

                </div>
                `,
            css:
                `
                .full-index-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 34px 20px;
                    text-align: center;
                    background: #ffffff;
                }

                .full-row {
                    display: flex;
                    justify-content: center;
                }

                .full-row span {
                    width: 55px;
                    text-align: center;
                }

                .full-negative {
                    color: #8a96a3;
                    font-size: 12px;
                }

                .full-word {
                    margin-top: 9px;
                    color: #263544;
                    font-size: 25px;
                    font-weight: 600;
                }

                .full-positive {
                    margin-top: 9px;
                    color: #3776ab;
                    font-size: 13px;
                    font-weight: 700;
                }

                .full-expression {
                    margin-top: 19px;
                    color: #3776ab;
                    font-family: Consolas, monospace;
                    font-weight: 700;
                }

                .full-result {
                    margin-top: 9px;
                    color: #263544;
                    font-weight: 600;
                    opacity: 0;
                }

                .full-result.show {
                    opacity: 1;
                }

                .full-word span.active {
                    color: #3776ab;
                    transform: translateY(-4px);
                }
                `,
            js:
                `
                const chars =
                    animationRoot.querySelectorAll(
                        ".full-word span"
                    );

                const result =
                    animationRoot.querySelector(
                        ".full-result"
                    );

                const selected = [
                    1,
                    2,
                    3,
                    4
                ];

                selected.forEach(
                    (index, position) => {

                        setTimeout(
                            () => {

                                chars[index]
                                    .classList.add(
                                        "active"
                                    );

                            },
                            position * 280
                        );

                    }
                );

                setTimeout(
                    () => {

                        result.classList.add(
                            "show"
                        );

                    },
                    1500
                );
                `
        },
        {
            type: "checklist",
            title: "本节重点",
            items: [
                "字符串中的字符按照顺序排列，每个字符都有自己的索引。",
                "Python 的索引从 0 开始。",
                "正索引从左向右，负索引从右向左。",
                "text[-1] 表示最后一个字符。",
                "text[start:stop] 中 start 包含，stop 不包含。",
                "可以省略 start 或 stop。",
                "text[start:stop:step] 可以通过 step 控制移动间隔。",
                "step 为 -1 时可以从后向前读取字符串。",
                "索引可以读取单个字符，切片可以读取一段字符串。",
                "字符串不能通过索引直接修改。"
            ]
        },
        {
            type: "practice",
            title: "练习 22：提取信息",
            description:
                "从字符串中分别取出前 3 个字符、最后 3 个字符，并生成反转字符串。",
            starterCode:
                `text = "TutorialStudio"

first_three = ""
last_three = ""
reversed_text = ""

print(first_three)
print(last_three)
print(reversed_text)`,
            answer:
                `text = "TutorialStudio"
first_three = text[:3]
last_three = text[-3:]
reversed_text = text[::-1]
print(first_three)
print(last_three)
print(reversed_text)`
        },
        {
            type: "practice",
            title: "练习 23：判断回文",
            description:
                "判断一个字符串反过来以后是否和原字符串相同。例如 level 是回文字符串。",
            starterCode:
                `text = "level"

# 一、用切片 [::-1] 把 text 反转，存进 reversed_text

# 二、输出原字符串和反转后的字符串

# 三、判断两者是否相等（是否回文），并输出结果

`,
            answer:
                `text = "level"
reversed_text = text[::-1]
print("原字符串：", text)
print("反转字符串：", reversed_text)
print("是否回文：", text == reversed_text)`
        },
        {
            type: "practice",
            title: "练习 24：提取日期",
            description:
                "给定一个 YYYY-MM-DD 格式的日期字符串，分别提取年份、月份和日期。",
            starterCode:
                `date = "2026-10-06"

year = ""
month = ""
day = ""

print("年份：", year)
print("月份：", month)
print("日期：", day)`,
            answer:
                `date = "2026-10-06"
year = date[:4]
month = date[5:7]
day = date[8:10]
print("年份：", year)
print("月份：", month)
print("日期：", day)`
        },
        {
            type: "practice",
            title: "练习 25：提取用户名",
            description:
                "给定一个用户名字符串，分别取出前 4 个字符、最后 4 个字符，并判断用户名是否是回文字符串。",
            starterCode:
                `username = "level"

first_four = ""
last_four = ""
is_palindrome = False

print("前 4 个字符：", first_four)
print("后 4 个字符：", last_four)
print("是否回文：", is_palindrome)`,
            answer:
                `username = "level"
first_four = username[:4]
last_four = username[-4:]
is_palindrome = username == username[::-1]
print("前 4 个字符：", first_four)
print("后 4 个字符：", last_four)
print("是否回文：", is_palindrome)`
        }
    ]
};
export default py_01_09;
