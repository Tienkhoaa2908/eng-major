import type { Lesson } from "../../lib/content-types";
import { lesson01 } from "./01-data-science-lifecycle";
import { lesson02 } from "./02-random-variables";
import { lesson03 } from "./03-expectation-variance";
import { lesson04 } from "./04-sampling-clt";
import { lesson05 } from "./05-hypothesis-testing";
import { lesson06 } from "./06-bayesian-inference";

// Bài đã soạn. Thêm bài mới: tạo file NN-<id>.ts rồi import vào đây (giữ thứ tự số bài).
export const lessons: Lesson[] = [lesson01, lesson02, lesson03, lesson04, lesson05, lesson06];
