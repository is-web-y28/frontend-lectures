import './styles.css'

const root = document.querySelector<HTMLElement>('#app')
if (!root) throw new Error('Не найден контейнер приложения')

const options = new URLSearchParams(location.search)
const mode = options.get('mode') ?? 'form'
const framework = options.get('framework')
const react = framework === 'react'
const unsafe = options.get('race') === 'unsafe'

if (options.get('embedded') === '1') document.body.dataset.embedded = ''

async function mountExample(root: HTMLElement) {
  switch (mode) {
    case 'api': {
      const { connectMock } = await import('./mock')
      const api = await connectMock(options)
      const { mount } = react ? await import('../apps/react/main') : await import('../apps/vue/main')
      mount(root, api, !unsafe)
      return
    }
    case 'route': {
      const { mount } = react ? await import('./routing/react') : await import('./routing/vue')
      mount(root)
      return
    }
    case 'keys': {
      const { mount } = react ? await import('./keys/react') : await import('./keys/vue')
      mount(root)
      return
    }
    case 'locale': {
      const { mount } = react ? await import('./localization/react') : await import('./localization/vue')
      await mount(root)
      return
    }
    case 'solid': {
      const { mount } = await import('./solid/main.solid')
      mount(root, unsafe)
      return
    }
    case 'dialogs': {
      const { mount } = await import('./dialogs/main')
      mount(root)
      return
    }
  }

  if (mode === 'layout' && !react) {
    const { mount } = await import('./layout/vue')
    mount(root)
    return
  }
  if (mode === 'form' && framework === 'angular') {
    const { mount } = await import('../apps/angular/main')
    await mount(root)
    return
  }
  if (mode === 'form' && framework === 'svelte') {
    const { mount } = await import('../apps/svelte/main')
    mount(root)
    return
  }

  const localMode = mode === 'snapshot' || mode === 'instances' || mode === 'shared' ? mode : 'form'
  const { mount } = react ? await import('./forms/react') : await import('./forms/vue')
  mount(root, localMode)
}

try {
  await mountExample(root)
} catch (error) {
  root.setAttribute('role', 'alert')
  root.textContent = error instanceof Error ? error.message : 'Не удалось открыть пример'
}
