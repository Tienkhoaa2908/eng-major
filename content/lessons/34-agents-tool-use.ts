import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson34: Lesson = {
  id: "agents-tool-use",
  number: 34,
  moduleId: "m6",
  title: { en: "LLM agents and tool use", vi: "Agent và gọi công cụ" },
  readingSkill: "Điều kiện (if/when/unless)",
  objectivesVi: [
    "Phân biệt các mức \"agency\": xử lý đơn giản, router, gọi công cụ, agent nhiều bước, đa agent.",
    "Mô tả vòng lặp agent (suy nghĩ → hành động/gọi công cụ → quan sát) và điều kiện dừng.",
    "Tính độ tin cậy của chuỗi nhiều bước và giải thích khi nào nên dùng quy trình cố định thay vì agent.",
    "Đọc câu điều kiện trong tài liệu kỹ thuật: if, until, unless, what if, due to.",
  ],
  prerequisites: ["prompting-in-context-learning", "rag-vector-search"],
  readingSkillDetail: {
    explanationVi: `Tài liệu về agent đầy **câu điều kiện**: khi nào dùng, khi nào tránh, khi nào dừng.

| Cấu trúc | Ý nghĩa | Ví dụ rút gọn |
|---|---|---|
| **If A, (then) B** (mệnh lệnh ở B) | điều kiện → khuyến nghị | If that deterministic workflow fits all queries, by all means just code everything! |
| **If A too often, that means B** | dấu hiệu → kết luận | If the pre-determined workflow falls short too often, that means you need more flexibility |
| **… until C** | điều kiện dừng vòng lặp | runs in a loop … until a satisfactory state has been reached |
| **But what if …?** | đặt tình huống giả định để chuyển ý | But what if the workflow can't be determined in advance? |
| **unless …** | trừ khi (= if not) | — |

Mẹo: với mỗi câu *if*, tách ra **điều kiện** và **hệ quả/khuyến nghị**. Trong bài IELTS, câu hỏi T/F/NG hay đảo điều kiện ("Agents should always be used …") — kiểm tra kỹ có *if* hay không.`,
    examples: [
      "If that deterministic workflow fits all queries, by all means just code everything!",
      "If the pre-determined workflow falls short too often, that means you need more flexibility.",
      "This agentic system runs in a loop, executing a new action at each step (the action can involve calling some pre-determined tools that are just functions), until its observations make it apparent that a satisfactory state has been reached to solve the given task.",
      "But what if the workflow can't be determined that well in advance?",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what makes a program an \"agent\" rather than a simple chatbot?",
      choices: [
        "The LLM's outputs control the program's workflow",
        "The LLM answers questions in a friendly voice",
        "The program stores every answer in a database",
        "The program uses a larger language model",
      ],
      answer: 0,
      explanationVi: "Định nghĩa của smolagents: agent là chương trình mà đầu ra LLM điều khiển luồng công việc.",
      evidence: "AI Agents are programs where LLM outputs control the workflow.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a simple trading agent that ignores fees can lose money even when its predictions are reasonable.",
      answer: "true",
      explanationVi: "PredictionMarketBench: agent ngây thơ kém hiệu quả vì chi phí giao dịch và lỗ thanh toán.",
      evidence: "Baseline results show that naive trading agents can underperform due to transaction costs and settlement losses",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "AI agent",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/AI_agent",
        title: "AI agent — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388612679.",
      },
      text: `An AI agent is an artificial intelligence system that can autonomously pursue goals, make decisions and take actions. Agentic AI contrasts with tool-like AI use for narrow, specific tasks such as answering questions - as with chatbots in the non-agentic forms that were common in 2023, or with traditional machine learning algorithms.

While there is no universally agreed-upon definition of an AI agent, common attributes of AI agents include goal-directed behavior, use of external tools, the ability to interact with and modify an external environment, and the ability to autonomously perform multi-step tasks. Their control flow is frequently driven by large language models (LLMs). Agent systems may also include memory components, planning logic, tool interfaces, and orchestration software for coordinating agent components.`,
      guided: [
        {
          id: "g1",
          type: "true-false-not-given",
          prompt: "There is a single, universally agreed definition of an AI agent.",
          answer: "false",
          explanationVi: "\"no universally agreed-upon definition\" — chỉ có các đặc điểm chung.",
          evidence: "While there is no universally agreed-upon definition of an AI agent",
        },
      ],
    },
    {
      id: "r2",
      title: "What are agents?",
      level: "B2",
      source: {
        url: "https://huggingface.co/docs/smolagents/conceptual_guides/intro_agents",
        title: "Introduction to Agents — smolagents documentation",
        author: "The Hugging Face team",
        license: "Apache-2.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/source/en/conceptual_guides/intro_agents.md trong repo huggingface/smolagents (Apache-2.0): đoạn mở đầu, bảng mức agency (mỗi hàng viết thành một dòng \"mô tả — tên\", bỏ cột code), đoạn vòng lặp, các đoạn khi nào dùng/tránh agent và một câu mục Why smolagents; bỏ emoji, ví dụ dài, hình và ký hiệu markdown.",
      },
      text: `Any efficient system using AI will need to provide LLMs some kind of access to the real world: for instance the possibility to call a search tool to get external information, or to act on certain programs in order to solve a task. In other words, LLMs should have agency. Agentic programs are the gateway to the outside world for LLMs.

AI Agents are programs where LLM outputs control the workflow.

Note that with this definition, "agent" is not a discrete, 0 or 1 definition: instead, "agency" evolves on a continuous spectrum, as you give more or less power to the LLM on your workflow.
LLM output has no impact on program flow — Simple processor
LLM output controls an if/else switch — Router
LLM output controls function execution — Tool call
LLM output controls iteration and program continuation — Multi-step Agent
One agentic workflow can start another agentic workflow — Multi-Agent
LLM acts in code, can define its own tools / start other agents — Code Agents

This agentic system runs in a loop, executing a new action at each step (the action can involve calling some pre-determined tools that are just functions), until its observations make it apparent that a satisfactory state has been reached to solve the given task.

Agents are useful when you need an LLM to determine the workflow of an app. But they’re often overkill. The question is: do I really need flexibility in the workflow to efficiently solve the task at hand? If the pre-determined workflow falls short too often, that means you need more flexibility.

If that deterministic workflow fits all queries, by all means just code everything! This will give you a 100% reliable system with no risk of error introduced by letting unpredictable LLMs meddle in your workflow. For the sake of simplicity and robustness, it's advised to regularize towards not using any agentic behaviour.

But what if the workflow can't be determined that well in advance?

But once you start going for more complicated behaviours like letting an LLM call a function (that's "tool calling") or letting an LLM run a while loop ("multi-step agent"), some abstractions become necessary.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "At which agency level does the LLM output control iteration and program continuation?",
          choices: ["Multi-step Agent", "Router", "Tool call", "Simple processor"],
          answer: 0,
          explanationVi: "Router: một nhánh if/else; Tool call: chọn hàm; Multi-step: quyết định có lặp tiếp hay không.",
          evidence: "LLM output controls iteration and program continuation — Multi-step Agent",
        },
      ],
    },
    {
      id: "r3",
      title: "Benchmarking trading agents (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2602.00133",
        title: "PredictionMarketBench: A SWE-bench-Style Framework for Backtesting Trading Agents on Prediction Markets — arXiv:2602.00133",
        author: "Avi Arora, Ritesh Malpani",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–3 và 5 của abstract.",
      },
      text: `Prediction markets offer a natural testbed for trading agents: contracts have binary payoffs, prices can be interpreted as probabilities, and realized performance depends critically on market microstructure, fees, and settlement risk. We introduce PredictionMarketBench, a SWE-bench-style benchmark for evaluating algorithmic and LLM-based trading agents on prediction markets via deterministic, event-driven replay of historical limit-order-book and trade data. PredictionMarketBench standardizes (i) episode construction from raw exchange streams (orderbooks, trades, lifecycle, settlement), (ii) an execution-realistic simulator with maker/taker semantics and fee modeling, and (iii) a tool-based agent interface that supports both classical strategies and tool-calling LLM agents with reproducible trajectories. Baseline results show that naive trading agents can underperform due to transaction costs and settlement losses, while fee-aware algorithmic strategies remain competitive in volatile episodes.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Why can naive trading agents underperform, according to the baseline results?",
          choices: [
            "Because of transaction costs and settlement losses",
            "Because prediction markets have binary payoffs",
            "Because the simulator replays historical data",
            "Because LLM agents cannot call any tools",
          ],
          answer: 0,
          explanationVi: "\"due to\" chỉ nguyên nhân: phí giao dịch và lỗ khi thanh toán.",
          evidence: "Baseline results show that naive trading agents can underperform due to transaction costs and settlement losses",
        },
      ],
    },
    {
      id: "r4",
      title: "LLM agents in financial trading: a survey (abstract)",
      level: "B2",
      source: {
        url: "https://arxiv.org/abs/2408.06361",
        title: "Large Language Model Agent in Financial Trading: A Survey — arXiv:2408.06361",
        author: "Han Ding, Yinheng Li, Junhao Wang, Hang Chen, Doudou Guo, Yunbai Zhang",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract.",
      },
      text: `Trading is a highly competitive task that requires a combination of strategy, knowledge, and psychological fortitude. With the recent success of large language models(LLMs), it is appealing to apply the emerging intelligence of LLM agents in this competitive arena and understanding if they can outperform professional traders. In this survey, we provide a comprehensive review of the current research on using LLMs as agents in financial trading. We summarize the common architecture used in the agent, the data inputs, and the performance of LLM trading agents in backtesting as well as the challenges presented in these research. This survey aims to provide insights into the current state of LLM-based financial trading agents and outline future research directions in this field.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Which of these does the survey NOT say it summarizes?",
          choices: [
            "The live profits of agents trading real money",
            "The common architecture used in the agents",
            "The data inputs used by the agents",
            "The performance of agents in backtesting",
          ],
          answer: 0,
          explanationVi: "Khảo sát tóm tắt kiến trúc, dữ liệu đầu vào, hiệu quả trong backtest và thách thức — không nói về lợi nhuận giao dịch tiền thật.",
          evidence: "We summarize the common architecture used in the agent, the data inputs, and the performance of LLM trading agents in backtesting as well as the challenges presented in these research.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Agent = LLM điều khiển luồng chương trình

| Mức | LLM quyết định | Ví dụ trong quant |
|---|---|---|
| Xử lý đơn giản | không gì cả | chấm cảm xúc một bản tin (bài 26) |
| Router | chọn nhánh if/else | tin này về vĩ mô hay doanh nghiệp? |
| Gọi công cụ | chọn hàm và tham số | gọi \`get_price("VN30F2412")\` |
| Agent nhiều bước | có lặp tiếp hay dừng | tự lấy dữ liệu → tính → kiểm tra → báo cáo |
| Đa agent | khởi động agent khác | agent nghiên cứu giao việc cho agent backtest |

## Vòng lặp agent (kiểu ReAct)

1. **Suy nghĩ**: LLM đọc mục tiêu và lịch sử, quyết định bước tiếp.
2. **Hành động**: gọi một công cụ (hàm có mô tả và tham số dạng JSON).
3. **Quan sát**: kết quả công cụ được đưa lại vào ngữ cảnh.
4. Lặp lại **cho đến khi** đạt mục tiêu hoặc chạm giới hạn số bước.

\`\`\`python
tools = {"get_price": get_price, "compute_var": compute_var}       # các hàm Python thật
messages = [{"role": "user", "content": "Tính VaR 95% một ngày cho 2 hợp đồng VN30F"}]
for step in range(8):                                                # luôn đặt giới hạn số bước
    reply = llm(messages, tools=tool_schemas)                        # LLM chọn: gọi công cụ hoặc trả lời
    if reply.tool_call is None:
        print(reply.content); break
    result = tools[reply.tool_call.name](**reply.tool_call.args)    # chạy công cụ (tính toán bằng code, không nhẩm)
    messages += [reply.as_message(), {"role": "tool", "content": str(result)}]
\`\`\`

## Ví dụ có lời giải: độ tin cậy của chuỗi nhiều bước

Mỗi bước đúng với xác suất 0.95, các bước độc lập:

- 5 bước: $0.95^5 \\approx 0.774$
- 10 bước: $0.95^{10} \\approx 0.599$
- 20 bước: $0.95^{20} \\approx 0.358$

Chuỗi càng dài càng dễ hỏng → đúng như smolagents khuyên: **nếu quy trình cố định đủ dùng, hãy viết code cố định**. Chi phí cũng cộng dồn: 10 bước × 3 000 token = 30 000 token mỗi lần chạy.

## An toàn khi agent chạm tới tiền

- Công cụ chỉ đọc (lấy giá, tính toán) tách khỏi công cụ hành động (đặt lệnh).
- Hành động có hậu quả (đặt lệnh, chuyển tiền) **phải có người phê duyệt** và giới hạn khối lượng.
- Dữ liệu từ web/tin tức có thể chứa prompt injection (bài 29) — không cho nội dung đó ra lệnh cho agent.
- Kiểm tra trong môi trường mô phỏng có phí thật (như PredictionMarketBench) trước khi chạy thật.

## Liên hệ dự án VN30F

Hợp lý: agent **nghiên cứu** (tìm tin, đọc báo cáo qua RAG, chạy backtest bằng công cụ Python, viết tóm tắt) cho người ra quyết định. Không hợp lý: agent tự đặt lệnh VN30F không giới hạn.`,
    en: `## Agent = an LLM that controls the program flow

| Level | The LLM decides | Quant example |
|---|---|---|
| Simple processor | nothing | score the sentiment of one article (lesson 26) |
| Router | an if/else branch | is this news macro or company-specific? |
| Tool call | which function and arguments | call \`get_price("VN30F2412")\` |
| Multi-step agent | whether to continue or stop | fetch data → compute → check → report |
| Multi-agent | to start another agent | a research agent hands work to a backtest agent |

## The agent loop (ReAct style)

1. **Think**: the LLM reads the goal and the history and decides the next step.
2. **Act**: call a tool (a function with a description and JSON arguments).
3. **Observe**: the tool's result is added back to the context.
4. Repeat **until** the goal is reached or a step limit is hit.

\`\`\`python
tools = {"get_price": get_price, "compute_var": compute_var}       # real Python functions
messages = [{"role": "user", "content": "Compute the 1-day 95% VaR for 2 VN30F contracts"}]
for step in range(8):                                                # always set a step limit
    reply = llm(messages, tools=tool_schemas)                        # the LLM chooses: call a tool or answer
    if reply.tool_call is None:
        print(reply.content); break
    result = tools[reply.tool_call.name](**reply.tool_call.args)    # run the tool (compute in code, not in its head)
    messages += [reply.as_message(), {"role": "tool", "content": str(result)}]
\`\`\`

## Worked example: reliability of a multi-step chain

Each step is right with probability 0.95, steps independent:

- 5 steps: $0.95^5 \\approx 0.774$
- 10 steps: $0.95^{10} \\approx 0.599$
- 20 steps: $0.95^{20} \\approx 0.358$

The longer the chain, the more likely it breaks → exactly why smolagents advises: **if a fixed workflow is enough, write fixed code**. Costs add up too: 10 steps × 3,000 tokens = 30,000 tokens per run.

## Safety when an agent can touch money

- Separate read-only tools (prices, calculations) from action tools (placing orders).
- Consequential actions (placing orders, moving money) **need human approval** and size limits.
- Web pages and news may contain prompt injection (lesson 29) — never let that content give the agent orders.
- Test in a simulator with realistic fees (like PredictionMarketBench) before going live.

## Link to the VN30F project

Sensible: a **research** agent (finds news, reads reports through RAG, runs backtests with Python tools, writes summaries) for a human decision-maker. Not sensible: an agent placing unlimited VN30F orders on its own.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "How does agentic AI differ from tool-like AI use?",
      choices: [
        "It pursues goals and takes actions autonomously",
        "It only answers questions about narrow topics",
        "It never uses external tools or the internet",
        "It is limited to traditional machine learning",
      ],
      answer: 0,
      explanationVi: "Agent tự theo đuổi mục tiêu, ra quyết định và hành động; AI dạng công cụ chỉ làm việc hẹp như trả lời câu hỏi.",
      evidence: "An AI agent is an artificial intelligence system that can autonomously pursue goals, make decisions and take actions.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "According to smolagents, agents should be used whenever possible because they are always more reliable.",
      answer: "false",
      explanationVi: "Ngược lại: agent thường là \"overkill\"; nếu quy trình cố định đủ dùng thì nên viết code cố định.",
      evidence: "For the sake of simplicity and robustness, it's advised to regularize towards not using any agentic behaviour.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "According to smolagents, \"agency\" evolves on a continuous ____, not as a 0 or 1 definition.",
      answer: "spectrum",
      explanationVi: "Agency là một dải liên tục tuỳ quyền điều khiển trao cho LLM.",
      evidence: "instead, \"agency\" evolves on a continuous spectrum, as you give more or less power to the LLM on your workflow",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each agency level with what the LLM output controls.",
      pairs: [
        { term: "Router", definition: "an if/else switch" },
        { term: "Tool call", definition: "function execution" },
        { term: "Multi-Agent", definition: "starting another agentic workflow" },
      ],
      explanationVi: "Mức agency tăng dần theo quyền LLM có trong chương trình.",
      evidence: "LLM output controls an if/else switch — Router",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "When does the multi-step agent loop stop?",
      choices: [
        "When its observations show the task has been solved",
        "When it has called every available tool once",
        "When the user types a new question into the chat",
        "When the first tool returns any result at all",
      ],
      answer: 0,
      explanationVi: "\"until its observations make it apparent that a satisfactory state has been reached\".",
      evidence: "until its observations make it apparent that a satisfactory state has been reached to solve the given task",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which component is NOT listed by PredictionMarketBench as something it standardizes?",
      choices: [
        "A ranking of professional human traders",
        "Episode construction from raw exchange streams",
        "An execution-realistic simulator with fee modeling",
        "A tool-based agent interface for LLM agents",
      ],
      answer: 0,
      explanationVi: "Ba thành phần (i), (ii), (iii) được liệt kê; không có xếp hạng nhà giao dịch.",
      evidence:
        "PredictionMarketBench standardizes (i) episode construction from raw exchange streams (orderbooks, trades, lifecycle, settlement), (ii) an execution-realistic simulator with maker/taker semantics and fee modeling, and (iii) a tool-based agent interface",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The survey by Ding et al. shows that LLM agents outperform professional traders.",
      answer: "not-given",
      explanationVi: "Bài nói việc tìm hiểu *liệu* agent có vượt nhà giao dịch chuyên nghiệp là hấp dẫn, nhưng abstract không đưa ra kết luận đó.",
      evidence: "it is appealing to apply the emerging intelligence of LLM agents in this competitive arena and understanding if they can outperform professional traders",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain when you should use a fixed workflow instead of an agent.",
      answer:
        "If the steps of a task are known in advance and a deterministic workflow handles almost all requests, you should simply write that code, because it is reliable and has no risk of LLM errors. Agents are worth their extra cost and risk only when the workflow cannot be determined well in advance.",
      explanationVi: "Ý chính: quy trình biết trước, đủ dùng → code cố định; chỉ dùng agent khi cần linh hoạt.",
      evidence: "If that deterministic workflow fits all queries, by all means just code everything!",
    },
  ],
  glossary: [
    {
      id: "ai-agent",
      term: "AI agent",
      pos: "noun",
      definitionEn: "A system that pursues goals by deciding and taking actions, often by calling tools in a loop.",
      meaningVi: "tác tử AI (agent)",
      exampleSentence: "An AI agent is an artificial intelligence system that can autonomously pursue goals, make decisions and take actions.",
      kind: "technical",
    },
    {
      id: "agency",
      term: "agency",
      pos: "noun",
      definitionEn: "How much control a model has over what a program does next.",
      meaningVi: "mức độ tự chủ",
      exampleSentence: "In other words, LLMs should have agency.",
      kind: "academic",
    },
    {
      id: "workflow",
      term: "workflow",
      pos: "noun",
      definitionEn: "The sequence of steps a program or process follows.",
      meaningVi: "luồng công việc",
      exampleSentence: "AI Agents are programs where LLM outputs control the workflow.",
      kind: "general",
    },
    {
      id: "tool-calling",
      term: "tool calling",
      pos: "noun",
      definitionEn: "An LLM choosing a function and its arguments for the program to run.",
      meaningVi: "gọi công cụ",
      exampleSentence:
        "But once you start going for more complicated behaviours like letting an LLM call a function (that's \"tool calling\") or letting an LLM run a while loop (\"multi-step agent\"), some abstractions become necessary.",
      kind: "technical",
    },
    {
      id: "deterministic",
      term: "deterministic",
      pos: "adjective",
      definitionEn: "Always giving the same output for the same input.",
      meaningVi: "tất định",
      exampleSentence: "If that deterministic workflow fits all queries, by all means just code everything!",
      kind: "technical",
    },
    {
      id: "orchestration",
      term: "orchestration",
      pos: "noun",
      definitionEn: "Coordinating several components or agents so they work together.",
      meaningVi: "điều phối",
      exampleSentence: "Agent systems may also include memory components, planning logic, tool interfaces, and orchestration software for coordinating agent components.",
      kind: "technical",
    },
    {
      id: "goal-directed",
      term: "goal-directed",
      pos: "adjective",
      definitionEn: "Acting in order to reach a specific goal.",
      meaningVi: "hướng mục tiêu",
      exampleSentence:
        "While there is no universally agreed-upon definition of an AI agent, common attributes of AI agents include goal-directed behavior, use of external tools, the ability to interact with and modify an external environment, and the ability to autonomously perform multi-step tasks.",
      kind: "academic",
    },
    {
      id: "overkill",
      term: "overkill",
      pos: "noun",
      definitionEn: "Much more than is needed for the job.",
      meaningVi: "dùng dao mổ trâu giết gà, thừa thãi",
      exampleSentence: "But they’re often overkill.",
      kind: "general",
    },
    {
      id: "testbed",
      term: "testbed",
      pos: "noun",
      definitionEn: "An environment used to test new methods under controlled conditions.",
      meaningVi: "môi trường thử nghiệm",
      exampleSentence:
        "Prediction markets offer a natural testbed for trading agents: contracts have binary payoffs, prices can be interpreted as probabilities, and realized performance depends critically on market microstructure, fees, and settlement risk.",
      kind: "academic",
    },
    {
      id: "fortitude",
      term: "fortitude",
      pos: "noun",
      definitionEn: "Mental strength in difficult or painful situations.",
      meaningVi: "bản lĩnh, sức chịu đựng tinh thần",
      exampleSentence: "Trading is a highly competitive task that requires a combination of strategy, knowledge, and psychological fortitude.",
      kind: "general",
    },
  ],
};
