<script setup lang="ts">
import Button from "@/shared/ui/Button.vue";
</script>

<template>
  <div class="page-404">
    <div class="wrapper">
      <h1 class="headline3">404</h1>
      <h2 class="headline3">Страница не найдена</h2>
      <Button class="button__white" title="На главную" href="/"/>
      <div class="page-404_background"></div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
body {
  padding-top: 0 !important;
}

.page-404 {
  position: relative;
  padding-top: 13.6%;
  height: calc(100vh - 10rem);
  overflow: hidden;

  @include r($md) {
    padding-top: 59%;
    height: calc(100vh - 6rem);
  }

  & .wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  & h1.headline3 {
    text-align: center;
    color: var(--blue);
  }

  & h2 {
    margin-bottom: 2.4rem;
    text-align: center;

    @include r($md){
      margin-bottom: 3.8rem;
    }
  }

  &_background {
    position: absolute;
    bottom: -32.6rem;
    left: 50%;
    width: 138.8rem;
    height: 81rem;
    border-radius: 138.8rem;
    background: rgba(0, 122, 255, 0.20);
    filter: blur(15rem);
    transform: translateX(-50%);
    z-index: -1;

    @include r($md){
      bottom: -21.6rem;
      width: 111.5rem;
      height: 68.4rem;
      border-radius: 111.5rem;
      filter: blur(7.5rem);
    }
  }

  & .button__white {
    width: fit-content;
    text-align: center;

    @include r($md){
      width: 100%;
    }
  }
}
</style>