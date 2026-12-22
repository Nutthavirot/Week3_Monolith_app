# Task Board - Monolithic Architecture

## Monolithic Architecture
Monolithic Architecture คือ สถาปัตยกรรมซอฟต์แวร์ที่รวมทุกฟังก์ชันการทำงาน เช่น ส่วนติดต่อผู้ใช้ (User Interface), ตรรกะทางธุรกิจ (Business Logic) และฐานข้อมูล (Database) ไว้ใน โค้ดเบสเดียว (Single Codebase) และ แพ็กเกจเดียว ซึ่งทำให้พัฒนาและปรับขนาดแอปพลิเคชันในภาพรวมง่ายในช่วงแรก 

## Demo
[ตัวอย่าง](https://nutthavirot.github.io/Week3_Monolith_app/)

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
  
  <img width="1919" alt="Screenshot 2025-12-01 165228" src="./assets/Main%20Index.png" />

- ดูงานทั้งหมด
  
  <img width="1419" alt="Screenshot 2025-12-01 165253" src="./assets/All_Tasks.png" />

- สร้างงานใหม่

  <img width="1426" alt="Screenshot 2025-12-01 165305" src="./assets/Add_Task.png" />

  สร้าง

  <img width="650" alt="Screenshot 2025-12-01 165352" src="./assets/created.png" />

  แสดงให้คุณเห็นที่นี่

  <img width="462" alt="Screenshot 2025-12-01 165410" src="./assets/todo.png" />

- เปลี่ยนสถานะ Todo/ กำลังดำเนินการ/ เสร็จสิ้น

  <img width="465" alt="Screenshot 2025-12-01 165442" src="./assets/todo.png" />
  
  <img width="455" alt="Screenshot 2025-12-01 165614" src="./assets/progress.png" />

  <img width="472" alt="Screenshot 2025-12-01 165458" src="./assets/done.png" />

- ลบงาน

  มีปุ่ม Delete อยู่บนกล่องงานแต่ละกล่อง เมื่อคุณกดปุ่มนี้ งานนั้นก็จะถูกลบ
  
  <img width="647" alt="Screenshot 2025-12-01 165637" src="./assets/deleted.png" />


## GitHub Pages Demo

The static demo lives in `docs/`. It uses browser localStorage for task data and works without the Express server. The original application remains in `public/` and runs with `npm start`.

To publish, push the repository to GitHub, then open **Settings → Pages**, choose **Deploy from a branch**, select your branch and **/docs**, and save. The published URL appears on the Pages settings screen.

To preview locally, run `npx http-server docs` if http-server is available, or use `python3 -m http.server 8000 --directory docs` and open http://localhost:8000.

Both versions share the same color palette. If you change one stylesheet, copy it to the other directory to keep the themes in sync.
