import { useState } from 'react'
import { AlertTriangle, ShieldCheck } from 'lucide-react'
import { Button, Modal } from '@/components/ui'
import type { CreateProposalInput } from '@/store/ledger'
import type { ProposalKind } from '@/types'
import { KIND_META, KIND_ORDER } from './meta'

const DEFAULT_QUORUM = 30

const labelClass = 'block text-xs font-medium text-slate-600'
const fieldClass =
  'mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-gov/40 focus:outline-none focus:ring-2 focus:ring-gov/20'

export function CreateProposalModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean
  onClose: () => void
  onCreate: (input: CreateProposalInput) => void
}) {
  const [kind, setKind] = useState<ProposalKind>('protocol')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [publicReason, setPublicReason] = useState('')
  const [quorum, setQuorum] = useState<string>(String(DEFAULT_QUORUM))

  const reasonMissing = publicReason.trim().length === 0
  const canSubmit =
    title.trim().length > 0 && description.trim().length > 0 && !reasonMissing

  const reset = () => {
    setKind('protocol')
    setTitle('')
    setDescription('')
    setPublicReason('')
    setQuorum(String(DEFAULT_QUORUM))
  }

  const submit = () => {
    if (!canSubmit) return
    const parsed = Number.parseInt(quorum, 10)
    onCreate({
      kind,
      title: title.trim(),
      description: description.trim(),
      publicReason: publicReason.trim(),
      quorum: Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_QUORUM,
    })
    reset()
    onClose()
  }

  const close = () => {
    reset()
    onClose()
  }

  return (
    <Modal open={open} onClose={close} title="New proposal">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Kind</label>
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as ProposalKind)}
              className={fieldClass}
            >
              {KIND_ORDER.map((k) => (
                <option key={k} value={k}>
                  {KIND_META[k].label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-[11px] text-slate-400">{KIND_META[kind].hint}</p>
          </div>
          <div>
            <label className={labelClass}>Quorum (FOR-weight to pass)</label>
            <input
              type="number"
              min={1}
              value={quorum}
              onChange={(e) => setQuorum(e.target.value)}
              className={fieldClass}
            />
            <p className="mt-1 text-[11px] text-slate-400">Default {DEFAULT_QUORUM} GOV.</p>
          </div>
        </div>

        <div>
          <label className={labelClass}>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What is being decided?"
            className={fieldClass}
          />
        </div>

        <div>
          <label className={labelClass}>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            placeholder="The concrete change and who it affects."
            className={`${fieldClass} resize-none`}
          />
        </div>

        <div>
          <label className={labelClass}>
            Public reason <span className="text-problem">*required (R8)</span>
          </label>
          <textarea
            value={publicReason}
            onChange={(e) => setPublicReason(e.target.value)}
            rows={3}
            placeholder="Grounds every member could reasonably accept."
            className={`${fieldClass} resize-none`}
          />
          <div className="mt-1.5 rounded-lg bg-gov/[0.05] px-3 py-2 text-[11px] text-slate-500">
            <span className="flex items-center gap-1 font-medium text-gov">
              <ShieldCheck size={12} /> Public-reason constraint
            </span>
            <p className="mt-0.5">
              “We do X because one doctrine commands it” is <b>not</b> admissible. Give reasons
              other members could accept regardless of their worldview.
            </p>
          </div>
          {reasonMissing && (
            <p className="mt-1 flex items-center gap-1 text-xs text-problem">
              <AlertTriangle size={12} />A public reason is mandatory to open a proposal.
            </p>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <Button variant="subtle" onClick={close}>
            Cancel
          </Button>
          <Button
            disabled={!canSubmit}
            onClick={submit}
            className="bg-gov text-white hover:bg-gov/90 shadow-sm"
          >
            Open proposal
          </Button>
        </div>
      </div>
    </Modal>
  )
}
