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
    image,
    lesson
} from "../../shared/content_blocks.js";


const section = lesson(
    "py-09-01",
    "程序为什么会出错？",
    "从错误来源、错误类型到排查流程，建立可靠的 Debug 思维。理解程序为什么失败，以及遇到问题时应该先观察什么、再验证什么。",
    [
        paragraph("写程序时，第一次看到红色报错信息，很多初学者会立刻认为自己把代码写坏了。但真实的软件开发并不是这样：程序要处理用户输入、文件、网络、操作系统和其他服务，这些条件不可能永远符合我们的预期。错误不是开发中的意外插曲，而是程序必须面对的现实。"),
        paragraph("成熟的程序并不是“永远不出错”的程序，而是能够尽早发现问题、准确表达问题、在合适的位置处理问题，并且在修复后避免同一个问题再次发生的程序。本章将围绕这几个目标，学习异常处理、调试和测试。"),
        callout("本节要建立的核心观念", "程序报错并不等于程序彻底失败。报错是一条线索：它告诉我们某个假设没有成立。先弄清楚失败发生在哪一层，再决定是修改代码、校验输入、补齐环境，还是处理外部服务。"),
        heading("先看一个没有报错、结果却错误的程序"),
        paragraph("我们先从最容易被忽略的一类问题开始。下面的程序可以正常执行，也没有任何异常，但它计算出来的平均分并不正确。"),
        code("scores = [80, 90, 100]\n\ntotal = 0\nfor score in scores:\n    total += score\n\naverage = total / 2\nprint(f\"平均分：{average}\")", "示例：程序运行成功，结果却错了"),
        code("平均分：135.0", "实际输出", "text"),
        paragraph("列表中有三个成绩，程序却除以 2。Python 不知道我们想计算的是平均分，也不知道这里应该除以成绩数量。它只会忠实执行写出来的运算。因此，程序没有异常，不代表程序逻辑正确。"),
        code("scores = [80, 90, 100]\n\nif not scores:\n    raise ValueError(\"成绩列表不能为空\")\n\naverage = sum(scores) / len(scores)\nprint(f\"平均分：{average:.1f}\")", "修正：让计算规则与数据规模一致"),
        code("平均分：90.0", "修正后的输出", "text"),
        paragraph("这个例子说明：发现问题不能只看有没有 traceback，还要判断程序的输出是否符合需求。后面学习测试时，我们会把“正确结果应该是什么”写成可以重复执行的检查。"),
        heading("程序中的问题可以从哪里来？"),
        paragraph("程序不是在真空中运行的。它接收输入、读取数据、调用操作系统功能，也可能依赖网络和第三方服务。只要其中一个环节不符合程序的假设，就可能出现问题。"),
        image(
            "程序运行中的五类问题来源",
            `
            <div class="error-source-diagram">
                <div class="error-source"><strong>代码本身</strong><span>语法、名称、类型、逻辑</span></div>
                <div class="error-source"><strong>外部输入</strong><span>空值、非法格式、超出范围</span></div>
                <div class="error-source"><strong>运行环境</strong><span>文件、权限、路径、版本</span></div>
                <div class="error-source"><strong>外部依赖</strong><span>网络、API、数据库、服务</span></div>
                <div class="error-source"><strong>运行状态</strong><span>资源耗尽、并发、时序变化</span></div>
            </div>
            `,
            "分类的目的不是给错误贴标签，而是帮助我们选择正确的调查方向。"
        ),
        concepts([
            { title: "代码本身", text: "语法不符合 Python 规则、引用了不存在的名称、类型使用不当，或计算逻辑写错。" },
            { title: "外部输入", text: "用户输入了非数字文本、传入空列表、上传了格式不正确的文件，或者提供了超出允许范围的数据。" },
            { title: "运行环境", text: "文件路径不存在、当前进程没有读取权限、依赖包没有安装，或运行的 Python 版本与项目要求不一致。" },
            { title: "外部依赖", text: "远程 API 超时、数据库连接中断、第三方服务返回错误，或响应内容发生变化。" },
            { title: "运行状态", text: "内存或磁盘空间不足、文件被其他程序占用、并发操作产生竞争，或者程序执行顺序与预期不同。" }
        ]),
        paragraph("同一个表面现象可能来自不同来源。例如 FileNotFoundError 可能是用户给错了路径，也可能是程序工作目录发生变化，还可能是部署时漏掉了文件。异常类型能缩小范围，却不一定直接给出根本原因。"),
        heading("三种必须先区分的错误"),
        paragraph("从初学阶段开始，最重要的是区分语法错误、运行时异常和逻辑错误。它们发生的阶段不同，表现不同，处理方式也不同。"),
        heading("语法错误：Python 无法理解代码"),
        paragraph("语法错误发生在代码解析阶段。Python 还没有正常执行程序，就发现代码不符合语言语法。常见原因包括遗漏冒号、括号没有闭合、字符串引号不匹配，以及缩进结构不正确。"),
        code("if temperature > 30\n    print(\"天气很热\")", "故意制造 SyntaxError"),
        code("  File \"example.py\", line 1\n    if temperature > 30\n                         ^\nSyntaxError: expected ':'", "典型错误信息", "text"),
        paragraph("这里缺少 if 语句末尾的冒号。错误提示中的文件名、行号和箭头能帮助我们找到 Python 无法解析的位置。修复语法错误后，程序才有机会进入正常执行阶段。"),
        code("temperature = 32\n\nif temperature > 30:\n    print(\"天气很热\")", "修正后的代码"),
        code("天气很热", "运行结果", "text"),
        note("语法错误的排查重点", "优先检查错误行及其前后几行，尤其是冒号、括号、引号、逗号和缩进。语法错误有时会在前一行留下未闭合的结构，因此不要只盯着箭头所在字符。"),
        heading("运行时异常：代码执行过程中遇到无法继续的情况"),
        paragraph("运行时异常是在程序已经开始执行之后发生的。Python 执行某条语句时，发现当前操作无法完成，就会创建并抛出异常。如果异常没有被合适的代码处理，程序通常会停止当前执行流程，并显示 traceback。"),
        code("age_text = \"twenty\"\nage = int(age_text)\nprint(age)", "示例：把非数字文本转换为整数"),
        code("ValueError: invalid literal for int() with base 10: 'twenty'", "典型异常信息", "text"),
        paragraph("int() 可以把符合整数格式的字符串转换为整数，但 \"twenty\" 并不是合法的整数文本，因此转换失败。问题不在于 int() 本身坏了，而在于传入值不符合这项操作的要求。"),
        code("age_text = \"20\"\nage = int(age_text)\nprint(age)", "使用符合要求的输入"),
        code("20", "运行结果", "text"),
        paragraph("运行时异常有很多种。初学时先理解它们表达的含义，不必一次记住全部异常名称。后续小节会逐步学习常见异常、traceback 的阅读方法，以及如何选择性地处理异常。"),
        concepts([
            { title: "NameError", text: "使用了当前作用域中不存在的名称，例如变量尚未定义或名称拼写错误。" },
            { title: "TypeError", text: "对不合适的数据类型执行操作，例如把字符串和整数直接相加。" },
            { title: "ValueError", text: "对象类型可以接受该操作，但具体值不符合要求，例如 int(\"hello\")。" },
            { title: "IndexError", text: "使用了列表、元组等序列中不存在的索引。" },
            { title: "KeyError", text: "通过方括号访问字典中不存在的键。" },
            { title: "ZeroDivisionError", text: "执行除法或取模运算时，除数为零。" },
            { title: "FileNotFoundError", text: "尝试打开的文件或路径不存在。" }
        ]),
        heading("逻辑错误：程序执行了错误的业务规则"),
        paragraph("逻辑错误通常最难发现，因为程序可能没有任何异常，甚至输出的数据类型和格式都正确。问题在于算法、条件、边界或业务规则不符合真正的需求。"),
        code("price = 120\ndiscount = 0.8\n\n# 需求：打八折\nfinal_price = price * (1 - discount)\nprint(final_price)", "示例：折扣含义理解错误"),
        code("23.999999999999996", "实际输出", "text"),
        paragraph("如果 discount 表示“折扣率为 80%”，那么上面的表达式算出的是减去 80% 后的价格，也就是两折。若业务要求打八折，折后价格应该是原价乘以 0.8。这里的错误来自对变量含义的理解，而不是 Python 语法。"),
        code("price = 120\ndiscount_rate = 0.8\n\nfinal_price = price * discount_rate\nprint(f\"折后价格：{final_price:.2f}\")", "修正：明确变量语义"),
        code("折后价格：96.00", "正确输出", "text"),
        paragraph("逻辑错误常常需要把需求重新写清楚，再用具体输入手工推演，最后用测试固定正确行为。变量命名、边界分析和测试用例都能降低这类错误。"),
        callout("判断一个程序是否正确，至少要问三个问题", "代码能否被 Python 解析？运行过程中是否会发生未处理的异常？程序给出的结果是否满足真实需求？这三个问题分别对应语法、运行时和逻辑层面的检查。"),
        heading("错误、异常与 Bug 并不是完全相同的概念"),
        paragraph("日常交流中我们经常把所有问题都叫作 Bug，但在分析问题时，最好区分几个概念。"),
        concepts([
            { title: "错误（Error）", text: "广义上指程序未能满足预期的情况，可以包括代码缺陷、环境问题和外部条件异常。" },
            { title: "异常（Exception）", text: "Python 在执行过程中用来表示异常情况的对象和控制流程机制。异常可以被抛出，也可以在适当位置被捕获处理。" },
            { title: "Bug", text: "程序实现与需求不一致的缺陷。它可能表现为异常，也可能表现为错误结果、数据丢失或性能问题。" },
            { title: "故障（Failure）", text: "程序对外表现出无法提供预期服务的状态。一个 Bug 在特定输入或环境下可能导致故障。" }
        ]),
        paragraph("例如，用户输入了一个不存在的文件路径，程序收到 FileNotFoundError。这可能是可预期的输入问题，并不一定代表程序本身存在 Bug。相反，程序把有效数据计算错了，即使没有异常，也可能是明确的 Bug。"),
        heading("为什么不能简单地把所有异常都隐藏起来？"),
        paragraph("遇到异常时，有人会尝试用一个很宽泛的 except 把错误全部忽略，让程序看起来继续运行。但这样做可能让程序在数据不完整、状态不一致的情况下继续工作，最终产生更难发现的问题。"),
        code("try:\n    amount = int(input(\"请输入金额：\"))\nexcept:\n    amount = 0\n\nprint(\"金额：\", amount)", "不推荐：无条件吞掉异常"),
        paragraph("这段代码把所有异常都当作金额为 0。用户输入非法文本时，程序没有解释发生了什么；如果程序出现了其他不应该被忽略的问题，也可能被一并隐藏。错误被遮住了，却没有真正解决。"),
        code("text = input(\"请输入金额：\")\n\ntry:\n    amount = int(text)\nexcept ValueError:\n    print(\"输入无效：金额必须是整数\")\nelse:\n    print(\"金额：\", amount)", "更合理：只处理预期的输入错误"),
        paragraph("第二段代码明确知道哪种异常是这里预期处理的情况，并给用户提供了可理解的提示。关于 try、except、else、finally 的完整语法和异常传播规则，会在后续小节系统学习。"),
        note("本节先记住原则，不必提前背语法", "只有当程序知道如何恢复、如何向用户说明，或如何转换为更合适的错误信息时，才应该捕获异常。无法合理处理的异常通常应该继续向上层传播，让真正负责决策的地方处理。"),
        heading("面对错误时，先建立证据，再修改代码"),
        paragraph("调试不是不断尝试修改，直到程序碰巧运行。有效的 Debug 应该是一个可重复的调查过程：先确认问题，再缩小范围，最后验证修复是否真正解决了原因。"),
        image(
            "从现象到修复的 Debug 流程",
            `
            <div class="debug-investigation">
                <div class="investigation-step"><strong>① 观察现象</strong><span>记录输入、输出和报错</span></div>
                <div class="investigation-step"><strong>② 稳定复现</strong><span>找到触发问题的最小条件</span></div>
                <div class="investigation-step"><strong>③ 定位范围</strong><span>检查调用位置、数据和环境</span></div>
                <div class="investigation-step"><strong>④ 提出假设</strong><span>说明可能原因及判断依据</span></div>
                <div class="investigation-step"><strong>⑤ 验证假设</strong><span>通过观察或最小实验排除猜测</span></div>
                <div class="investigation-step"><strong>⑥ 修复并回归</strong><span>验证原问题并检查相关行为</span></div>
            </div>
            `,
            "每一步都应该产生可以检查的证据，而不是凭感觉修改。"
        ),
        heading("第一步：准确描述问题"),
        paragraph("“程序不能用”“运行失败了”不是足够具体的问题描述。应尽可能记录运行命令、输入数据、预期结果、实际结果、异常名称和发生位置。对于偶发问题，还要记录发生频率、运行环境和触发条件。"),
        code("运行命令：python report.py\n输入文件：scores.json\n预期结果：输出 3 条成绩的平均值\n实际结果：程序退出，显示 FileNotFoundError\n复现条件：从项目根目录以外的目录运行时出现", "问题记录示例"),
        paragraph("这份记录已经比“文件读取失败”更有价值：它提示我们问题可能与相对路径和当前工作目录有关，而不一定是文件真的不存在。"),
        heading("第二步：尽可能稳定地复现"),
        paragraph("如果一个问题只发生过一次，而且无法再次触发，就很难判断修改是否有效。尝试缩小输入规模、固定随机种子、使用相同命令和相同文件，找出触发问题的最小条件。"),
        code("def calculate_average(scores):\n    return sum(scores) / len(scores)\n\nprint(calculate_average([]))", "一个可以稳定复现的最小例子"),
        code("ZeroDivisionError: division by zero", "复现结果", "text"),
        paragraph("空列表就是这个函数发生问题的最小输入。我们不需要一开始就检查整个大型应用，只要先确认函数对空列表的行为，就能把调查范围缩小到具体的边界条件。"),
        heading("第三步：区分根本原因与表面现象"),
        paragraph("假设程序显示“无法读取配置文件”。表面现象是读取失败，根本原因却可能是路径拼接错误、工作目录不同、部署漏文件或权限不足。只修改报错出现的那一行，可能并没有消除真正原因。"),
        concepts([
            "先确认文件是否真的存在，而不是立即改写异常处理代码。",
            "检查程序使用的是绝对路径还是相对路径。",
            "确认运行进程的当前工作目录。",
            "确认当前用户是否具有读取权限。",
            "检查部署包或项目目录中是否包含该文件。"
        ]),
        heading("第四步：修复后必须验证"),
        paragraph("修复不能只证明原来的输入现在可以运行，还要检查相关边界是否被破坏。例如给平均分函数增加空列表判断后，至少应验证正常列表、单个成绩和空列表三种情况。"),
        code("def calculate_average(scores):\n    if not scores:\n        raise ValueError(\"scores 不能为空\")\n    return sum(scores) / len(scores)\n\nprint(calculate_average([80, 90, 100]))\nprint(calculate_average([100]))", "修复后的函数与正常用例"),
        code("90.0\n100.0", "正常用例输出", "text"),
        paragraph("空列表用例则应该明确得到 ValueError，而不是意外的 ZeroDivisionError。后续我们会把这些期望写入 unittest，让每次修改都能自动检查。"),
        heading("一个小型案例：同一个报错，调查方向可能不同"),
        paragraph("下面模拟一个成绩报告程序。它需要读取 JSON 文件并计算平均分。请先观察代码的假设：文件存在、JSON 格式正确、scores 键存在、scores 是非空列表、列表中的每个元素都是数字。任何一个假设不成立，都可能导致不同的问题。"),
        code("import json\n\nwith open(\"scores.json\", encoding=\"utf-8\") as file:\n    data = json.load(file)\n\nscores = data[\"scores\"]\naverage = sum(scores) / len(scores)\nprint(f\"平均分：{average:.1f}\")", "成绩报告程序"),
        paragraph("现在分别改变输入条件，观察失败点。不要把下面的情况统统归为“Python 出错了”，而要尝试说明是哪一个假设被打破。"),
        concepts([
            { title: "文件不存在", text: "open() 无法打开路径，通常会产生 FileNotFoundError。" },
            { title: "JSON 内容损坏", text: "json.load() 无法解析文件内容，会产生 JSONDecodeError。" },
            { title: "缺少 scores 键", text: "data[\"scores\"] 无法找到对应键，会产生 KeyError。" },
            { title: "scores 是空列表", text: "len(scores) 为 0，计算平均值时会产生 ZeroDivisionError。" },
            { title: "scores 中混入字符串", text: "sum() 无法把字符串与数字相加，可能产生 TypeError。" }
        ]),
        paragraph("注意：这些异常说明程序当前的输入不满足代码假设。真正的业务程序还需要定义数据格式、校验规则和用户提示。下一节会进一步认识 Python 常见异常，之后再学习如何用异常处理结构建立清晰的失败边界。"),
        heading("把错误分类转化为排查问题"),
        paragraph("遇到问题时，不妨先问下面这些问题。它们比一上来搜索异常名称或随意修改代码更有帮助。"),
        checklist([
            "代码是否能够被 Python 正确解析？",
            "异常是否发生在某条具体语句执行时？",
            "如果没有异常，输出是否仍然可能违反需求？",
            "输入的数据类型、格式、数量和取值范围是否符合预期？",
            "程序依赖的文件、目录、权限和 Python 环境是否正确？",
            "网络、数据库或第三方服务是否可用？",
            "我能否用相同命令和最小输入稳定复现问题？",
            "我是否有证据支持当前的根因判断？",
            "修复后是否检查了原问题和相关边界？"
        ]),
        thinking("为什么“加一个 try/except”不一定是修复？", "如果程序因为空列表而无法计算平均分，捕获 ZeroDivisionError 后直接返回 0，只是让异常消失了。0 是否代表正确的业务结果？如果空列表意味着数据缺失，那么返回 0 反而会制造错误报告。你应该先定义业务规则，再决定是拒绝输入、返回特殊结果，还是向调用者报告异常。"),
        practice(
            "练习 63：给错误分类",
            "下面每种情况属于语法错误、运行时异常还是逻辑错误？请写出判断依据，并说明应该从哪里开始排查。\n\nA. if 语句忘记写冒号。\nB. 把字符串 \"abc\" 传给 int()。\nC. 程序计算总价时漏掉了最后一件商品。\nD. 程序试图读取一个不存在的文件。\nE. 程序在空列表上计算平均值。"
        ),
        practice(
            "练习 64：设计一个最小复现",
            "编写 calculate_average(scores) 函数，先让它在空列表输入时稳定触发异常。然后记录触发条件、实际异常和你认为的根本原因。不要先添加 try/except。"
        ),
        practice(
            "练习 65：修复逻辑错误",
            "编写一个计算商品总价的函数，故意漏掉一项或使用错误的折扣率。先记录错误输出，再修改代码。至少准备三组输入验证：普通商品、折扣商品和空商品列表。"
        ),
        practice(
            "练习 66：编写错误调查记录",
            "选择你以前写过的一段 Python 程序，记录运行命令、输入、预期结果、实际结果、复现步骤、可能原因和验证方法。要求把“猜测”与“已经确认的事实”分开写。"
        ),
        callout("本节最重要的结论", "不要急着消灭报错信息。先判断问题属于哪一类，找到它依赖的假设，稳定复现，再用证据定位原因。真正的修复应该让程序行为重新符合需求，而不只是让屏幕上不再出现红色文字。"),
        checklist([
            "我能区分语法错误、运行时异常和逻辑错误",
            "我知道程序问题可能来自代码、输入、环境、外部依赖和运行状态",
            "我理解异常是 Python 表达运行时问题的一种机制",
            "我知道程序没有异常不代表结果一定正确",
            "我能描述预期结果与实际结果之间的差异",
            "我能尝试构造最小输入来复现问题",
            "我能区分表面现象、可能原因和已经确认的根本原因",
            "我知道修复后还需要验证原问题和相关边界"
        ]),
        note("下一节", "下一节将从具体例子出发认识 Python 常见异常，学习 SyntaxError、NameError、TypeError、ValueError、IndexError、KeyError 等异常分别意味着什么，以及看到异常名称时应该优先检查哪些代码和数据。")
    ]
);


section.outcomes = [
    "区分语法错误、运行时异常和逻辑错误，并解释它们发生的阶段与表现。",
    "从代码、输入、运行环境、外部依赖和运行状态五个方面分析错误来源。",
    "理解 Error、Exception、Bug 和 Failure 在程序分析中的不同含义。",
    "根据预期结果、实际结果和输入条件建立可复现的问题描述。",
    "使用最小复现、假设验证和回归检查构建基本的 Debug 流程。"
];


export const py_09_01 = section;
export default section;
