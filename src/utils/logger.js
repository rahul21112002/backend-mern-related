// utils/logger.js
import chalk from 'chalk';

export const logger = {
  info: (msg) => console.log(chalk.blue(`[INFO] ${msg}`)),
  success: (msg) => console.log(chalk.green(`[PASS] ${msg}`)),
  error: (msg) => console.log(chalk.red(`[FAIL] ${msg}`))
};
