const cwd = process.cwd()

if (!cwd.endsWith('web')) {
   console.log('error! next.config.js was loaded with the wrong cwd')
   process.exit(1)
}

console.log('success!')
