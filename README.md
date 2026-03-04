# Vue3-pnpm-event

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Compile and Minify for Production

```sh
pnpm build
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```

### 安装pnpm

```sh
npm install -g pnpm
brew install pnpm
```

### 安装依赖

```sh
pnpm install
```

### 启动项目

```sh
pnpm dev
```

### 打包项目

```sh
pnpm build
```

### 创建项目(@可加指定版本)

```sh
pnpm create vue@latest
```

### 安装eslint，并在setting.json中配置  ，也在eslintrc.cjs配置

```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
```

### 1、husky配置,是git提交执行过程中的钩子，对于代码格式化，提交信息规范，代码质量检测等有很好的作用
husky[https://typicode.github.io/husky/]
### 打开终端切换到bash，先git init,在进行下列操作
```sh
pnpm dlx husky-init && pnpm install
```

### 2、修改.husky/pre-commit文件,将里边的npm test换成pnpm lint,但是这是全量检察，如果想只检察自己的代码，需要安装lint-staged包,就会只对还未提交的代码进行检查
```sh
pnpm i lint-staged -D
```

### 3、修改package.json文件，添加lint-staged配置
```json
"lint-staged": {
    "*.{js,jsx,ts,tsx,vue}": [
      "eslint --fix"
    ]
  },
  "scripts": {
    "lint-staged": "lint-staged"
  },
```

### 4、修改.husky/pre-commit文件,
```json
pnpm lint-staged
```

### 安装css的预处理器scss,依然在bash下
```sh
pnpm add sass -D
```

### 1、安装pinia-plugin-persistedstate插件，用于持久化存储
```sh
pnpm add pinia-plugin-persistedstate -D
```
### 2、在main.js的配置文件中引入该插件

### 安装axios
axios[https://axios-js.com/zh-cn/docs/#axios-create-config]
```sh
pnpm add axios
```


### 1、使用pnpm创建项目 2、配置eslint和prettier 3、配置husky和lint-staged 4、配置scss 5、配置pinia-plugin-persistedstate 6、配置路由 7、配置框架elemnet-plus 8、pinia持久化存储 9、数据交互设计axios

### 安装vuequill
vuequill[https://github.com/surmon-china/vue-quill-editor]
```sh
pnpm add @vueup/vue-quill@latest
```
