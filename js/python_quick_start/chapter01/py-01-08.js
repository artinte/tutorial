/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-08 · 编码和字符串基础
   ---------------------------------------------------------
   本章第 8 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_08 = {
    id: "py-01-08",
    title: "编码和字符串基础",
    description:
        "从文本编码的发展历史出发，理解 ASCII、GB 系列、Unicode 和 UTF-8，并掌握 Python 中字符串的基本操作与实际应用。",
    objectives: [
        "解释 ASCII、Unicode、UTF-8 之间的关系",
        "正确创建字符串并使用引号",
        "用 +、*、in 和常用方法处理文本",
    ],
    outcomes: [
        "从字符串中提取指定字符和片段，完成简单文本整理。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "我们每天都会处理大量文字：用户名、文章、搜索关键词、文件内容、网页、聊天消息……在 Python 中，这些文本通常都会以字符串（str）的形式出现。"
        },
        {
            type: "paragraph",
            text:
                "这一节我们先简单了解一个有趣的问题：计算机是怎么保存文字的？然后把重点放回 Python 字符串本身。你不需要成为编码专家，也不需要记住各种编码标准，只需要知道它们为什么出现，以及今天我们为什么经常看到 UTF-8。"
        },
        {
            type: "callout",
            title: "这一节真正要学什么？",
            content:
                "编码的历史只需要理解基本概念。真正需要掌握的是字符串的使用：创建、长度、清洗、替换、搜索和判断。这些操作会在以后处理用户输入、文件、网页和数据时反复出现。"
        },
        {
            type: "heading",
            text: "计算机最开始并不认识文字"
        },
        {
            type: "paragraph",
            text:
                "从计算机底层来看，计算机处理的是数字和二进制数据。可是人类需要使用 A、B、C，也需要使用中文、日文、韩文以及各种符号。于是，一个非常自然的问题出现了：数字和文字之间应该怎样对应？"
        },
        {
            type: "paragraph",
            text:
                "所谓字符编码，可以简单理解成一套“对应规则”：给每个字符一个数字编号，然后计算机就可以用数字来表示这个字符。"
        },
        {
            type: "animation",
            title:
                "文字是怎样变成计算机可以处理的数据的？",
            duration: 2300,
            html:
                `
                <div class="encoding-animation">

                    <div class="encoding-character">
                        A
                    </div>

                    <div class="encoding-arrow">
                        →
                    </div>

                    <div class="encoding-number">
                        65
                    </div>

                    <div class="encoding-arrow">
                        →
                    </div>

                    <div class="encoding-binary">
                        01000001
                    </div>

                </div>
                `,
            css:
                `
                .encoding-animation {
                    box-sizing: border-box;
                    min-height: 180px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 14px;
                }

                .encoding-character,
                .encoding-number,
                .encoding-binary {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 70px;
                    height: 54px;
                    padding: 0 12px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #263544;
                    font-size: 18px;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .encoding-number {
                    color: #3776AB;
                }

                .encoding-binary {
                    min-width: 110px;
                    color: #3776AB;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 14px;
                }

                .encoding-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }
                `,
            js:
                `
                const character =
                    animationRoot.querySelector(
                        ".encoding-character"
                    );

                const number =
                    animationRoot.querySelector(
                        ".encoding-number"
                    );

                const binary =
                    animationRoot.querySelector(
                        ".encoding-binary"
                    );

                const arrows =
                    animationRoot.querySelectorAll(
                        ".encoding-arrow"
                    );

                setTimeout(() => {

                    character.style.opacity = "1";
                    character.style.transform =
                        "translateY(0)";
                    character.style.transition =
                        "all 300ms ease";

                }, 300);

                setTimeout(() => {

                    arrows[0].style.opacity = "1";
                    arrows[0].style.transition =
                        "opacity 250ms ease";

                }, 700);

                setTimeout(() => {

                    number.style.opacity = "1";
                    number.style.transform =
                        "translateY(0)";
                    number.style.transition =
                        "all 300ms ease";

                }, 950);

                setTimeout(() => {

                    arrows[1].style.opacity = "1";
                    arrows[1].style.transition =
                        "opacity 250ms ease";

                }, 1350);

                setTimeout(() => {

                    binary.style.opacity = "1";
                    binary.style.transform =
                        "translateY(0)";
                    binary.style.transition =
                        "all 300ms ease";

                }, 1600);
                `
        },
        {
            type: "paragraph",
            text:
                "编码的本质是一张对照表。表的一边是字符，另一边是编号。计算机不认识“A”，但它认识 65 这个数字；只要所有人约定好“65 代表 A”，文字就能在机器里存下来，也能被还原成人能读的样子。"
        },
        {
            type: "paragraph",
            text:
                "这张表里的编号有个正式名字，叫码点（code point）。Python 提供了两个方向的操作：ord() 把字符换成码点，chr() 把码点换回字符。它们是一对互逆的函数。"
        },
        {
            type: "code",
            language: "python",
            title: "码点和字符互相转换",
            content:
                `print(ord("A"))     # 65
print(ord("a"))     # 97
print(ord("0"))     # 48

print(chr(65))      # A
print(chr(20013))   # 中`
        },
        {
            type: "paragraph",
            text:
                "注意 65 和 97 相差 32，这是设计者刻意留下的规律：大写字母和小写字母的码点之间正好差 32。所以把一个小写字母转成大写，可以用 ord() 减 32 再 chr() 转回来。当然实际写代码时我们直接用 upper()，但这个规律能帮你理解编码表并不是随便排的。"
        },
        {
            type: "heading",
            text: "ASCII：最早期的通用尝试"
        },
        {
            type: "paragraph",
            text:
                "早期计算机主要在英语环境中发展，因此最初需要解决的问题并没有今天这么复杂：只要能够表示英文字母、数字和一些常见符号，就已经可以满足大量需求。"
        },
        {
            type: "paragraph",
            text:
                "ASCII（American Standard Code for Information Interchange，美国信息交换标准代码）就是非常经典的一套字符编码。它在 1960 年代被标准化，用 7 个二进制位表示 128 个字符：大小写字母 52 个、数字 10 个、标点符号若干，再加上一批控制字符（比如换行、回车、制表符）。"
        },
        {
            type: "paragraph",
            text:
                "7 位正好能表示 0 到 127，也就是 2 的 7 次方个位置，一个不多一个不少。这个“刚好够用”的选择，在几十年后成了全世界的麻烦——因为英文之外的语言，根本无法塞进这 128 个位置里。"
        },
        {
            type: "code",
            language: "python",
            title: "ASCII 中的字符",
            content:
                `print(ord("A"))
print(ord("B"))
print(ord("a"))
print(ord("0"))`
        },
        {
            type: "paragraph",
            text:
                "Python 的 ord() 函数可以得到一个字符对应的 Unicode 码点。对于 ASCII 范围内的字符，它和 ASCII 编号是一致的。运行上面那段代码会依次得到 65、66、97、48。"
        },
        {
            type: "paragraph",
            text:
                "这些数字也不是随意定的。数字字符 0 到 9 的码点是连续的 48 到 57，所以把字符 \"7\" 转成整数，除了用 int()，理论上也可以用 ord(\"7\") - 48 算出来。理解这层关系，再看 int() 和 str() 的转换，就不再是“记住一个函数”，而是“知道它在做什么”。"
        },
        {
            type: "code",
            language: "python",
            title: "字符和数字之间的距离",
            content:
                `print(ord("9") - ord("0"))     # 9
print(int("9"))                # 9

print(ord("z") - ord("a"))     # 25
print(chr(ord("a") + 25))      # z`
        },
        {
            type: "paragraph",
            text:
                "ASCII 对英文非常方便，但它有一个明显的问题：世界上并不只有英文。中文、日文、韩文、阿拉伯文等文字显然无法靠这一套有限的字符集合完整表示。"
        },
        {
            type: "callout",
            title: "ASCII 的历史意义",
            content:
                "ASCII 并不是“错误的编码”，它解决了当时非常现实的问题。真正的问题是：随着计算机走向世界，它能够表示的字符太少了。"
        },
        {
            type: "heading",
            text: "中文来了：GB 系列编码"
        },
        {
            type: "paragraph",
            text:
                "随着计算机进入中文环境，仅仅支持英文显然不够。于是，不同国家和地区开始设计适合自己语言的字符编码方案。"
        },
        {
            type: "paragraph",
            text:
                "在中文环境中，我们会遇到 GB2312、GBK、GB18030 等编码。它们可以理解为中文计算机发展过程中逐步扩展和完善的字符编码体系。"
        },
        {
            type: "paragraph",
            text:
                "这些编码解决了非常实际的问题：让计算机能够保存、显示和交换大量中文字符。"
        },
        {
            type: "paragraph",
            text:
                "它们的演进思路也很有意思。GB2312 在 1980 年发布，收了六千多个常用汉字；后来的 GBK 做了扩展，把生僻字、繁体字、日韩文字也纳进来；再往后的 GB18030 更进一步，基本覆盖了 Unicode 的全部字符。所以这三者不是三个互相竞争的方案，而是同一套方案的三代。"
        },
        {
            type: "paragraph",
            text:
                "GB 系列有一个关键的设计决定：英文字符仍然只占 1 个字节，中文字符占 2 个字节。而且中文的第一个字节一定大于 127，也就是它的最高位是 1，这样程序读到一个字节时，就能靠最高位判断“这是英文还是中文的前半个字”。"
        },
        {
            type: "code",
            language: "python",
            title: "看看中文字符在 GBK 里占几个字节",
            content:
                `text = "中文"

print(text.encode("gbk"))        # b'\\xd6\\xd0\\xce\\xc4'
print(len(text.encode("gbk")))   # 4  ← 两个字，4 个字节

print("A".encode("gbk"))         # b'A'
print(len("A".encode("gbk")))    # 1  ← 英文仍然只有 1 个字节`
        },
        {
            type: "paragraph",
            text:
                "python 里 .encode() 负责把字符串变成字节，.decode() 负责把字节变回字符串。这两个方法用的参数，就是“按哪张表转换”。如果编码和解码用的表不一样，结果就会变成一堆看不懂的符号——这正是我们平时说的乱码。"
        },
        {
            type: "attention",
            title: "乱码不是数据坏了，而是表用错了",
            content:
                "用 GBK 存下来的字节，如果被当成 UTF-8 去读，每一段字节都会被解释成完全不同的字符，于是屏幕上出现一串莫名其妙的符号。数据本身一位都没丢，只是“翻译错了”。这也是为什么同一个文件在不同电脑上打开，可能一个正常一个乱码。解决办法不是重新输入，而是用当初保存时用的那个编码去打开它。"
        },
        {
            type: "animation",
            title:
                "编码为什么越来越多？",
            duration: 2500,
            html:
                `
                <div class="encoding-history-animation">

                    <div class="history-item ascii">
                        <strong>ASCII</strong>
                        <span>英文</span>
                    </div>

                    <div class="history-arrow">
                        →
                    </div>

                    <div class="history-item gb">
                        <strong>GB 系列</strong>
                        <span>中文环境</span>
                    </div>

                    <div class="history-arrow">
                        →
                    </div>

                    <div class="history-item unicode">
                        <strong>Unicode</strong>
                        <span>全球文字</span>
                    </div>

                </div>
                `,
            css:
                `
                .encoding-history-animation {
                    box-sizing: border-box;
                    min-height: 190px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                }

                .history-item {
                    width: 100px;
                    padding: 14px 10px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    text-align: center;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .history-item strong {
                    display: block;
                    color: #263544;
                    font-size: 14px;
                }

                .history-item span {
                    display: block;
                    margin-top: 6px;
                    color: #7b8794;
                    font-size: 11px;
                }

                .history-item.unicode strong {
                    color: #3776AB;
                }

                .history-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }
                `,
            js:
                `
                const items =
                    animationRoot.querySelectorAll(
                        ".history-item"
                    );

                const arrows =
                    animationRoot.querySelectorAll(
                        ".history-arrow"
                    );

                items.forEach(
                    (item, index) => {

                        setTimeout(() => {

                            item.style.opacity = "1";
                            item.style.transform =
                                "translateY(0)";
                            item.style.transition =
                                "all 300ms ease";

                        }, 300 + index * 700);

                    }
                );

                arrows.forEach(
                    (arrow, index) => {

                        setTimeout(() => {

                            arrow.style.opacity = "1";
                            arrow.style.transition =
                                "opacity 250ms ease";

                        }, 650 + index * 700);

                    }
                );
                `
        },
        {
            type: "paragraph",
            text:
                "这里有一个非常重要的历史背景：不同地区出现不同编码以后，计算机之间交换文本就可能出现兼容问题。同一个数字，在不同编码规则下可能代表完全不同的字符。"
        },
        {
            type: "callout",
            title: "你可能见过的“乱码”",
            content:
                "如果一个文件使用某种编码保存，却使用另一种编码读取，原本正确的文字就可能变成一堆奇怪的字符。这就是我们常说的“乱码”。"
        },
        {
            type: "heading",
            text: "Unicode：希望世界文字有一套共同标准"
        },
        {
            type: "paragraph",
            text:
                "随着互联网和全球软件的发展，仅仅让不同国家分别使用自己的编码显然不够。程序和数据需要跨平台、跨国家、跨语言交换。"
        },
        {
            type: "paragraph",
            text:
                "于是 Unicode 出现了。它的目标非常简单：为世界上各种文字和符号建立一个统一的字符集合，让不同语言可以在同一个体系中表示。"
        },
        {
            type: "code",
            language: "python",
            title: "Python 中查看字符码点",
            content:
                `print(ord("A"))
print(ord("中"))
print(ord("你"))

print(chr(65))
print(chr(20013))`
        },
        {
            type: "paragraph",
            text:
                "这里的 ord() 可以得到字符对应的 Unicode 码点，而 chr() 可以根据一个码点得到对应的字符。你可以把 Unicode 码点理解成字符在统一字符体系中的编号。"
        },
        {
            type: "callout",
            title: "一个容易混淆的地方",
            content:
                "Unicode 和 UTF-8 不是同一个东西。Unicode 更像是一套统一的字符编号体系，而 UTF-8 是把这些字符编码成字节的一种方式。"
        },
        {
            type: "heading",
            text: "UTF-8：互联网时代非常重要的编码方式"
        },
        {
            type: "paragraph",
            text:
                "Unicode 解决了“字符应该统一编号”的问题，但计算机真正保存和传输数据时，最终还是需要使用字节。于是就需要一种具体的编码方式，把 Unicode 字符转换成字节。"
        },
        {
            type: "paragraph",
            text:
                "UTF-8 就是其中最重要的一种。它可以表示 Unicode 中的大量字符，同时对 ASCII 字符保持良好的兼容性，因此非常适合互联网、网页、文件和程序之间的数据交换。"
        },
        {
            type: "paragraph",
            text:
                "它能成为今天的事实标准，靠的是一个很聪明的设计：长度可变。英文这样的常见字符只占 1 个字节，中文占 3 个字节，emoji 占 4 个字节。用得最多的字符花最少的空间，这是它能压倒 UTF-16、UTF-32 的关键原因。"
        },
        {
            type: "code",
            language: "python",
            title: "同一个字符串，不同的字节长度",
            content:
                `for char in ["A", "中", "😀"]:
    data = char.encode("utf-8")
    print(char, len(data), "字节", data)`
        },
        {
            type: "paragraph",
            text:
                "另一个关键设计是“向后兼容 ASCII”。所有 ASCII 字符在 UTF-8 里的字节和原来的 ASCII 完全一样——字母 A 仍然是一个字节 65。这意味着几十年前用 ASCII 保存的英文文件，今天用 UTF-8 打开依然完全正确，一个字节都不用改。新技术愿意背这个包袱，老系统才肯跟上。"
        },
        {
            type: "paragraph",
            text:
                "UTF-8 还解决了“怎么知道自己读到哪”的问题。它把字符长度写进了字节本身：以 0 开头的字节是独立的英文，以 110 开头表示这个字符占 2 个字节，1110 表示 3 个，11110 表示 4 个。所以即使从文件中间随便找一个位置开始读，程序也能很快对齐到字符边界，不会把半个汉字当成一个字符。"
        },
        {
            type: "note",
            title: "为什么现在几乎都默认 UTF-8",
            content:
                "因为它同时满足了三个条件：全世界文字都能表示、英文文件不用改、还能快速定位字符边界。网页的 <meta charset=\"utf-8\">、Python 3 的默认文件编码、绝大多数 Linux 系统的默认编码，都是它。"
        },
        {
            type: "code",
            language: "python",
            title: "字符串与 UTF-8",
            content:
                `text = "Python 中文"

data = text.encode("utf-8")

print(text)
print(data)

print(type(text))
print(type(data))`
        },
        {
            type: "paragraph",
            text:
                "这里第一次出现了一个很重要的区别：Python 中的 str 是字符串，而 encode() 可以把字符串编码成 bytes。字符串更接近我们平时理解的“文字”，bytes 则是计算机实际处理的字节数据。"
        },
        {
            type: "code",
            language: "python",
            title: "从 bytes 解码回来",
            content:
                `text = "Python 中文"

data = text.encode("utf-8")

result = data.decode("utf-8")

print(result)`
        },
        {
            type: "paragraph",
            text:
                "encode() 可以理解成“把字符串编码成字节”，decode() 则是“把字节按照指定编码方式解码成字符串”。"
        },
        {
            type: "callout",
            title: "实际开发中需要记住多少？",
            content:
                "对于初学者来说，不需要深入研究编码算法。只需要记住：Python 的 str 用来处理文本，bytes 用来处理字节数据；UTF-8 是今天非常常见的文本编码方式。遇到文件、网络请求或乱码问题时，再进一步理解编码和解码即可。"
        },
        {
            type: "heading",
            text: "回到 Python：字符串是什么？"
        },
        {
            type: "paragraph",
            text:
                "了解了文字编码的历史之后，我们回到真正需要掌握的内容：字符串。字符串用于表示文本，是 Python 中使用频率非常高的数据类型。"
        },
        {
            type: "code",
            language: "python",
            title: "创建字符串",
            content:
                `name = "Alice"
language = 'Python'

print(name)
print(language)

print(type(name))`
        },
        {
            type: "paragraph",
            text:
                "Python 可以使用单引号或双引号创建字符串。两者在这里没有本质区别，实际编程时选择一种保持代码风格统一即可。"
        },
        {
            type: "paragraph",
            text:
                "两种引号都存在，是为了解决嵌套问题。字符串里要包含双引号时，外面用单引号就不用转义；反过来也一样。三引号则用来写跨多行的文本。"
        },
        {
            type: "code",
            language: "python",
            title: "引号的三种用法",
            content:
                `print('He said "hi"')      # 外面单引号，里面双引号不用转义
print("It's fine")         # 外面双引号，里面的单引号不用转义

# 三引号：保留换行
message = """第一行
第二行"""

print(message)`
        },
        {
            type: "paragraph",
            text:
                "还有一件很关键的事：字符串是不可变的。你不能“修改”一个字符串里的某个字符，只能生成一个新的字符串。这一点在后面学索引时会反复遇到，现在先记一个结论就够了。"
        },
        {
            type: "code",
            language: "python",
            title: "字符串不能被原地修改",
            content:
                `text = "Python"

# text[0] = "J"        # TypeError: 字符串不支持这样改

upper = text.upper()   # 生成一个新字符串
print(text)            # Python   原来的没变
print(upper)           # PYTHON`
        },
        {
            type: "heading",
            text: "字符串的长度"
        },
        {
            type: "paragraph",
            text:
                "字符串最常见的操作之一，就是计算它有多长。Python 提供了 len() 函数。"
        },
        {
            type: "code",
            language: "python",
            title: "字符串长度",
            content:
                `text = "Python"

print(len(text))`
        },
        {
            type: "paragraph",
            text:
                "len() 返回字符串包含的字符数量。对于 Python 初学阶段，可以先把它理解成“这个字符串有多少个字符”。"
        },
        {
            type: "code",
            language: "python",
            title: "中文字符串",
            content:
                `text = "你好 Python"

print(len(text))`
        },
        {
            type: "paragraph",
            text:
                "Python 的字符串可以直接处理中文等 Unicode 文本。对于日常字符串操作，你不需要先把中文转换成某种特殊格式。"
        },
        {
            type: "paragraph",
            text:
                "这里有一个很容易混淆的点：len() 数的是字符，不是字节。\"你好 Python\" 有 9 个字符，但存成 UTF-8 要 13 个字节，存成 GBK 要 11 个。同一个字符串，换一种编码，字节数就变了。"
        },
        {
            type: "code",
            language: "python",
            title: "字符数 vs 字节数",
            content:
                `text = "你好 Python"

print(len(text))                        # 9    字符数
print(len(text.encode("utf-8")))        # 13   字节数
print(len(text.encode("gbk")))          # 11   换编码，字节数又变了`
        },
        {
            type: "paragraph",
            text:
                "为什么要分清这两件事？因为限制往往是按其中一种算的。数据库字段说“最多 20 个字符”，是按字符；网络传输、文件大小是按字节；某些接口说“长度不能超过 32”，你要先确认它指的是哪一种。搞错了就会出现“明明只有 10 个字，却说超长”的情况。"
        },
        {
            type: "code",
            language: "python",
            title: "几个容易数错的例子",
            content:
                `print(len("abc"))          # 3   三个字符
print(len(""))             # 0   空字符串长度是 0
print(len("  a  "))        # 5   空格也算字符

print(len("换\n行"))        # 3   换行符算一个字符

emoji = "😀"
print(len(emoji))                       # 1   算一个字符
print(len(emoji.encode("utf-8")))       # 4   却占 4 个字节`
        },
        {
            type: "attention",
            title: "len() 永远不返回负数",
            content:
                "空字符串的长度是 0，不是错。所以后面学了条件判断以后，判断“有没有内容”可以写 if not text，比 if len(text) == 0 更 Python 风格。判断“长度够不够”时，要记得先确认字符串不是 None，否则 len(None) 会直接报 TypeError。"
        },
        {
            type: "heading",
            text: "字符串清洗"
        },
        {
            type: "paragraph",
            text:
                "现实中的文本通常并不干净。用户可能多输入几个空格，大小写可能不统一，甚至可能需要把某些词替换成另外的内容。因此，字符串方法在实际项目中非常重要。"
        },
        {
            type: "code",
            language: "python",
            title: "常用字符串方法",
            content:
                `text = "  Python Programming  "

print(text.upper())
print(text.lower())
print(text.strip())
print(text.replace("Python", "JavaScript"))`
        },
        {
            type: "paragraph",
            text:
                "upper() 可以把字母转换成大写，lower() 可以转换成小写，strip() 可以删除字符串两端的空白，而 replace() 可以把指定文本替换成新的文本。"
        },
        {
            type: "concepts",
            items: [
                "len()：获取长度",
                "upper()：转换为大写",
                "lower()：转换为小写",
                "strip()：删除两端空白",
                "replace()：替换文本",
                "startswith()：判断开头",
                "endswith()：判断结尾",
                "in：判断是否包含某个内容"
            ]
        },
        {
            type: "heading",
            text: "判断字符串内容"
        },
        {
            type: "paragraph",
            text:
                "除了修改字符串，我们还经常需要判断一个字符串是不是符合某种条件。例如，它是不是以某个词开头？是不是以某个后缀结尾？有没有包含某个关键词？"
        },
        {
            type: "code",
            language: "python",
            title: "判断字符串内容",
            content:
                `text = "Python"

print(text.startswith("Py"))
print(text.endswith("on"))
print("thon" in text)
print("Java" in text)`
        },
        {
            type: "paragraph",
            text:
                "这些操作都会产生 True 或 False，因此它们可以直接用于后面要学习的条件判断。"
        },
        {
            type: "heading",
            text: "字符串操作的真正用途"
        },
        {
            type: "paragraph",
            text:
                "学习字符串方法不是为了记住一堆函数名称，而是为了以后能够处理真实的数据。例如用户输入、网页标题、文件名、搜索关键词、日志、文章内容等，本质上都是文本。"
        },
        {
            type: "code",
            language: "python",
            title: "清洗用户输入",
            content:
                `username = "   Alice   "

username = username.strip()

print(username)`
        },
        {
            type: "code",
            language: "python",
            title: "统一大小写",
            content:
                `keyword = "Python"

print(keyword.lower())
print(keyword.upper())`
        },
        {
            type: "code",
            language: "python",
            title: "判断关键词",
            content:
                `text = "Python is powerful"

print("Python" in text)
print("Java" in text)`
        },
        {
            type: "paragraph",
            text:
                "这些看起来都只是非常简单的小操作，但真实的软件系统每天都在大量执行类似的文本处理。"
        },
        {
            type: "heading",
            text: "关于编码，你现在真正需要记住什么？"
        },
        {
            type: "checklist",
            title: "本节重点",
            items: [
                "ASCII 是早期非常重要的字符编码，主要面向英文字符和常见符号。",
                "随着计算机进入不同语言环境，出现了各种地区性的编码方案，例如中文环境中的 GB 系列。",
                "不同编码之间不兼容时，可能出现乱码。",
                "Unicode 试图建立一个统一的全球字符体系。",
                "UTF-8 是一种将 Unicode 字符编码成字节的方式，也是今天非常常见的编码方式。",
                "Python 的 str 用来表示文本，bytes 用来表示字节数据。",
                "encode() 可以把字符串编码成 bytes，decode() 可以把 bytes 解码成字符串。",
                "日常 Python 编程中，大多数时候直接使用 str 就可以，不需要手动处理编码。"
            ]
        },
        {
            type: "callout",
            title: "历史只需要理解到这里",
            content:
                "你现在不需要记住 ASCII、GBK、GB18030、Unicode、UTF-8 的具体编码规则。真正遇到文件读取、网络请求、乱码等问题时，再深入学习编码和解码即可。现在最重要的是熟练使用 Python 字符串。"
        },
        {
            type: "paragraph",
            text:
                "如果只带走一条经验，那就是：编码问题几乎都发生在“文字变成字节”和“字节变回文字”的那两个瞬间。写代码时你打交道的对象几乎总是 str，只有在存文件、发请求、连数据库的时候，才需要问一句“用什么编码”。"
        },
        {
            type: "code",
            language: "python",
            title: "遇到乱码时排查的三步",
            content:
                `# 1. 先确认手上是 str 还是 bytes
data = "中文"
print(type(data))                 # <class 'str'>

# 2. 转成字节时用了什么编码
raw = data.encode("utf-8")
print(type(raw), raw)             # <class 'bytes'>

# 3. 转回文字时必须用同一个编码
print(raw.decode("utf-8"))        # 中文
# raw.decode("gbk")               # ← 用错就会乱码或报错`
        },
        {
            type: "paragraph",
            text:
                "这三步背后的逻辑很朴素：编码和解码必须用同一张表。记住这一点，以后看到“打开文件是一堆问号”、“接口返回的中文是乱码”，你就知道该往哪里查，而不是把数据重新敲一遍。"
        },
        {
            type: "heading",
            text: "小结"
        },
        {
            type: "paragraph",
            text:
                "字符串是 Python 中非常重要的数据类型。编码解决的是“计算机如何表示和交换文字”的问题，而字符串操作解决的是“程序如何使用这些文字”的问题。"
        },
        {
            type: "paragraph",
            text:
                "从现在开始，你会越来越频繁地处理文本。不要把字符串理解成只能 print() 出来的一段文字，它实际上是程序处理用户输入、文件、网页、搜索、数据和信息的重要基础。"
        },
        {
            type: "practice",
            title: "练习 19：文本清洗",
            description:
                "清理下面的用户输入：去掉两端空格，并把 Python 改成大写。",
            starterCode:
                `text = "   python is powerful   "

# 在这里完成清洗

print(text)`,
            answer:
                `text = "   python is powerful   "
text = text.strip()
text = text.upper()
print(text)`
        },
        {
            type: "practice",
            title: "练习 20：文本统计",
            description:
                "统计一段固定文本的字符长度，并判断其中是否包含 Python。",
            starterCode:
                `text = "Python 让内容创作更高效"

# 一、打印这句话的字符数（用 len）

# 二、判断里面是否包含 "Python"，并打印结果
#    提示：用 in 运算符

`,
            answer:
                `text = "Python 让内容创作更高效"
print("长度：", len(text))
print("是否包含 Python：", "Python" in text)`
        },
        {
            type: "practice",
            title: "练习 21：用户名清洗",
            description:
                "用户输入的用户名可能带有多余空格，并且大小写不统一。请先删除两端空格，再把用户名转换成小写。",
            starterCode:
                `username = "   Alice   "

# 在这里完成清洗

print(username)`,
            answer:
                `username = "   Alice   "
username = username.strip()
username = username.lower()
print(username)`
        }
    ]
};
export default py_01_08;
