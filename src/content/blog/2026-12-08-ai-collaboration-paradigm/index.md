---
title: '与 AI 协作范式的思考'
description: '从对话中心式转向工作空间中心式与目标驱动式：如何重构人与 AI 的责任边界、项目树与知识树，以及可验证的协作工作流。'
pubDate: '2026-12-08'
category: '思考'
tags: ['AI协作', '工作流', '知识管理']
---

曾经更多针对效率，对于黑盒化和无法理解的内容不甚在意，认为只要设计得当就能体现工程能力。

实际上的通用工作流程并没有变，但由于用户与 AI 黑箱之间负责不同模块的边界变得更加模糊，如果责任分工并未明确，就会极度压缩用户负责的模块，导致 AI 黑箱空前庞大，久而久之降低用户的感知与控制力。

![原有协作模式：以交付物为中心，用户参与集中在流程两端](./img-01.png)

## 项目树与知识树

**项目任务树与知识树其实是两种不同的结构。**

![项目任务树与知识探索分支结构图](./img-02.png)

![为每个知识节点定义目标认知深度 L0-L4](./img-03.png)

> 思考：所谓的设计，甚至没有包含对于基本含义的理解，没有对取舍之间量化标准的认知，这就导致：用户只是凭借已有认知决策却没有建立新的规范。

![共同确定目标下的用户与 AI 分工图](./img-04.png)

## 推荐的项目产出（新项目）

![从零开发：正向构建闭环](./img-05.png)

```text
project/
├── README.md
├── TASKS.md                 # 任务清单与责任划分
├── docs/
│   ├── PRINCIPLES.md        # 工作原理
│   ├── DESIGN.md            # 系统设计与技术决策
│   ├── EXPERIMENT.md        # 实验方案及评价指标
│   ├── HUMAN_CONTRIB.md     # 个人实际贡献
│   ├── AI_USAGE.md          # AI 使用与生成记录
│   └── REVIEW_LOG.md        # 人工审核记录
├── src/
├── tests/
└── results/
```

## 对于已有项目的学习（Fork 学习）

![已有项目学习与实践修正闭环](./img-06.png)

Fork 学习需要保存的不是尽可能全面的源码解释，而是四类信息：

- **Navigation**：我现在在哪里，正在理解什么？
- **Mental Model**：我目前如何理解这个系统？
- **Evidence**：什么证据支持或者推翻了我的理解？
- **Transfer**：我能否利用获得的知识独立解决其他问题？

### Fork 项目文件结构

最小可行方案：

```text
learning/
├── INDEX.md      # 导航与当前状态
├── MAP.md        # 全局认知地图
└── units/        # 按需创建学习单元
```

随后可拓展至完整版：

```text
forked-project/
├── README.md                # 原项目
├── src/                     # 原项目
├── tests/                   # 原项目
├── docs/                    # 原项目
│
└── learning/                # 增量学习层
    ├── INDEX.md             # 现在所在的开发阶段
    ├── MAP.md               # 宏观模块
    ├── TASKS.md             # 未来规划
    ├── TRACE.md             # 任务状态流转记录
    ├── units/               # 以功能划分的知识点
    │   ├── 01-core-workflow.md
    │   ├── 02-core-mechanism.md
    │   └── 03-error-handling.md
    ├── labs/                # 抽象与复现模块
    │   ├── lab01-baseline/
    │   ├── lab02-prediction/
    │   └── lab03-reimplementation/
    ├── TRANSFER.md          # 知识的迁移
    └── PROVENANCE.md        # 贡献和来源管理
```

### 核心文件职责拆解

#### `INDEX.md` —— 认知控制台（基础模块）

这是整个学习目录中最重要的文件，也是你每天恢复项目时原则上唯一需要打开的文件。它不是学习日志，而是当前状态的快照。

#### `MAP.md` —— 认知地图（基础模块）

这是项目整体认知的外部表示，`MAP.md` 应该记录模块承担的职责、相互依赖关系、关键数据流、对应源码入口以及计划达到的认知深度。

#### 新增 `TRACE.md`（轨迹文件与学习文件应该解耦）

它不应该是传统意义上的开发日志（Dev Log），也不应该是对话摘要。`TRACE.md` 应该是一份**结构化的路径记录**，同时保留任务树和实际探索顺序。

轨迹文件只需要记录类似下面这样的条目：

```markdown
### K02 — 状态机机制

- Parent: T03
- Status: Completed
- Reason: 无法理解 Agent Loop 的状态转换
- Outcome: 能够解释状态转换与异常恢复
- Evidence: labs/lab02/
- Knowledge: units/02-state-machine.md
- Return: T03
```

#### `units/` —— 学习单元，而不是知识点百科（基础模块）

应该按照项目的功能性子目标组织，而不是按代码模块硬拆。例如：

