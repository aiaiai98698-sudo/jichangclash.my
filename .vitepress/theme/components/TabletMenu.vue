<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { navigation, site } from '../../../data/site'

const open = ref(false)
const closeButton = ref<HTMLButtonElement | null>(null)

function openMenu() {
  open.value = true
  document.documentElement.style.overflow = 'hidden'
  void nextTick(() => closeButton.value?.focus())
}

function closeMenu() {
  open.value = false
  document.documentElement.style.overflow = ''
}

function openSearch() {
  closeMenu()
  window.dispatchEvent(new CustomEvent('open-search'))
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) closeMenu()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <button class="tablet-menu-trigger" type="button" aria-label="打开栏目菜单" :aria-expanded="open" @click="openMenu">
    <span class="tablet-menu-trigger__lines" aria-hidden="true"></span>
    栏目
  </button>

  <Teleport to="body">
    <Transition name="tablet-menu-fade">
      <div v-if="open" class="tablet-menu" role="dialog" aria-modal="true" aria-label="栏目菜单">
        <div class="tablet-menu__backdrop" @click="closeMenu"></div>
        <div class="tablet-menu__panel">
          <header class="tablet-menu__head">
            <a class="tablet-menu__brand" href="/" @click="closeMenu">
              <img src="/images/avatar.webp" alt="机场 Clash 品牌头像" width="34" height="34" />
              <span><strong>机场 Clash</strong><small>Clash Connect Intelligence</small></span>
            </a>
            <div class="tablet-menu__actions">
              <button class="btn btn-sm" type="button" @click="openSearch">搜索全站</button>
              <button ref="closeButton" class="icon-button" type="button" aria-label="关闭栏目菜单" @click="closeMenu">✕</button>
            </div>
          </header>

          <div class="tablet-menu__grid">
            <section v-for="group in navigation" :key="group.text" class="tablet-menu__group">
              <h2>{{ group.text }}</h2>
              <a
                v-for="item in group.items"
                :key="item.link"
                :href="item.link"
                @click="closeMenu"
              >{{ item.text }}</a>
            </section>
          </div>

          <footer class="tablet-menu__foot">
            <span>{{ site.tagline }}</span>
            <a :href="site.telegramUrl" target="_blank" rel="noopener noreferrer">Telegram {{ site.telegram }}</a>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.tablet-menu-trigger {
  display: none;
  align-items: center;
  gap: 7px;
  height: 34px;
  margin-left: 8px;
  padding: 0 11px;
  border: 1px solid var(--jc-line);
  border-radius: 8px;
  background: var(--jc-surface);
  color: var(--jc-ink);
  font: 600 11.5px var(--jc-font);
  cursor: pointer;
}

.tablet-menu-trigger__lines {
  width: 12px;
  height: 8px;
  border-top: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
}

.tablet-menu {
  position: fixed;
  inset: 0;
  z-index: 180;
  display: grid;
  place-items: start center;
  padding: 0;
}

.tablet-menu__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(8, 20, 34, 0.52);
  backdrop-filter: blur(4px);
}

.tablet-menu__panel {
  position: relative;
  width: min(1100px, 100%);
  max-height: 100vh;
  overflow: auto;
  padding: 20px 26px 24px;
  border-bottom: 1px solid var(--jc-line);
  background: var(--jc-surface);
  box-shadow: var(--jc-shadow-lg);
}

.tablet-menu__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--jc-line);
}

.tablet-menu__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--jc-ink);
  text-decoration: none;
}

.tablet-menu__brand img {
  border: 1px solid var(--jc-line);
  border-radius: 50%;
  object-fit: cover;
}

.tablet-menu__brand strong {
  display: block;
  font-size: 14px;
}

.tablet-menu__brand small {
  display: block;
  color: var(--jc-muted);
  font: 7px var(--jc-mono);
  letter-spacing: 0.1em;
}

.tablet-menu__actions {
  display: flex;
  align-items: center;
  gap: 7px;
}

.tablet-menu__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
  padding: 22px 0;
}

.tablet-menu__group h2 {
  margin: 0 0 6px;
  color: var(--jc-blue);
  font: 700 9px var(--jc-mono);
  letter-spacing: 0.12em;
}

.tablet-menu__group a {
  display: block;
  padding: 3px 0;
  color: var(--jc-ink-soft);
  font-size: 11px;
  text-decoration: none;
}

.tablet-menu__group a:hover {
  color: var(--jc-blue);
}

.tablet-menu__foot {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--jc-line);
  color: var(--jc-muted);
  font-size: 9px;
}

.tablet-menu__foot a {
  color: var(--jc-blue);
}

.tablet-menu-fade-enter-active,
.tablet-menu-fade-leave-active {
  transition: opacity 150ms ease;
}

.tablet-menu-fade-enter-from,
.tablet-menu-fade-leave-to {
  opacity: 0;
}

@media (min-width: 961px) and (max-width: 1180px) {
  .tablet-menu-trigger {
    display: inline-flex;
  }
}

@media (max-width: 640px) {
  .tablet-menu__grid {
    grid-template-columns: 1fr 1fr;
  }

  .tablet-menu__panel {
    max-height: 100vh;
    padding: 16px 18px;
  }

  .tablet-menu__foot {
    flex-direction: column;
  }
}
</style>
