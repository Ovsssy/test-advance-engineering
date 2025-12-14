<script setup lang="ts">
defineProps<{
  variant?: 'base' | 'secondary' | 'delete'
  disabled?: boolean
}>()
</script>

<template>
  <button
      class="button"
      :class="`button__${variant ?? 'base'}`"
      :disabled="disabled"
  >
    <slot/>
  </button>
</template>


<style lang="scss" scoped>
.button {
  display: block;
  padding: 1.6rem;
  background-color: var(--deep-blue);
  color: var(--white-two);
  transition: background-color 0.3s ease-in-out;
  border-radius: 1rem;
  font-family: $secondaryFont;
  font-size: 1.8rem;
  font-style: normal;
  font-weight: 400;
  line-height: 120%;

  &:hover,
  &:active {
    background-color: var(--blue);
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
    pointer-events: none;
  }

  @include r($md) {
    font-size: 1.6rem;
    padding: 1.2rem;

    &:hover {
      background-color: var(--dark-blue);
    }
  }

  &.button__secondary {
    padding: 0.8rem;
    background-color: var(--light-blue);
    color: var(--white-two);
  }

  &.button__delete {
    padding: 0.8rem;
    background-color: var(--error);
    color: var(--white-two);
  }
}
</style>