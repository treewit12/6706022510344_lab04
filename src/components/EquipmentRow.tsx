// อุปกรณ์หนึ่งแถว (หน้าตาจาก Lab 3 ให้ไว้ ปุ่มยังกดไม่ได้ผล)
//
// CP3
//   - useMutation 3 ตัว: borrow, giveBack, remove (return เป็นคำสงวน ตั้งชื่อตัวแปรไม่ได้)
//     mutationFn เรียกฟังก์ชันจาก ../api
//     onSuccess คืนผลของ queryClient.invalidateQueries({ queryKey: ["items"] })
//   - ใส่ onClick ให้ปุ่ม เช่น onClick={() => borrow.mutate(item.id)}
//     และ disabled ระหว่างที่ isPending
//   - ผิดพลาดให้แสดง <span role="alert">ข้อความจาก server</span> ในแถวนี้

import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Equipment } from '../types'
import { borrowRequest, returnRequest, removeRequest } from '../api'
import './EquipmentRow.css'

interface RowProps {
  item: Equipment
}

export function EquipmentRow({ item }: RowProps) {
  const queryClient = useQueryClient()

  const borrow = useMutation({
    mutationFn: (id: number) => borrowRequest(id, 'ก้อง'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['items'] }),
  })

  const giveBack = useMutation({
    mutationFn: (id: number) => returnRequest(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['items'] }),
  })

  const remove = useMutation({
    mutationFn: (id: number) => removeRequest(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['items'] }),
  })

  const free = item.status === 'available'
  const pending = borrow.isPending || giveBack.isPending || remove.isPending
  const error = borrow.error || giveBack.error || remove.error

  return (
    <li className={free ? 'row free' : 'row busy'}>
      {item.name} · {free ? 'ว่าง' : `${item.borrowedBy ?? '-'}ยืม`}

      {free ? (
        <button
          type="button"
          disabled={pending}
          onClick={() => borrow.mutate(item.id)}
        >
          ยืม
        </button>
      ) : (
        <button
          type="button"
          disabled={pending}
          onClick={() => giveBack.mutate(item.id)}
        >
          คืน
        </button>
      )}

      <button
        type="button"
        disabled={pending}
        onClick={() => remove.mutate(item.id)}
      >
        ลบ
      </button>

      {error && <span role="alert">{error.message}</span>}
    </li>
  )
}

