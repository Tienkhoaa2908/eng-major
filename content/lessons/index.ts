import type { Lesson } from "../../lib/content-types";
import { lesson01 } from "./01-data-science-lifecycle";
import { lesson02 } from "./02-random-variables";
import { lesson03 } from "./03-expectation-variance";
import { lesson04 } from "./04-sampling-clt";
import { lesson05 } from "./05-hypothesis-testing";
import { lesson06 } from "./06-bayesian-inference";
import { lesson07 } from "./07-tabular-data-pandas";
import { lesson08 } from "./08-data-cleaning";
import { lesson09 } from "./09-exploratory-data-analysis";
import { lesson10 } from "./10-linear-regression";
import { lesson11 } from "./11-feature-engineering";
import { lesson12 } from "./12-ml-problem-framing";
import { lesson13 } from "./13-bias-variance";
import { lesson14 } from "./14-cross-validation";
import { lesson15 } from "./15-classification-metrics";
import { lesson16 } from "./16-trees-ensembles";
import { lesson17 } from "./17-clustering-pca";
import { lesson18 } from "./18-neural-networks-backprop";
import { lesson19 } from "./19-optimization-sgd-adam";
import { lesson20 } from "./20-deep-learning-regularization";
import { lesson21 } from "./21-convolutional-networks";
import { lesson22 } from "./22-recurrent-networks";
import { lesson23 } from "./23-attention-transformer";
import { lesson24 } from "./24-tokenization";
import { lesson25 } from "./25-word-embeddings";
import { lesson26 } from "./26-nlp-tasks";
import { lesson27 } from "./27-pretraining-bert-gpt";
import { lesson28 } from "./28-llm-scaling-laws";
import { lesson29 } from "./29-prompting-in-context-learning";
import { lesson30 } from "./30-fine-tuning-instruction";
import { lesson31 } from "./31-peft-lora-qlora";
import { lesson32 } from "./32-alignment-rlhf-dpo";
import { lesson33 } from "./33-rag-vector-search";
import { lesson34 } from "./34-agents-tool-use";
import { lesson35 } from "./35-evaluation-hallucination";
import { lesson36 } from "./36-financial-markets";
import { lesson37 } from "./37-returns-compounding";
import { lesson38 } from "./38-risk-volatility";
import { lesson39 } from "./39-risk-adjusted-performance";
import { lesson40 } from "./40-portfolio-theory";
import { lesson41 } from "./41-capm-factor-models";
import { lesson42 } from "./42-bonds-duration";
import { lesson43 } from "./43-interest-rates-yield-curve";
import { lesson44 } from "./44-brownian-motion-ito";
import { lesson45 } from "./45-monte-carlo";
import { lesson46 } from "./46-stationarity-autocorrelation";
import { lesson47 } from "./47-arima-forecasting";
import { lesson48 } from "./48-garch-volatility";
import { lesson49 } from "./49-futures-options";
import { lesson50 } from "./50-black-scholes-greeks";
import { lesson51 } from "./51-market-microstructure";
import { lesson52 } from "./52-efficient-markets-anomalies";
import { lesson53 } from "./53-momentum-mean-reversion";
import { lesson54 } from "./54-pairs-trading-cointegration";
import { lesson55 } from "./55-alpha-research-factors";
import { lesson56 } from "./56-backtesting-costs";
import { lesson57 } from "./57-backtest-overfitting";
import { lesson58 } from "./58-ml-for-finance-leakage";
import { lesson59 } from "./59-risk-management-var-kelly";
import { lesson60 } from "./60-execution-capstone";

// Bài đã soạn. Thêm bài mới: tạo file NN-<id>.ts rồi import vào đây (giữ thứ tự số bài).
export const lessons: Lesson[] = [
  lesson01,
  lesson02,
  lesson03,
  lesson04,
  lesson05,
  lesson06,
  lesson07,
  lesson08,
  lesson09,
  lesson10,
  lesson11,
  lesson12,
  lesson13,
  lesson14,
  lesson15,
  lesson16,
  lesson17,
  lesson18,
  lesson19,
  lesson20,
  lesson21,
  lesson22,
  lesson23,
  lesson24,
  lesson25,
  lesson26,
  lesson27,
  lesson28,
  lesson29,
  lesson30,
  lesson31,
  lesson32,
  lesson33,
  lesson34,
  lesson35,
  lesson36,
  lesson37,
  lesson38,
  lesson39,
  lesson40,
  lesson41,
  lesson42,
  lesson43,
  lesson44,
  lesson45,
  lesson46,
  lesson47,
  lesson48,
  lesson49,
  lesson50,
  lesson51,
  lesson52,
  lesson53,
  lesson54,
  lesson55,
  lesson56,
  lesson57,
  lesson58,
  lesson59,
  lesson60,
];
