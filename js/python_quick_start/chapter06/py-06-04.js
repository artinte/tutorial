import { paragraph, heading, code, practice, thinking, note, concepts, checklist, lesson } from "../../shared/content_blocks.js";

const section = lesson("py-06-04", "Package：用包组织有边界的模块", "从普通目录与 Package 的区别出发，学习 __init__.py、子模块、子包、绝对导入、相对导入和包的公开接口。", [
paragraph("模块解决的是“一个文件如何组织代码”；当项目出现几十个模块时，还需要按业务领域把相关模块放进目录，并建立稳定的导入路径。Python 用 Package（包）组织模块。包不是把文件随意塞进文件夹，而是让目录成为可导入的代码组织单元。"),
heading("1. 从模块走向包"),
code("shop_app/\n├── main.py\n├── pricing.py\n├── inventory.py\n├── customers.py\n└── reports.py", "模块平铺：规模扩大后难以浏览", "text"),
paragraph("文件少时平铺目录很直接；随着功能增加，可以按职责分组。一个包可以包含多个模块，也可以包含子包，形成有层次的命名空间。"),
code("shop_app/\n├── main.py\n├── catalog/\n│   ├── __init__.py\n│   ├── products.py\n│   └── inventory.py\n├── sales/\n│   ├── __init__.py\n│   ├── orders.py\n│   └── pricing.py\n└── customers/\n    ├── __init__.py\n    └── profiles.py", "按业务职责组织后的目录", "text"),
heading("2. __init__.py 的作用"),
paragraph("传统的常规 Package 通常在目录中放置 __init__.py。它让目录成为常规包，并且在导入包时执行其中的初始化代码。这个文件可以为空；也可以定义包级常量、导出稳定的公共接口。但不应把整个应用的启动流程塞进 __init__.py。"),
code("# catalog/__init__.py\n\"目录与商品目录相关的公共接口\"\n\nfrom .products import find_product\n\n__all__ = [\"find_product\"]", "catalog/__init__.py"),
code("# catalog/products.py\nPRODUCTS = [\n    {\"id\": 1, \"name\": \"键盘\", \"price\": 299},\n    {\"id\": 2, \"name\": \"鼠标\", \"price\": 99},\n]\n\ndef find_product(product_id):\n    return next((item for item in PRODUCTS if item[\"id\"] == product_id), None)", "catalog/products.py"),
code("from catalog import find_product\n\nprint(find_product(1))", "main.py：使用包公开的接口"),
paragraph("__init__.py 中的导入会让包的公共接口更方便，但也会增加包初始化时的依赖。只有确实希望调用方从包级别访问的对象才值得导出。初学项目中可以先保持 __init__.py 为空，使用 from catalog.products import find_product，等接口稳定后再决定是否统一导出。"),
heading("3. 绝对导入：从项目包名开始"),
code("# shop_app/main.py\nfrom catalog.products import find_product\nfrom sales.pricing import calculate_total", "绝对导入示例"),
paragraph("绝对导入从可识别的顶层包名或当前导入环境中的顶层模块名开始，路径明确，适合应用入口和跨包依赖。项目名称和运行方式要配合好：通常从项目根目录运行，或把项目按可安装包方式安装到环境中。"),
heading("4. 相对导入：从当前包的位置出发"),
code("# sales/orders.py\nfrom .pricing import calculate_total\nfrom ..catalog.products import find_product", "相对导入示例"),
paragraph("一个点表示当前包，两个点表示上一级包。相对导入适合包内部的模块协作，包被移动或顶层包名变化时，内部相对关系更容易保持。但相对导入依赖包上下文，不能把包含相对导入的文件随意当成独立脚本直接运行。"),
note("相对导入的常见限制", "如果直接执行 python sales/orders.py，orders.py 通常没有正确的包上下文，from .pricing import ... 可能报 attempted relative import with no known parent package。后续第六节会通过 python -m 解决包内模块的运行方式。"),
heading("5. 子包与多层结构"),
code("shop_app/\n├── shop/\n│   ├── __init__.py\n│   ├── catalog/\n│   │   ├── __init__.py\n│   │   └── products.py\n│   └── sales/\n│       ├── __init__.py\n│       ├── pricing.py\n│       └── orders/\n│           ├── __init__.py\n│           └── service.py\n└── run.py", "包与子包结构", "text"),
code("# shop/sales/orders/service.py\nfrom ...catalog.products import find_product\nfrom ..pricing import calculate_total", "从子包导入同级与上级包成员"),
paragraph("点号数量必须与当前包层级匹配。层级过深时，相对导入的点号不易阅读，这时可考虑绝对导入。包结构应反映业务边界，而不是为了展示层级把每个函数都放进一个目录。"),
heading("6. 常规包与命名空间包"),
paragraph("常规包通常包含 __init__.py。Python 还支持命名空间包：符合条件的目录可以没有 __init__.py，并且同一个包名的不同部分可以分布在多个搜索路径位置。命名空间包适合大型生态或拆分发布的场景；一般初学项目先使用包含 __init__.py 的常规包，概念更直观。"),
heading("7. 包的公开接口与内部实现"),
paragraph("包的目录结构是实现组织，调用方真正需要的是稳定接口。可以通过 __init__.py 选择性导出常用对象，也可以用模块名明确暴露 API。名称前缀下划线常用于表达内部实现约定，但它不是安全机制，也不会阻止显式导入。"),
code("# catalog/products.py\ndef find_product(product_id):\n    ...\n\ndef _load_product_index():\n    ...  # 内部实现约定", "公共与内部名称的约定"),
heading("8. 设计包结构的原则"),
concepts(["按业务能力或稳定职责分组，不要仅按文件类型机械分类。","包之间尽量保持单向依赖，避免 sales 与 catalog 相互调用内部细节。","__init__.py 保持轻量，避免导入时产生网络、文件写入等副作用。","对外只暴露必要接口，内部实现可以调整而不影响调用方。","目录层级应帮助理解系统，而不是制造过多跳转。"]),

heading("9. __init__.py 会在什么时候执行"),
code("# catalog/__init__.py\nprint(\"catalog package 初始化\")\n\n# main.py\nimport catalog.products\nimport catalog.inventory", "观察包初始化"),
paragraph("首次导入 catalog.products 时，Python 需要先建立并初始化父包 catalog，因此 catalog/__init__.py 会先执行。后续导入同一包的其他子模块时，包对象通常复用缓存，不会每次都重新执行初始化代码。由此可见，__init__.py 不是普通的空标记而已，它也是包初始化入口，所以应该保持轻量。"),
heading("10. 为什么不要在 __init__.py 中导入所有子模块"),
paragraph("如果 __init__.py 无条件导入每个子模块，导入一个简单函数也可能加载数据库驱动、图像库或大型数据集；如果子模块又反向导入包级名称，还可能形成循环依赖。只导出真正稳定、常用的接口，并在需要时导入具体子模块，通常更稳妥。"),
heading("11. 相对导入的点号如何计算"),
code("shop/\n├── __init__.py\n├── catalog/\n│   ├── __init__.py\n│   └── products.py\n└── sales/\n    ├── __init__.py\n    └── orders.py", "相对导入层级示例", "text"),
code("# shop/sales/orders.py\nfrom . import pricing          # 当前 sales 包中的 pricing\nfrom ..catalog import products # 回到 shop，再进入 catalog", "相对导入示例"),
paragraph("相对导入的点号以当前模块所属的包为参照，不是以终端当前目录为参照。单点表示当前包；两个点表示父包。若当前模块不在包上下文中，相对导入就没有可计算的起点。"),
heading("12. 何时该拆分子包"),
paragraph("当一个目录内的模块开始形成稳定的子领域，或者一组模块只服务于同一类业务时，再建立子包。不要为一个函数创建一个目录，也不要让包层级深到每次阅读导入语句都要数点号。一个好的目录结构应该让新成员能从名称猜到代码的职责。"),

practice("练习一：创建 tools 包", "建立 tools 包，包含 calculator.py 与 text.py。calculator 提供 add、divide（除数为零时抛出 ValueError）；text 提供 normalize。分别使用绝对导入和包内相对导入完成调用。", "tools/\n├── __init__.py\n├── calculator.py\n└── text.py"),
practice("练习二：整理业务目录", "把一个单文件订单程序拆为 catalog、orders、pricing 三个包。画出依赖方向，确保价格计算不反向导入订单入口。说明哪些对象应作为公共接口。", "shop/\n├── __init__.py\n├── catalog/\n├── orders/\n└── pricing/"),
thinking("包是边界，不只是文件夹", "如果一个包的 __init__.py 导入了所有子模块，而子模块又互相导入，可能产生什么初始化问题？你会如何保持包的公共接口清晰，同时减少初始化副作用？"),
checklist(["能解释 Module 与 Package 的层级关系。","知道 __init__.py 在常规包中的作用。","能创建包含多个模块和子包的目录结构。","能区分绝对导入与相对导入。","理解相对导入依赖包上下文。","知道命名空间包的基本概念。","能设计轻量、清晰的包公共接口。"])
]);
section.outcomes = ["能够创建常规 Package、子包并组织多个模块。","能够正确使用绝对导入与相对导入，并理解包上下文。","能够设计清晰的包边界、公共接口和单向依赖。"];
export const py_06_04 = section;
export default section;
