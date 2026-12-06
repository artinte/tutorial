import { paragraph, heading, code, practice, thinking, note, concepts, checklist, lesson } from "../../shared/content_blocks.js";

const section = lesson("py-06-02", "import 的几种方式：选择清晰、稳定的导入写法", "从模块对象、成员导入、别名和重命名出发，理解名称绑定、可读性与导入风格，并用成绩分析案例练习。", [
paragraph("上一节已经创建了 score_tools.py，并通过 import score_tools 使用其中的函数。本节继续回答一个实际问题：同一个模块，为什么有时写 import math，有时写 from math import sqrt，还有时写 import numpy as np？这些写法并不是语法装饰，它们决定了名称如何进入当前模块的命名空间，也影响代码可读性和名称冲突风险。"),
heading("1. import：保留模块边界"),
paragraph("import module_name 会先加载或取得模块对象，再把模块名绑定到当前模块的全局命名空间。使用成员时通过点号访问。这样写能清楚标记函数或常量的来源，尤其适合模块成员较多、不同模块可能存在同名函数的项目。"),
code("import math\n\nprint(math.sqrt(81))\nprint(math.pi)\nprint(math.floor(3.9))", "示例：通过模块对象访问成员"),
code("9.0\n3.141592653589793\n3", "运行结果", "text"),
paragraph("math.sqrt 表示从 math 模块对象上读取 sqrt 属性。math 这个名字仍然存在于当前文件中；sqrt 并没有被单独放进当前命名空间。"),
heading("2. from ... import ...：直接绑定指定成员"),
paragraph("from module_name import name 会先导入模块，再把模块中的指定对象绑定到当前模块的名称空间。调用时可以省略模块前缀，代码更短；代价是读者需要从导入区确认这个名字来自哪里。"),
code("from math import sqrt, floor\n\nprint(sqrt(81))\nprint(floor(3.9))", "示例：导入指定成员"),
code("9.0\n3", "运行结果", "text"),
paragraph("注意：这不是把函数源码复制到当前文件。导入语句建立的是名称绑定，函数对象仍然属于原模块。对初学者而言，先把它理解为“把指定名字引入当前文件”即可。"),
heading("3. as：给模块或成员起别名"),
code("import datetime as dt\nfrom pathlib import Path as FilePath\n\nnow = dt.datetime.now()\nproject_file = FilePath(\"README.md\")\nprint(now.date())\nprint(project_file.suffix)", "示例：模块别名与成员别名"),
paragraph("as 左侧是原模块或成员，右侧是当前文件使用的别名。常见约定如 import numpy as np、import pandas as pd。团队已有约定时应遵循约定，不要为了缩短字符给每个模块随意起别名。"),
heading("4. 三种写法如何选择"),
concepts([
{title:"import module",text:"默认首选。来源明确，名称冲突少；调用时写 module.member。"},
{title:"from module import name",text:"适合少量、语义明确且不易冲突的成员。"},
{title:"import module as alias",text:"适合较长模块名或生态中约定俗成的别名。"},
{title:"from module import *",text:"通常避免。导入范围不透明，容易覆盖当前名称，也不利于静态检查和代码审查。"}
]),
heading("5. 名称冲突：短写不一定更好"),
code("from statistics import mean\nfrom numpy import mean  # 后一次绑定覆盖前一次 mean\n\n# 此时 mean 指向第二次导入的对象", "示意：同名成员覆盖"),
paragraph("如果两个模块都提供 mean、open、format 或 parse 等常见名称，直接导入成员可能让后面的绑定覆盖前面的绑定。使用 import statistics 和 import numpy，再分别写 statistics.mean(...)、numpy.mean(...)，来源就不会混淆。"),
heading("6. 在成绩分析项目中应用"),
code("student_app/\n├── main.py\n├── students.py\n└── score_tools.py", "项目结构", "text"),
code("# score_tools.py\ndef average(scores):\n    if not scores:\n        raise ValueError(\"成绩列表不能为空\")\n    return sum(scores) / len(scores)\n\ndef grade(score):\n    if score >= 90:\n        return \"优秀\"\n    if score >= 80:\n        return \"良好\"\n    if score >= 60:\n        return \"及格\"\n    return \"不及格\"", "score_tools.py"),
code("# main.py\nimport score_tools\nfrom students import students as student_records\n\nfor student in student_records:\n    avg = score_tools.average(student[\"scores\"])\n    print(f\"{student['name']}：{avg:.1f}，{score_tools.grade(avg)}\")", "main.py"),
paragraph("这里保留 score_tools 模块前缀，让业务规则来源一目了然；students 则导入为 student_records，避免在当前文件中使用过于宽泛的 students 名称。实际项目中应优先选择团队一致、含义清楚的命名，而不是追求最短写法。"),
heading("7. 常见错误"),
concepts([
"把 import math as m 写成 import m：Python 会尝试寻找名为 m 的模块，而不是给 math 起别名。",
"使用 from module import * 后找不到名称来源：改为显式导入，或保留模块前缀。",
"导入了函数却仍写 module.function：如果只导入了函数名，当前文件未必存在 module 这个名称。",
"把项目文件命名为 statistics.py、json.py 等标准库名称：可能遮蔽标准库，重命名后清理对应的 __pycache__。"
]),

heading("6. 导入语句与当前命名空间的关系"),
code("import math\nfrom math import sqrt\n\nprint(\"math\" in globals())\nprint(\"sqrt\" in globals())\nprint(math.sqrt is sqrt)", "观察导入后当前模块拥有的名称"),
code("True\nTrue\nTrue", "结果", "text"),
paragraph("两种写法最后引用的是同一个函数对象，但当前模块绑定的名称不同。import math 建立 math 这个名称；from math import sqrt 建立 sqrt 这个名称。理解这一点可以解释为什么 from 导入后仍然能使用 sqrt，却不一定能使用 math。"),
heading("7. 避免用本地变量覆盖导入名称"),
code("from statistics import mean\n\nscores = [70, 80, 90]\nprint(mean(scores))\n\nmean = 0  # 覆盖了当前命名空间中的 mean\nprint(mean(scores))  # TypeError：mean 已经不是函数", "名称被重新绑定后的问题"),
paragraph("导入的名称与普通变量一样，可以被重新赋值。大型文件中如果使用大量 from 导入，读者更难发现某个名字后来被重新绑定。保留模块前缀能够减少这类误用，也让代码审查时更容易追踪依赖。"),
heading("8. 导入语句放在哪里"),
paragraph("常规项目通常把第三方库、标准库和项目内部模块的导入集中放在文件开头，并按团队约定分组。函数内部导入并非绝对错误，例如为了避免昂贵的可选依赖、延迟加载或打破特定循环依赖时可能有合理用途；但不应把它当作掩盖模块设计问题的通用办法。"),
code("import json\nfrom pathlib import Path\n\nfrom student_app import score_tools\n\ndef load_data(path):\n    with Path(path).open(encoding=\"utf-8\") as file:\n        return json.load(file)", "按职责组织导入"),

practice("练习一：比较三种导入方式", "分别使用 import math、from math import sqrt 和 import math as m 计算 144 的平方根。记录三种写法分别在当前文件中创建了哪些名称，并解释哪一种更容易看出 sqrt 的来源。", "import math\n# TODO\n"),
practice("练习二：消除名称冲突", "假设项目同时需要 statistics.mean 和另一个模块的 mean。先用 from ... import ... 重现覆盖问题，再改成模块导入并分别调用。", "import statistics\n# 再导入你自己的模块，并分别调用 mean"),
thinking("导入风格的取舍", "一个模块中有 30 个函数，而当前程序只用其中 2 个。你会选择 import module 还是 from module import a, b？请从可读性、名称冲突、重构成本三个角度说明理由。"),
checklist(["能解释 import 与 from ... import ... 的名称绑定区别。","能使用 as 为模块或成员设置别名。","能识别 from ... import * 带来的维护风险。","能根据名称冲突和可读性选择导入风格。","能在多文件程序中保持导入来源清晰。"])
]);
section.outcomes = ["理解 import、from ... import ... 和 as 的语义差异。","能够解释名称绑定与命名冲突，并选择清晰的导入风格。","能够在多文件项目中使用明确、可维护的导入语句。"];
export const py_06_02 = section;
export default section;
