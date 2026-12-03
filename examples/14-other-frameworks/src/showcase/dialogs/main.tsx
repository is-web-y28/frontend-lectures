import '@mantine/core/styles.css'
import { MantineProvider, Modal } from '@mantine/core'
import { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'

function Dialogs() {
  const native = useRef<HTMLDialogElement>(null)
  const [isOpen, setOpen] = useState(false)
  const closeMantine = () => setOpen(false)

  return (
    <MantineProvider>
      <h1>Подтверждение удаления</h1>
      <div className="cards">
        <section className="card">
          <h2>HTML dialog</h2>
          <button type="button" onClick={() => native.current?.showModal()}>Открыть нативный</button>
          <dialog ref={native} aria-labelledby="native-title">
            <h2 id="native-title">Удалить заявку?</h2>
            <form method="dialog" className="toolbar">
              <button type="submit" autoFocus>Отмена</button>
              <button type="submit">Подтвердить</button>
            </form>
          </dialog>
        </section>

        <section className="card">
          <h2>Mantine Modal</h2>
          <button type="button" onClick={() => setOpen(true)}>Открыть Mantine</button>
          <Modal title="Удалить заявку?" opened={isOpen} onClose={closeMantine} withCloseButton={false}>
            <div className="toolbar">
              <button type="button" data-autofocus onClick={closeMantine}>Отмена</button>
              <button type="button" onClick={closeMantine}>Подтвердить</button>
            </div>
          </Modal>
        </section>
      </div>
    </MantineProvider>
  )
}

export function mount(root: HTMLElement) {
  createRoot(root).render(<Dialogs />)
}
