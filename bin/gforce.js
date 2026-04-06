#!/usr/bin/env node
const { Command } = require('commander');
const program = new Command();
program.command('init').description('Initialize G Force in repo').action(() => console.log('G Force init...'));
program.argument('<task>', 'Run G Force task').action((task) => console.log(`Running G Force on: ${task}`));
program.parse();