```text
units/
├── 01-agent-execution-loop.md
├── 02-tool-execution.md
├── 03-context-management.md
└── 04-error-recovery.md
```

#### `labs/` —— 把原项目转化为实验对象（进阶模块）

Fork 学习如果只是看源码、看 AI 解释，本质上仍然属于输入型学习。Labs 则要求动手验证、复现或修改原项目。

这些实验不必全部进行。针对非核心模块，做到 Trace 就可以停止；针对核心模块，可以进一步进行 Reimplementation。

例如，学习 Redis Lua 库存预扣模块时，你可以先预测并发请求和异常参数会产生什么结果，再设计实验验证，最后独立实现一个最小库存预扣脚本。这样，源码就从阅读材料变成了可操纵、可验证的实验对象。

#### `TRANSFER.md` —— 真正属于你的知识资产

如果说 `MAP.md` 是关于这个项目的知识，那么 `TRANSFER.md` 就是**脱离这个项目之后仍然有效的泛化类型知识**。

#### `PROVENANCE.md` —— 贡献与来源管理

Fork 项目和原创项目不同，需要区分三个主体，而不是两个。

![Upstream / Human / AI 三方贡献记录表格示例](./img-07.png)

### 如何避免 `TRACE.md` 本身成为新的认知负担？

这是最重要的限制。建议采用以下规则：

- **事件驱动更新**：只在进入分支、退出分支、完成任务、改变计划时更新，不记录每轮对话。
- **单一活动路径**：始终明确当前主要任务路径，其他探索暂时挂起。
- **链接代替复制**：轨迹只记录摘要和引用，不重复保存知识内容。
- **自动维护**：由 AI 更新，人只负责确认重要的方向变化。
- **渐进归档**：已经结束且不再影响当前决策的轨迹可以折叠或归档。

**轨迹负责导航，知识负责理解，实验负责验证。**

### 学习单元模板示例：`Learning Unit: Agent Execution Loop`

```markdown
1. Objective
本单元要理解什么？为什么需要理解它？
父任务：理解 Agent Harness 核心架构。
目标深度：L3，能够独立设计并实现最小执行循环。

2. Source Anchors
- Upstream commit:
- Entry point:
- Relevant files and symbols:
- Related documentation:

3. My Initial Model [Human]
在阅读完整实现或 AI 解释之前，我认为这个模块是如何工作的？
由学习者填写，允许错误和不完整。

4. Mechanism and Evidence [AI-assisted]
- 模块的输入、输出及职责。
- 核心调用链与状态变化。
- 支持当前解释的源码及运行证据。
- 尚未验证的推断。

5. Prediction and Verification
预测：如果改变某个输入或状态，会发生什么？
实际观察：
预测与观察的差异：

6. Revised Mental Model [Human]
根据源码阅读和实验，我现在如何理解该机制？

7. Learning Gate
- 能够脱离文档解释核心流程。
- 能够预测关键行为。
- 能够定位相关源码。
- 达到本单元要求的设计或实现能力。

8. Deferred Questions
记录暂时不影响当前学习目标的问题，不立即展开。

9. Return
返回父任务：
下一学习单元：
```

## 对话不应该承担项目状态管理的职责

我们一直在试图使用线性的对话记录，管理一个非线性的知识与任务结构。

我认为一个理想中的项目管理，应该用**类似于树的方式**来构建索引，根据树中的不同索引点击就可以跳转到相应的具体内容。

![区分 L1 全局导航层、L2 有效知识层与 L3 临时交互层](./img-08.png)

## 子任务工作流与项目初始化清单

### 子任务工作流：前置说明

- **Why**：为什么需要做这个任务？
- **What**：具体要解决什么问题？
- **Principle**：其工作原理是什么？
- **Input / Output**：输入与预期输出是什么？
- **Responsibility**：哪些由你负责，哪些由 AI 负责？
- **Acceptance**：如何判断任务完成？

### 项目初始化检查清单（0/7）

- [ ] 审计此前 AI 已完成的操作
- [ ] 明确实验最终目标及交付物
- [ ] 建立系统工作原理图
- [ ] 拆解系统模块及依赖关系
- [ ] 建立具体项目的完整任务树
- [ ] 逐个子任务确定人机分工
- [ ] 确定实验验收标准

## 发散一下：还有哪些组织方案？

![方案 A：学习覆盖层 Learning Overlay](./img-09.png)

![方案 B：外部实验工作台 Learning Workspace](./img-10.png)

![方案 C：教程式重构 Progressive Reconstruction](./img-11.png)

![方案 D：知识图谱式学习 Knowledge Graph](./img-12.png)

理想的人与 AI 协作模式，应该从目前的 **Conversation-Centric（对话中心式）** 转向 **Workspace-Centric（工作空间中心式）**，进一步发展为 **Goal-Driven（目标驱动式）**。
