// ฟอร์มเพิ่มอุปกรณ์ (หน้าตาจาก Lab 3 ให้ไว้)
//
// CP3
//   - useMutation ที่ mutationFn เป็น addRequest จาก ../api
//   - handleSubmit เรียก add.mutate(name)
//   - สำเร็จ: ล้างช่อง แล้ว return queryClient.invalidateQueries(...)
//     ไม่สำเร็จ: ไม่ล้าง ให้ผู้ใช้แก้ข้อความเดิมต่อได้
//   - ปุ่ม disabled ระหว่างรอ และแสดง <p role="alert"> เมื่อผิดพลาด

import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addRequest } from '../api'

export function AddForm() {
  const [name, setName] = useState('')
  const queryClient = useQueryClient()

  const add = useMutation({
    mutationFn: addRequest,
    onSuccess: () => {
      setName('')
      return queryClient.invalidateQueries({ queryKey: ['items'] })
    },
  })

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    add.mutate(name)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="ชื่ออุปกรณ์"
        aria-label="ชื่ออุปกรณ์"
      />

      <button type="submit" disabled={add.isPending}>
        เพิ่ม
      </button>

      {add.error && <p role="alert">{add.error.message}</p>}
    </form>
  )
}

