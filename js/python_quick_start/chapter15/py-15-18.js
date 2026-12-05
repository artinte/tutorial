import {
    paragraph, code, practice, thinking, note, callout, concepts, checklist, lesson
} from "../../shared/content_blocks.js";

export const py_15_18 = lesson(
    "py-15-18",
    "性能分析：先测量，再优化",
    "使用 timeit、cProfile 和 tracemalloc 定位真正的性能瓶颈。",
    [
        paragraph("程序慢时，第一反应不应该是把所有代码改写成复杂形式。先明确性能目标，再测量耗时和内存，找到占用资源最多的部分，最后比较优化前后的结果。"),
        code(`from timeit import timeit

def sum_with_loop(values: list[int]) -> int:
    total = 0
    for value in values:
        total += value
    return total

values = list(range(100_000))
seconds = timeit(
    lambda: sum_with_loop(values),
    number=100,
)
print(f"100 次耗时：{seconds:.4f} 秒")`,
        "用 timeit 比较小段代码"),
        code(`# profile_orders.py
import cProfile
from order_analytics.pipeline import run_analysis

if __name__ == "__main__":
    cProfile.run(
        "run_analysis()",
        sort="cumulative",
    )`,
        "用 cProfile 查看函数耗时"),
        code(`import tracemalloc

tracemalloc.start()

run_analysis()

current, peak = tracemalloc.get_traced_memory()
print(f"当前内存：{current / 1024:.1f} KiB")
print(f"峰值内存：{peak / 1024:.1f} KiB")

tracemalloc.stop()`,
        "用 tracemalloc 观察 Python 内存"),
        paragraph("回到订单项目：如果 CSV 很大，逐行读取并按批次处理可以控制内存；不要为了方便一次性把全部记录读入列表。回到 MNIST 项目：NumPy 向量化通常比 Python 层逐元素循环更高效，但批次太大也会增加内存峰值。批次大小需要通过真实数据测量。"),
        code(`# 逐元素 Python 循环
normalized = [
    pixel / 255.0
    for pixel in pixels
]

# NumPy 向量化
import numpy as np
array = np.asarray(pixels, dtype=np.float32)
normalized_array = array / 255.0`,
        "比较 Python 循环与 NumPy 向量化"),
        callout("性能优化的顺序", "先建立正确性测试，再记录基准；定位热点后做最小改动；最后重复同样的测量，并确认结果一致。不要把一次运行的偶然波动当成优化证据。"),
        concepts(["timeit：微基准", "cProfile：函数级耗时", "tracemalloc：Python 内存分配", "批处理控制峰值内存", "NumPy 向量化减少 Python 循环", "优化前后使用同一数据和环境比较"]),
        practice("练习 118：分析两个综合项目", "对订单项目比较一次性加载和生成器分批处理的耗时、峰值内存；对 MNIST 比较 Python 循环和 NumPy 向量化。记录环境、数据规模、重复次数和结果。")
    ]
);
py_15_18.outcomes = ["使用 timeit、cProfile 和 tracemalloc 进行基础性能分析", "解释生成器分批处理与 NumPy 向量化的性能和内存权衡", "基于可重复测量决定是否优化"];
export default py_15_18;
