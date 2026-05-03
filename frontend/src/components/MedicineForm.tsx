import { useState, useEffect } from 'react'
import type {CreateMedicineDto} from '../types/medicine'

interface Props {
    onSubmit: (data: CreateMedicineDto) => void
    initialData?: Partial<CreateMedicineDto>
    submitLabel?: string
    onCancel?: () => void
}

export function MedicineForm({ onSubmit, initialData, submitLabel = 'Add', onCancel }: Props) {
    const [name, setName] = useState(initialData?.name || '')
    const [price, setPrice] = useState(initialData?.price || 0)
    const [stock, setStock] = useState(initialData?.stock || 0)

    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '')
            setPrice(initialData.price || 0)
            setStock(initialData.stock || 0)
        }
    }, [initialData])

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (!name.trim() || price <= 0 || stock < 0) return

        onSubmit({ name: name.trim(), price, stock })

        if (!initialData) {
            setName('')
            setPrice(0)
            setStock(0)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h3>{initialData ? 'Edit medicine' : 'Add medicine'}</h3>

            <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <input
                type="number"
                step="0.01"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                min="0.01"
                required
            />

            <input
                type="number"
                placeholder="Stock"
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                min="0"
                required
            />

            <button type="submit">{submitLabel}</button>
            {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
        </form>
    )
}
