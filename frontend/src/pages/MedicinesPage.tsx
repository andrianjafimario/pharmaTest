import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchMedicines, createMedicine, updateMedicine, deleteMedicine } from '../api/medicines'
import { MedicineForm } from '../components/MedicineForm'
import type { CreateMedicineDto, Medicine } from '../types/medicine'
import { useState } from 'react'

export function MedicinesPage() {
    const queryClient = useQueryClient()
    const [editingId, setEditingId] = useState<number | null>(null)
    const [page, setPage] = useState(1)
    const limit = 10

    const { data, isLoading, error } = useQuery({
        queryKey: ['medicines', page, limit],
        queryFn: () => fetchMedicines(page, limit),
    })

    const createMutation = useMutation({
        mutationFn: createMedicine,
        onSuccess: () => {
            setPage(1)
            queryClient.invalidateQueries({ queryKey: ['medicines'] })
        },
    })

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: CreateMedicineDto }) => updateMedicine(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['medicines'] })
            setEditingId(null)
        },
    })

    const deleteMutation = useMutation({
        mutationFn: deleteMedicine,
        onSuccess: () => {
            if (data?.data.length === 1 && page > 1) {
                setPage((currentPage) => currentPage - 1)
            } else {
                queryClient.invalidateQueries({ queryKey: ['medicines'] })
            }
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
                {data?.data.map((m) => (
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

            <div>
                <button
                    disabled={page <= 1}
                    onClick={() => setPage((currentPage) => currentPage - 1)}
                >
                    Previous
                </button>
                <span>
                    Page {data?.page ?? page} / {data?.totalPages || 1}
                </span>
                <button
                    disabled={!data || page >= data.totalPages}
                    onClick={() => setPage((currentPage) => currentPage + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    )
}
