<script setup>
/**
 * 在vue3组合模式中，composition API是用于组织逻辑的，它允许我们将逻辑代码拆分成更小的、可重用的部分。
 * 1、获取路由对象 router useRouter(),router是Vue Router提供的一个函数，用于获取路由对象。
 * const router = useRouter()
 * 2、获取当前路由对象 route useRoute()，route是Vue Router提供的一个函数，用于获取当前路由对象。
 * const route = useRoute()
 */
</script>

<template>
  <div>
    <router-view></router-view>
  </div>
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
