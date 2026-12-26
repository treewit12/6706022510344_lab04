// ทุกฟังก์ชันที่คุยกับ API อยู่ไฟล์นี้ที่เดียว component ไม่เรียก fetch เอง
// อย่าลืม export หน้าฟังก์ชัน
//
// CP1
//   - getItems(): Promise<Equipment[]>   GET /api/items
//     ตรวจ res.ok ถ้าไม่ใช่ให้ throw new Error(`โหลดไม่สำเร็จ (${res.status})`)
//
// CP3 (ถ้า res.ok เป็น false ให้ throw ข้อความจาก server คือ body.message)
//   - addRequest(name)              POST   /api/items             ส่ง { name }
//   - borrowRequest(id, userId)     POST   /api/items/:id/borrow  ส่ง { userId }
//   - returnRequest(id)             POST   /api/items/:id/return
//   - removeRequest(id)             DELETE /api/items/:id
//   ทำสำเร็จแล้ว server ตอบ 204 ไม่มีเนื้อหา (ยกเว้นเพิ่ม) จึงไม่ต้อง res.json()



import type { Equipment } from './types'

// API Server
const API_URL = '/api/items'

// CP1: ดึงรายการอุปกรณ์
export async function getItems(): Promise<Equipment[]> {
  const res = await fetch(API_URL)

  if (!res.ok) {
    throw new Error(`โหลดไม่สำเร็จ (${res.status})`)
  }

  return res.json()
}

// ฟังก์ชันกลางสำหรับส่ง Request ไป API
async function sendRequest(url: string, options?: RequestInit) {
  const res = await fetch(url, options)

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.message || `เกิดข้อผิดพลาด (${res.status})`)
  }

  return res
}

// CP3: เพิ่มอุปกรณ์
export async function addRequest(name: string) {
  return sendRequest(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  })
}

// CP3: ยืมอุปกรณ์
export async function borrowRequest(id: number, userId: string) {
  return sendRequest(`${API_URL}/${id}/borrow`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId }),
  })
}

// CP3: คืนอุปกรณ์
export async function returnRequest(id: number) {
  return sendRequest(`${API_URL}/${id}/return`, {
    method: 'POST',
  })
}

// CP3: ลบอุปกรณ์
export async function removeRequest(id: number) {
  return sendRequest(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
}

