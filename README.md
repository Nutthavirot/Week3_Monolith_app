# Task Board - Monolithic Architecture

## Monolithic Architecture
Monolithic Architecture คือ สถาปัตยกรรมซอฟต์แวร์ที่รวมทุกฟังก์ชันการทำงาน เช่น ส่วนติดต่อผู้ใช้ (User Interface), ตรรกะทางธุรกิจ (Business Logic) และฐานข้อมูล (Database) ไว้ใน โค้ดเบสเดียว (Single Codebase) และ แพ็กเกจเดียว ซึ่งทำให้พัฒนาและปรับขนาดแอปพลิเคชันในภาพรวมง่ายในช่วงแรก 

## Features
- View all tasks
- Create new task
- Delete task
- Change status Todo/ In Progress/ Done

## Setup
```bash
npm install
npm start
```

## Examples
- Main Index
  
  <img width="1919" height="891" alt="Screenshot 2025-12-01 165228" src="https://github.com/user-attachments/assets/255b8fd6-3044-4e1f-9c0c-b016afac9113" />

- ดูงานทั้งหมด
  
  <img width="1419" height="507" alt="Screenshot 2025-12-01 165253" src="https://github.com/user-attachments/assets/cac53e92-c8ed-47ee-9b13-4fdb0239a43d" />

- สร้างงานใหม่

  <img width="1426" height="517" alt="Screenshot 2025-12-01 165305" src="https://github.com/user-attachments/assets/0b7e9420-c24b-41d0-a77a-8b615eb0febd" />

  สร้าง

  <img width="650" height="224" alt="Screenshot 2025-12-01 165352" src="https://github.com/user-attachments/assets/ea900e86-103c-41dd-817c-d2076649f351" />

  แสดงให้คุณเห็นที่นี่

  <img width="462" height="518" alt="Screenshot 2025-12-01 165410" src="https://github.com/user-attachments/assets/79d5298a-9741-4281-a99d-d5550a9958dd" />

- เปลี่ยนสถานะ Todo/ กำลังดำเนินการ/ เสร็จสิ้น

  <img width="465" height="358" alt="Screenshot 2025-12-01 165442" src="https://github.com/user-attachments/assets/026022b4-6320-4cb7-ab6b-0a30de749113" />
  
  <img width="455" height="345" alt="Screenshot 2025-12-01 165614" src="https://github.com/user-attachments/assets/682a5bc2-fceb-4174-bc53-5668bb79668d" />

  <img width="472" height="347" alt="Screenshot 2025-12-01 165458" src="https://github.com/user-attachments/assets/cf0bd1e2-7d94-470b-8476-d87bb4257ae8" />

- ลบงาน

  มีปุ่ม Delete อยู่บนกล่องงานแต่ละกล่อง เมื่อคุณกดปุ่มนี้ งานนั้นก็จะถูกลบ
  
  <img width="647" height="239" alt="Screenshot 2025-12-01 165637" src="https://github.com/user-attachments/assets/71e5d70c-8c7b-4368-a0a2-72746b1efb4d" />

