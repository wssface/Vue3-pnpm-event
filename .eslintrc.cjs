/* eslint-env node */
require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  extends: ['plugin:vue/vue3-essential', 'eslint:recommended', '@vue/eslint-config-prettier/skip-formatting'],
  parserOptions: {
    ecmaVersion: 'latest'
  },
  rules: {
    //prettier关注美观度
    //1、禁用格式化插件 prettier format on save关闭
    //2、安装eslint插件，并在setting.json中配置
    'prettier/prettier': [
      'warn',
      {
        singleQuote: true, //使用单引号 // 代码格式化配置项
        semi: false, // 不使用分号作为语句结尾
        printWidth: 120, // 每行最大字符数
        trailingComma: 'none', // 在多行结构的最后一项后不添加逗号
        endofLine: 'auto' // 根据操作系统自动决定行尾结束符
      }
    ],
    //eslint专注于规范
    //定义组件名字必须多个单词，但是index可以忽略
    'vue/multi-word-component-names': [
      'warn',
      {
        ignores: ['index'] //忽略的组件名
      }
    ],
    'vue/no-setup-props-destructure': ['off'], //关闭props解构校验
    'no-undef': 'error' //添加微定义变量错误提示，@3.6.3关闭了
  },
  globals: {
    ElMessage: 'readonly', // 或 'writable'，但通常只读即可
    ElMessageBox: 'readonly',
    ElNotification: 'readonly'
  }
}
