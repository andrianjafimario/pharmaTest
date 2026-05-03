import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchMedicines, createMedicine, updateMedicine, deleteMedicine } from '../api/medicines'
import { MedicineForm } from '../components/MedicineForm'
import type { Medicine } from '../types/medicine'
import { useState } from 'react'

export function MedicinesPage() {
    const queryClient = useQueryClient()
    const [editingId, setEditingId] = useState<number | null>(null)

    const { data, isLoading, error } = useQuery({
        queryKey: ['medicines'],
        queryFn: fetchMedicines,
    })

    const createMutation = useMutation({
        mutationFn: createMedicine,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['medicines'] })
        },
    })

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<Medicine> }) => updateMedicine(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['medicines'] })
            setEditingId(null)
        },
    })

    const deleteMutation = useMutation({
        mutationFn: deleteMedicine,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['medicines'] })
        },
    })

    function handleDelete(medicine: Medicine) {
        const confirmed = window.confirm(`Delete ${medicine.name}?`)
        if (confirmed) {
            deleteMutation.mutate(medicine.id)
        }
    }

    if (isLoading) return <p>Loading...</p>
    if (error) return <p>Error loading medicines</p>

    return (
        <div>
            <MedicineForm onSubmit={createMutation.mutate} />

            <ul>
                {data?.map((m) => (
                    <li key={m.id}>
                        {editingId === m.id ? (
                            <MedicineForm
                                initialData={m}
                                onSubmit={(data) => updateMutation.mutate({ id: m.id, data })}
                                submitLabel="Update"
                                onCancel={() => setEditingId(null)}
                            />
                        ) : (
                            <>
                                {m.name} – {m.price} € – Stock: {m.stock}
                                <button onClick={() => setEditingId(m.id)}>Edit</button>
                                <button onClick={() => handleDelete(m)}>Delete</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    )
}
