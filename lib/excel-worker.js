import { parentPort, workerData } from 'node:worker_threads';
import { buildCourseWorkbook, buildCollegeWorkbook, buildStudentWorkbook } from './excel-export.js';

const BUILDERS = {
  course: buildCourseWorkbook,
  college: buildCollegeWorkbook,
  student: buildStudentWorkbook,
};

const fn = BUILDERS[workerData?.type];
if (!fn) throw new Error(`Unknown excel worker type: ${workerData?.type}`);

const buf = await fn(workerData.args);
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
parentPort.postMessage(ab, [ab]);
