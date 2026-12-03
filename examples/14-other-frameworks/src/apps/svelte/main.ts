import { mount as mountComponent } from 'svelte'
import MeetupForm from './MeetupForm.svelte'

export function mount(root: HTMLElement) {
  mountComponent(MeetupForm, { target: root })
}
