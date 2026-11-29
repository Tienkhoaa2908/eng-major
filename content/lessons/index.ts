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
];
