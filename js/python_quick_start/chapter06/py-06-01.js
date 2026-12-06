/* PYTHON QUICK START · 第 06 章 · py-06-01 */
import { lesson } from "../../shared/content_blocks.js";

const section = lesson(
    "py-06-01",
    "Module：把程序拆分成可复用的模块",
    "从单文件程序的维护问题出发，理解模块的定义、职责边界、导入关系与模块化重构方法，并完成一个可运行的多文件小程序。",
    [
    {
        "type": "paragraph",
        "text": "前面几章已经学习了变量、数据类型、条件、循环、函数和数据结构。到目前为止，你完全可以把这些知识写进一个 main.py 文件中。对于几十行的小练习，这种方式简单直接；但当程序开始处理用户、订单、文件、统计和报表时，单个文件会逐渐变成一个难以理解和修改的代码仓库。模块（Module）正是 Python 用来组织代码的基础机制。"
    },
    {
        "type": "heading",
        "text": "先看问题：所有代码放在一个文件会怎样"
    },
    {
        "type": "paragraph",
        "text": "假设我们正在开发一个学生成绩管理程序。最初只有录入姓名和计算平均分两个功能，代码很短。后来又加入成绩等级、最高分、最低分、数据导出和打印报表。若所有功能都写在一个文件里，数据、计算规则、输入输出和程序流程会混在一起。修改平均分算法时，开发者必须在大量无关代码中寻找位置；另一个人想复用成绩计算函数，也不得不阅读或复制整份程序。"
    },
    {
        "type": "code",
        "content": "students = [\n    {\"name\": \"林青\", \"scores\": [88, 92, 79]},\n    {\"name\": \"周宁\", \"scores\": [95, 86, 91]},\n]\n\ndef average(scores):\n    return sum(scores) / len(scores)\n\ndef grade(score):\n    if score >= 90:\n        return \"优秀\"\n    elif score >= 80:\n        return \"良好\"\n    elif score >= 60:\n        return \"及格\"\n    return \"不及格\"\n\nfor student in students:\n    avg = average(student[\"scores\"])\n    print(student[\"name\"], round(avg, 1), grade(avg))",
        "title": "单文件版本：功能少时看起来很方便",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "这段代码本身没有错。问题在于它把三种不同职责放在了一起：students 是业务数据，average() 和 grade() 是成绩规则，for 循环负责组织程序运行。功能继续增加时，这些职责会互相缠绕。模块化不是为了把一个文件机械地切成很多小文件，而是让每个文件有相对明确的职责，并让不同职责能够独立理解、测试和复用。"
    },
    {
        "type": "heading",
        "text": "Module 到底是什么"
    },
    {
        "type": "paragraph",
        "text": "在 Python 中，模块（Module）是 Python 组织和加载代码的基本单位。对初学者而言，最常见的模块就是一个 .py 文件。文件中可以定义变量、函数和类，也可以包含可执行语句。其他 Python 代码可以通过 import 导入它，再访问其中定义的对象。"
    },
    {
        "type": "code",
        "content": "# score_tools.py\n\nPASS_LINE = 60\n\ndef average(scores):\n    return sum(scores) / len(scores)\n\ndef is_passed(score):\n    return score >= PASS_LINE",
        "title": "一个完整的简单模块：score_tools.py",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "上面的 score_tools.py 就是一个模块。PASS_LINE 是模块变量，average() 和 is_passed() 是模块函数。模块并不要求必须同时包含变量、函数和类；只包含一个常量或一个函数也可以。关键在于它作为一个独立文件，提供一组有明确用途的对象。"
    },
    {
        "type": "heading",
        "text": "创建第一个模块并从另一个文件使用它"
    },
    {
        "type": "paragraph",
        "text": "先在同一个项目目录中创建两个文件。两个文件需要处于 Python 能够找到的导入路径中；最简单的入门场景是把 main.py 和 score_tools.py 放在同一目录。不要把代码写进代码块标题或文件名中，文件名应严格使用 score_tools.py。"
    },
    {
        "type": "code",
        "content": "module_demo/\n├── main.py\n└── score_tools.py",
        "title": "项目目录",
        "language": "text"
    },
    {
        "type": "code",
        "content": "# main.py\nimport score_tools\n\nscores = [88, 92, 79]\nresult = score_tools.average(scores)\n\nprint(\"平均分：\", round(result, 2))\nprint(\"是否及格：\", score_tools.is_passed(result))",
        "title": "main.py：导入并使用模块",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "在终端中进入 module_demo 所在目录，再执行 python main.py。程序会先导入 score_tools，然后调用其中的函数。这里的 score_tools.average() 可以拆成两部分理解：score_tools 表示模块，average 表示模块中定义的函数。点号明确指出函数来自哪里，也让读代码的人更容易追踪依赖关系。"
    },
    {
        "type": "code",
        "content": "平均分： 86.33\n是否及格： True",
        "title": "运行结果",
        "language": "text"
    },
    {
        "type": "note",
        "title": "文件名与模块名",
        "content": "导入时通常写文件名去掉 .py 后的部分，例如 score_tools.py 对应 import score_tools。模块文件名应使用合法、简洁的 Python 标识符风格，通常采用小写字母和下划线。不要把文件命名为 math.py、random.py、json.py 等标准库常见名称，否则可能遮蔽同名标准库模块。",
        "variant": ""
    },
    {
        "type": "heading",
        "text": "模块化的核心：按职责组织，而不是按代码行数切割"
    },
    {
        "type": "paragraph",
        "text": "拆分文件前先问：这段代码负责什么？它的数据由谁维护？它会被哪些功能使用？例如成绩管理程序可以把学生数据、成绩计算和程序入口分开。数据模块提供数据；计算模块提供规则；main.py 负责把它们组合起来。这样修改成绩算法时，不必同时改动数据定义和输出流程。"
    },
    {
        "type": "code",
        "content": "student_app/\n├── main.py          # 程序入口：组织执行流程\n├── students.py      # 数据：保存学生记录\n└── score_tools.py   # 规则：计算平均分和等级",
        "title": "按职责拆分后的目录",
        "language": "text"
    },
    {
        "type": "code",
        "content": "# students.py\nstudents = [\n    {\"name\": \"林青\", \"scores\": [88, 92, 79]},\n    {\"name\": \"周宁\", \"scores\": [95, 86, 91]},\n    {\"name\": \"陈晓\", \"scores\": [67, 73, 70]},\n]",
        "title": "students.py：只负责提供学生数据",
        "language": "python"
    },
    {
        "type": "code",
        "content": "# score_tools.py\ndef average(scores):\n    if not scores:\n        raise ValueError(\"成绩列表不能为空\")\n    return sum(scores) / len(scores)\n\ndef grade(score):\n    if score >= 90:\n        return \"优秀\"\n    if score >= 80:\n        return \"良好\"\n    if score >= 60:\n        return \"及格\"\n    return \"不及格\"",
        "title": "score_tools.py：只负责成绩计算规则",
        "language": "python"
    },
    {
        "type": "code",
        "content": "# main.py\nfrom students import students\nimport score_tools\n\ndef main():\n    for student in students:\n        avg = score_tools.average(student[\"scores\"])\n        level = score_tools.grade(avg)\n        print(f\"{student['name']}：平均分 {avg:.1f}，等级：{level}\")\n\nif __name__ == \"__main__\":\n    main()",
        "title": "main.py：组合数据和计算模块",
        "language": "python"
    },
    {
        "type": "paragraph",
        "text": "现在 main.py 不再关心平均分怎么算，也不再负责维护学生数据。它只负责组织流程：取得学生记录、调用计算函数、输出结果。score_tools.py 可以被另一个报表程序复用，students.py 也可以被统计程序读取。这就是职责分离带来的实际收益。"
    },
    {
        "type": "code",
        "content": "林青：平均分 86.3，等级：良好\n周宁：平均分 90.7，等级：优秀\n陈晓：平均分 70.0，等级：及格",
        "title": "多文件程序的输出",
        "language": "text"
    },
    {
        "type": "heading",
        "text": "模块、函数和脚本有什么区别"
    },
    {
        "type": "paragraph",
        "text": "函数是封装一段可调用逻辑的对象；模块是组织变量、函数、类等对象的代码单元；脚本通常强调一个文件被直接执行来完成任务。它们不是互相排斥的概念：一个 .py 文件可以定义多个函数，同时它本身也是模块；当它被直接运行时，也可以承担脚本或程序入口的角色。"
    },
    {
        "type": "concepts",
        "items": [
            "函数（Function）：封装一段可重复调用的逻辑，通常通过参数接收输入并通过 return 返回结果。",
            "模块（Module）：组织变量、函数和类的代码单元，常见形式是一个 .py 文件。",
            "脚本（Script）：强调文件被直接执行来完成某项任务；脚本文件同样可以被其他文件导入。",
            "程序入口（Entry Point）：组织程序从哪里开始执行的部分；本章先建立概念，下一节深入学习 __name__。"
        ],
        "ordered": false
    },
    {
        "type": "heading",
        "text": "模块导入时，代码会不会执行"
    },
    {
        "type": "paragraph",
        "text": "会。首次导入一个模块时，Python 会执行该模块顶层的语句，以建立模块中的变量、函数和类定义。因此，模块顶层适合放常量、函数和类定义，不适合放启动服务器、删除文件、批量发送邮件等必须由使用者明确触发的操作。函数体中的代码只有函数被调用时才执行；但函数定义所在的 def 语句本身会在导入模块时执行。"
    },
    {
        "type": "code",
        "content": "# import_demo.py\nprint(\"模块正在初始化\")\n\nVALUE = 10\n\ndef show():\n    print(\"函数被调用\")",
        "title": "import_demo.py：区分模块顶层语句和函数体",
        "language": "python"
    },
    {
        "type": "code",
        "content": "# main.py\nimport import_demo\n\nprint(\"导入完成\")\nimport_demo.show()",
        "title": "main.py：观察导入与调用顺序",
        "language": "python"
    },
    {
        "type": "code",
        "content": "模块正在初始化\n导入完成\n函数被调用",
        "title": "实际输出顺序",
        "language": "text"
    },
    {
        "type": "paragraph",
        "text": "输出顺序说明：执行 import import_demo 时，模块顶层的 print 先运行；函数 show() 只是被定义，并没有立即执行；等 main.py 显式调用 import_demo.show()，函数体才运行。理解这一点可以避免导入某个模块时意外启动任务。模块缓存、重复导入和初始化细节会在本章后续课程中继续展开。"
    },
    {
        "type": "heading",
        "text": "常见错误与排查方法"
    },
    {
        "type": "paragraph",
        "text": "模块化初期最常见的问题不是语法本身，而是文件位置、命名和导入路径。遇到 ModuleNotFoundError 时，不要立刻改成复杂的 sys.path 操作。先核对文件是否真的存在、文件名是否拼写一致、运行命令时所在目录是否正确，以及是否误把项目文件命名为标准库模块。"
    },
    {
        "type": "concepts",
        "items": [
            "ModuleNotFoundError：Python 没有在当前导入搜索路径中找到指定模块。检查文件名、目录和运行位置。",
            "ImportError：模块可能已经找到，但请求导入的名称不存在或无法正确导入。检查函数名、变量名和导入语句。",
            "同名文件遮蔽：项目中的 json.py、random.py、math.py 等文件可能与标准库重名，导致导入到错误文件。",
            "循环导入：模块 A 导入 B，同时 B 又在初始化阶段导入 A，可能造成名称尚未定义。初学阶段先让依赖方向简单、清晰。",
            "导入时产生副作用：把实际任务放进函数，在需要执行时再调用，不要在模块顶层自动执行危险操作。"
        ],
        "ordered": false
    },
    {
        "type": "code",
        "content": "student_app/\n├── main.py\n└── score_tools.py",
        "title": "排查时先确认目录结构",
        "language": "text"
    },
    {
        "type": "paragraph",
        "text": "建议先在 main.py 所在目录运行 python main.py。确认基础场景工作后，再学习包目录、从项目根目录运行以及 python -m 等更完整的导入方式。不要在还不了解导入搜索路径时，随意复制网上的 sys.path.append() 代码；那通常只是掩盖目录组织问题。"
    },
    {
        "type": "heading",
        "text": "什么时候值得拆分成模块"
    },
    {
        "type": "paragraph",
        "text": "不是每个十行练习都需要拆成五个文件。拆分是否合理，应看职责是否独立、代码是否会被复用、文件是否已经难以阅读，以及修改某个功能是否经常影响无关部分。一个模块如果只有一个很明确的职责，名称能够说明用途，并且不需要频繁了解其他模块的内部细节，通常就是一个不错的起点。"
    },
    {
        "type": "practice",
        "title": "练习一：创建并导入自己的模块",
        "description": "创建 module_practice 目录，在其中建立 text_tools.py 和 main.py。text_tools.py 实现 normalize_text(text)、count_words(text) 两个函数；main.py 导入模块，处理一段中英文混合文本，并打印清理后的文本和统计结果。要求通过模块名访问函数，不要把函数复制到 main.py。",
        "starterCode": "# text_tools.py\ndef normalize_text(text):\n    # 去掉首尾空白\n    return text.strip()\n\ndef count_words(text):\n    # 先完成最简单的空白分隔统计\n    return len(text.split())\n\n# main.py 中导入并调用 text_tools"
    },
    {
        "type": "practice",
        "title": "练习二：重构单文件成绩程序",
        "description": "把一个包含学生数据、平均分计算、等级判断和输出循环的单文件程序，拆成 students.py、score_tools.py 和 main.py。要求数据只放在 students.py，计算规则只放在 score_tools.py，main.py 只负责组织流程。增加空成绩列表的处理，并确保程序输出与重构前一致。",
        "starterCode": "# students.py\nstudents = [\n    {\"name\": \"小林\", \"scores\": [80, 90, 85]},\n    {\"name\": \"小周\", \"scores\": [95, 88, 92]},\n]\n\n# score_tools.py：实现 average() 和 grade()\n# main.py：导入两个模块并输出结果"
    },
    {
        "type": "thinking",
        "title": "思考：模块边界应该怎样划分",
        "description": "如果成绩计算模块同时负责读取 Excel 文件、打印彩色报表和发送邮件，它是否仍然只有一个清晰职责？当另一个程序只想计算平均分时，会被迫依赖哪些无关功能？请提出一种更合理的拆分方案，并解释每个模块负责什么。"
    },
    {
        "type": "checklist",
        "items": [
            "能解释 Module 的含义，并知道常见模块对应一个 .py 文件。",
            "能创建两个 Python 文件，并从一个文件导入另一个文件。",
            "能通过 module.name 访问模块中的函数和变量。",
            "能区分函数、模块、脚本和程序入口。",
            "理解首次导入时模块顶层语句会执行。",
            "能按照数据、业务规则和程序流程拆分一个小程序。",
            "遇到 ModuleNotFoundError 时会先检查文件名、目录和运行位置。",
            "知道模块顶层不应随意执行具有副作用的任务。"
        ],
        "ordered": false
    }
]
);

section.outcomes = [
    "能够说明 Module、函数、脚本之间的关系，并创建可被其他文件导入的 Python 模块。",
    "能够使用 import 和 module.name 访问模块成员，解释首次导入时模块顶层语句的执行行为。",
    "能够按照数据、业务规则和程序流程拆分单文件程序，并排查常见模块导入错误。"
];

export const py_06_01 = section;
export default section;
